// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "question": "Which routes does this layout wrap?\napp/dashboard/layout.tsx\n\n```\nexport default function DashboardLayout({ children }) {\n  return <section><nav>Dashboard</nav>{children}</section>;\n}\n```",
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
    "question": "What happens to the counter state when navigating between /settings/profile and /settings/billing?\napp/settings/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [count, setCount] = useState(0);\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\n}\n```",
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
    "question": "What is rendered for the URL /blog/hello?\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "Which URLs are matched by this route file?\napp/shop/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\n}\n```",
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
    "question": "Which URL renders the page below?\napp/(marketing)/about/page.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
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
    "question": "How should the layout render the @team slot?\napp/layout.tsx\n\n```\nexport default function Layout({ children, team, analytics }) {\n  return <main>{children}{team}{analytics}</main>;\n}\nFolders: app/@team/page.tsx, app/@analytics/page.tsx\n```",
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
    "question": "What does the (.) prefix do in the route folder below?\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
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
    "question": "What is the effect of this configuration?\nnext.config.js\n\n```\nmodule.exports = {\n  basePath: \"/docs\"\n};\n```",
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
    "question": "What does this next.config.js setting enable?\nnext.config.js\n\n```\nconst nextConfig = {\n  reactStrictMode: true\n};\nexport default nextConfig;\n```",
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
    "question": "Which value is available to browser code in this page?\napp/page.tsx\n\n```\nexport default function Page() {\n  const secret = process.env.API_KEY;\n  const shown = process.env.NEXT_PUBLIC_ID;\n  return <p>{shown}</p>;\n}\n```",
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
    "question": "What does this tsconfig.json setting provide in a Next.js project?\n{\n\n```\n  \"compilerOptions\": {\n    \"baseUrl\": \".\",\n    \"paths\": { \"@/*\": [\"./*\"] }\n  }\n}\n```",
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
    "question": "What happens when these two files exist in the same segment?\napp/page.tsx\n\n```\nexport default function Page() { return <h1>Home</h1>; }\napp/route.ts\nexport async function GET() { return Response.json({ ok: true }); }\n```",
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
    "question": "Which URL is served by this Pages Router file?\npages/about.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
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
    "question": "What is the role of this Pages Router file?\npages/_app.tsx\n\n```\nimport \"../styles/globals.css\";\nexport default function App({ Component, pageProps }) {\n  return <Component {...pageProps} />;\n}\n```",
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
    "question": "What does the dev script do in this package.json?\n\n```\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }\n```",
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
    "question": "Where must hero.png be placed to be available at /hero.png?\nProject root:\napp/\npages/\n\n```\npublic/\nnext.config.js\n```",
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
    "question": "Which URL does this App Router file serve?\napp/page.tsx\n\n```\nexport default function Home() {\n  return <h1>Home</h1>;\n}\n```",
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
    "question": "Where does this component execute?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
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
    "question": "What happens if use client is removed from this file?\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```",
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
    "question": "What does the cache option do in this fetch call?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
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
    "question": "With Cache Components enabled, what does this function do?\napp/lib/data.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getUsers() {\n  \"use cache\"\n  cacheLife(\"hours\");\n  return db.query(\"SELECT * FROM users\");\n}\n```",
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
    "question": "What does this Route Handler do?\napp/api/revalidate/route.ts\n\n```\nimport { revalidatePath } from \"next/cache\";\nexport async function POST() {\n  revalidatePath(\"/blog\");\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "What does this route segment config do?\napp/posts/page.tsx\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <h1>Latest posts</h1>;\n}\n```",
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
    "question": "What is the result of this configuration?\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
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
    "question": "What does a visitor see first with this page?\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\n}\n```",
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
    "question": "Where does this Route Handler run?\napp/api/hello/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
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
    "question": "What does GET /api/hello return?\napp/api/hello/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "Which URL does this Pages Router API file handle?\npages/api/hello.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ name: \"Next.js\" });\n}\n```",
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
    "question": "Where does the submit function execute when called from a form?\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(formData) {\n  await save(formData);\n}\n```",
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
    "question": "What does this file do for matching requests?\nproxy.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\nexport const config = { matcher: \"/about/:path*\" };\n```",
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
    "question": "What happens when this form is submitted?\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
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
    "question": "What is required to read a cookie in an App Router component?\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const token = (await cookies()).get(\"token\")?.value;\n  return <p>{token}</p>;\n}\n```",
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
    "question": "What does this code return?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\n}\n```",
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
    "question": "What does generateMetadata produce for /blog/hello?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug };\n}\n```",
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
    "question": "Why are width and height provided here?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\n}\n```",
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
    "question": "What is the benefit of this font setup?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <body className={inter.className}>{children}</body>;\n}\n```",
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
    "question": "When does this external script load?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\n}\n```",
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
    "question": "What does this import in the root layout do?\napp/layout.tsx\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "What is the purpose of this file?\napp/error.tsx\n\n```\n\"use client\"\nexport default function Error({ reset }) {\n  return <button onClick={reset}>Try again</button>;\n}\n```",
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
    "question": "When is the UI below shown?\napp/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading data...</p>;\n}\n```",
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
    "question": "What does this call do?\napp/posts/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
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
    "question": "What happens when this button is clicked?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Button() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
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
    "question": "What does the replace prop change here?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/about\" replace>About</Link>;\n}\n```",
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
    "question": "What happens for a request to /old with this config?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  }\n};\n```",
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
    "question": "What does this page export do?\napp/page.tsx\n\n```\nexport const dynamic = \"force-dynamic\";\nexport default function Page() {\n  return <p>{Date.now()}</p>;\n}\n```",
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
    "question": "What does the start script require and do?\n\n```\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }\n```",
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
    "question": "What is the effect of this config?\nnext.config.js\n\n```\nmodule.exports = {\n  poweredByHeader: false\n};\n```",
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
    "question": "Why is default.tsx useful here?\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\nSlot folder: app/@modal/(.)photo/[id]/page.tsx\n```",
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
    "question": "Which paths are generated at build time by this file?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"a\" }, { slug: \"b\" }];\n}\nexport default function Page() { return <p>Post</p>; }\n```",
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
    "question": "A rewrite is listed in the beforeFiles array returned by rewrites() in next.config. When is it applied?",
    "options": [
      "After dynamic routes have matched",
      "Before pages, public files, and other filesystem routes are checked",
      "Only at build time",
      "Only when the destination is an external URL"
    ],
    "correctIndex": 1,
    "explanation": "beforeFiles rewrites are applied before pages and public files from the filesystem are checked, so they can override a page that would otherwise match. afterFiles rewrites run afterwards, and fallback rewrites only after dynamic routes.",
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
    "question": "A Server Component needs interactive browser state (for example, tracking the mouse position). What must change?",
    "options": [
      "Add useState directly in the Server Component",
      "Move the interactive part into a Client Component (marked \"use client\") and pass it data as props",
      "Read window.innerWidth during rendering",
      "Nothing — Server Components already run in the browser"
    ],
    "correctIndex": 1,
    "explanation": "Hooks (useState, useEffect) and browser APIs are only available in Client Components. The interactive leaf is extracted into a 'use client' component, while the Server Component keeps fetching data and passes plain serializable props.",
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
    "question": "Which limitation applies to a Route Handler running on the Edge Runtime?",
    "options": [
      "It cannot export route segment configuration",
      "It runs in a V8 isolate without the full Node.js API surface, such as the fs module",
      "It cannot use fetch",
      "It cannot be a dynamic route"
    ],
    "correctIndex": 1,
    "explanation": "The Edge Runtime is a V8 isolate with a subset of standard web APIs; Node.js built-ins like fs are unavailable. If a handler needs them, it should keep the default Node.js runtime — exporting runtime = \"edge\" is what opts a handler into Edge.",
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
    "question": "How can a statically generated ISR page be regenerated on demand instead of waiting for its revalidation interval?",
    "options": [
      "Call revalidatePath or revalidateTag from server code (for example in a Server Action or Route Handler)",
      "Restart the dev server",
      "Add a \"use client\" directive to the page",
      "Disable the cache for the whole application"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath(path) purges a specific page's cache and revalidateTag(tag) purges pages using that fetch tag. The next request then regenerates the content immediately rather than waiting for the time-based interval.",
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
    "question": "What does prefetch={false} change here?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\n}\n```",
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
    "question": "What happens when the button is clicked?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Go() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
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
    "question": "What is the history effect of this click handler?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function LoginButton() {\n  const router = useRouter();\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\n}\n```",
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
    "question": "What does pathname contain for a visit to /team/alpha?\n\n```\n\"use client\"\nimport { usePathname } from \"next/navigation\";\nexport default function Crumb() {\n  return <p>{usePathname()}</p>;\n}\n```",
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
    "question": "What response does this Server Component produce for an unauthenticated user?\napp/dashboard/page.tsx\n\n```\nimport { redirect } from \"next/navigation\";\nexport default function Page() {\n  if (!isLoggedIn()) redirect(\"/login\");\n  return <h1>Dashboard</h1>;\n}\n```",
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
    "question": "Which status is produced by this server-side call?\n\n```\nimport { permanentRedirect } from \"next/navigation\";\nexport default function Page() {\n  permanentRedirect(\"/new-home\");\n}\n```",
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
    "question": "What does a request to /old receive with this config?\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/old\", destination: \"/new\" }];\n  }\n};\n```",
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
    "question": "Where does this data fetch execute?\napp/posts/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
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
    "question": "What does this directive establish?\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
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
    "question": "What happens when this Server Component renders?\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Counter value={new Date()} />;\n}\napp/counter.tsx\n\"use client\"\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }\n```",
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
    "question": "What does cache: \"no-store\" do in this fetch?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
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
    "question": "How is this cached fetch refreshed?\n\n```\nasync function getPosts() {\n  const res = await fetch(\"https://api.example.com/posts\", {\n    next: { revalidate: 60 }\n  });\n  return res.json();\n}\n```",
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
    "question": "What does revalidateTag do here?\n\n```\nasync function getPosts() {\n  return fetch(\"https://api.example.com/posts\", {\n    next: { tags: [\"posts\"] }\n  });\n}\nexport async function refresh() { revalidateTag(\"posts\"); }\n```",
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
    "question": "What happens after this Server Action runs?\napp/actions.ts\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updatePost() {\n  await savePost();\n  revalidatePath(\"/blog\");\n}\n```",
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
    "question": "How is this route refreshed after deployment?\napp/products/page.tsx\n\n```\nexport const revalidate = 600;\nexport default async function Page() {\n  return <h1>Products</h1>;\n}\n```",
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
    "question": "What happens for /blog/unknown with this configuration?\napp/blog/[slug]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ slug: \"known\" }];\n}\n```",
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
    "question": "Which paths are pre-rendered at build time?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\n}\n```",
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
    "question": "What does next build write with this config?\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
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
    "question": "What does a visitor see first with this page?\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\n}\n```",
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
    "question": "When is this UI displayed?\napp/orders/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading orders</p>;\n}\n```",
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
    "question": "Where does this handler execute?\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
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
    "question": "Why does this Edge Route Handler fail?\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nimport fs from \"node:fs\";\nexport async function GET() {\n  return Response.json(fs.readdirSync(\".\"));\n}\n```",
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
    "question": "What is the JSON response for GET /api/search?q=next?\napp/api/search/route.ts\n\n```\nexport async function GET(request) {\n  const q = request.nextUrl.searchParams.get(\"q\");\n  return Response.json({ q });\n}\n```",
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
    "question": "What does POST /api/echo with JSON body {\"ok\":true} return?\napp/api/echo/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json(body);\n}\n```",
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
    "question": "Which request is handled by this Route Handler?\napp/api/item/route.ts\n\n```\nexport async function DELETE() {\n  return Response.json({ deleted: true });\n}\n```",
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
    "question": "Which URL serves this Pages Router API handler?\npages/api/health.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ status: \"ok\" });\n}\n```",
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
    "question": "What happens for a GET request to this API route?\npages/api/only-post.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"POST\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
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
    "question": "What happens when this form is submitted?\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n  redirect(\"/posts\");\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" required /></form>;\n}\n```",
    "options": [
      "The data is saved and the browser is redirected to /posts",
      "The form submits to a Route Handler at /api/create",
      "Nothing happens — redirect() crashes the server with an unhandled error",
      "The browser reloads the current page"
    ],
    "correctIndex": 0,
    "explanation": "redirect() throws a special NEXT_REDIRECT control-flow signal that Next.js catches to send the client to /posts after the save completes. It is expected control flow, not a server crash (and must not be wrapped in a try/catch that swallows it).",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "What does this Server Action do after saving?\napp/actions.ts\n\n```\n\"use server\"\nimport { redirect } from \"next/navigation\";\nimport { revalidatePath } from \"next/cache\";\nexport async function addTodo(formData) {\n  await saveTodo(formData);\n  revalidatePath(\"/todos\");\n  redirect(\"/todos\");\n}\n```",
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
    "question": "Where does the submit function run when called from client code?\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(value) {\n  return await save(value);\n}\napp/button.tsx\n\"use client\"\nimport { submit } from \"../actions\";\n```",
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
    "question": "What does this Server Action read from the submitted form?\napp/actions.ts\n\n```\n\"use server\"\nexport async function create(formData) {\n  const title = formData.get(\"title\");\n  await save(title);\n}\n```",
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
    "question": "Why is this module invalid?\napp/actions.ts\n\n```\n\"use server\"\nexport const version = 1;\nexport async function save() {\n  return true;\n}\n```",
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
    "question": "What happens with Cache Components enabled?\napp/lib/stats.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getStats() {\n  \"use cache\"\n  cacheLife(\"days\");\n  return db.query(\"SELECT * FROM stats\");\n}\n```",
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
    "question": "What does revalidateTag(\"products\") invalidate?\napp/lib/products.ts\n\n```\nimport { cacheTag } from \"next/cache\";\nexport async function getProducts() {\n  \"use cache\"\n  cacheTag(\"products\");\n  return db.query(\"SELECT * FROM products\"); }\napp/actions.ts\n\"use server\"\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }\n```",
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
    "question": "How does Next.js treat this fetch response?\n\n```\nasync function getUser() {\n  const res = await fetch(\"https://api.example.com/user\", {\n    cache: \"force-cache\"\n  });\n  return res.json();\n}\n```",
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
    "question": "With default fetch behavior and no options, what happens in this Server Component?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/latest\");\n  return res.json();\n}\n```",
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
    "question": "How is /catalog served after the first generation?\napp/catalog/page.tsx\n\n```\nexport const revalidate = 300;\nexport default function Page() {\n  return <h1>Catalog</h1>;\n}\n```",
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
    "question": "What does this Route Handler return for /old?\napp/old/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\n```",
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
    "question": "What does a request to /source receive from this handler?\napp/source/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET() {\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\n}\n```",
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
    "question": "Which URL does this Link navigate to?\n\n```\nimport Link from \"next/link\";\nexport default function SearchLink() {\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\n}\n```",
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
    "question": "What does scroll={false} change in this Link?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\n}\n```",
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
    "question": "What does this Client Component read for /search?q=next?\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Query() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n```",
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
    "question": "Why is default.tsx useful here?\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\napp/@modal/(.)photo/[id]/page.tsx\nexport default function Photo() { return <dialog open>Photo</dialog>; }\n```",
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
    "question": "What user experience does this intercepting route enable?\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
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
    "question": "What does /blog/hello render?\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "Which URLs does this required catch-all route match, and what is params.slug for /shop alone?\napp/shop/[...slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug.join(\"/\")}</p>;\n}\n```",
    "options": [
      "Only /shop, with slug undefined",
      "/shop/a/b but not /shop alone, because at least one segment is required",
      "Any URL including /shop, with slug as an empty array",
      "No URL — [...slug] is invalid"
    ],
    "correctIndex": 1,
    "explanation": "A required catch-all [...slug] needs at least one segment, so /shop alone does not match this route. For /shop/a/b, slug is the array [\"a\", \"b\"].",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Which URL serves this page?\napp/(shop)/products/page.tsx\n\n```\nexport default function Products() {\n  return <h1>Products</h1>;\n}\n```",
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
    "question": "What happens here when the product is missing?\napp/products/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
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
    "question": "What does POST /api/revalidate with {\"tag\":\"posts\"} do?\napp/api/revalidate/route.ts\n\n```\nimport { revalidateTag } from \"next/cache\";\nexport async function POST(request) {\n  const tag = (await request.json()).tag;\n  revalidateTag(tag);\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "How are these two fetches treated?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\n  return <p>{cached.status} {fresh.status}</p>;\n}\n```",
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
    "question": "What happens for a /dashboard request?\n\n```\n// proxy.ts\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/login\", request.url));\n}\nexport const config = { matcher: \"/dashboard/:path*\" };\n```",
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
    "question": "Which requests does this Next.js Proxy matcher target?\n\n```\nexport const config = {\n  matcher: \"/((?!api|_next/static|_next/image).*)\",\n};\n```",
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
    "question": "What does create receive when this Next.js form is submitted?\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData.get(\"title\"));\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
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
    "question": "Why does this Next.js form put the pending UI in a separate component?\n\n```\n\"use client\";\nimport { useFormStatus } from \"react-dom\";\nexport function Submit() {\n  const { pending } = useFormStatus();\n  return <button disabled={pending}>Save</button>;\n}\n```",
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
    "question": "What signature should createUser have for this Next.js form?\n\n```\n\"use client\";\nimport { useActionState } from \"react\";\nimport { createUser } from \"./actions\";\nexport function Signup() {\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\n  return <form action={formAction}><p>{state.message}</p></form>;\n}\n```",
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
    "question": "What does this Next.js page do when visited?\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const theme = (await cookies()).get(\"theme\")?.value;\n  return <p>{theme}</p>;\n}\n```",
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
    "question": "Where does the Set-Cookie header from this Next.js code appear?\n\n```\n\"use server\";\nimport { cookies } from \"next/headers\";\nexport async function login() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n}\n```",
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
    "question": "What does h.get(\"x-region\") return here?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-region\")}</p>;\n}\n```",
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
    "question": "How can a Server Component read the value set here?\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  const h = new Headers(request.headers);\n  h.set(\"x-user\", \"42\");\n  return NextResponse.next({ request: { headers: h } });\n}\n```",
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
    "question": "What title does a child page with title \"Blog\" render?\n\n```\nexport const metadata = {\n  title: { default: \"Acme\", template: \"%s | Acme\" },\n};\nexport default function Layout({ children }) { return children; }\n```",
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
    "question": "What title is generated for /posts/hello?\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug.toUpperCase() };\n}\nexport default function Page() { return null; }\n```",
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
    "question": "What URL is emitted for og:image?\n\n```\nexport const metadata = {\n  metadataBase: new URL(\"https://acme.com\"),\n  openGraph: { images: \"/og.png\" },\n};\n```",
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
    "question": "What error occurs if cdn.example.com is not configured?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\n}\n```",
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
    "question": "Why must the parent be positioned in this Next.js image layout?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\n  </div>;\n}\n```",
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
    "question": "Where does the browser load the font files from in this Next.js layout?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\nexport default function Layout({ children }) {\n  return <html className={inter.variable}><body>{children}</body></html>;\n}\n```",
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
    "question": "What does brand.className provide here?\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\nexport default function Layout({ children }) {\n  return <main className={brand.className}>{children}</main>;\n}\n```",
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
    "question": "When does this Next.js Script load?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\n}\n```",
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
    "question": "Why is onLoad valid in this Next.js page?\n\n```\n\"use client\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\n}\n```",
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
    "question": "What is styles.card in this Next.js component?\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.card}>Card</section>;\n}\n```",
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
    "question": "What is the effect of this App Router layout?\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "What does this Next.js file do when placed at app/dashboard/error.tsx?\n\n```\n\"use client\";\nexport default function Error({ error, retry }) {\n  return <button onClick={() => retry()}>Retry</button>;\n}\n```",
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
    "question": "Why does this global-error.tsx include html and body tags?\n\n```\n\"use client\";\nexport default function GlobalError({ retry }) {\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\n}\n```",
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
    "question": "What does app/feed/loading.tsx with this content provide?\n\n```\nexport default function Loading() {\n  return <p>Loading feed...</p>;\n}\n```",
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
    "question": "What happens on first navigation to /feed when app/feed/loading.tsx exists?\n\n```\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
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
    "question": "What does /posts/old render?\n\n```\nimport { notFound } from \"next/navigation\";\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  if (slug === \"old\") notFound();\n  return <p>{slug}</p>;\n}\n```",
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
    "question": "Which file handles a URL that matches no route when globalNotFound is enabled?\n\n```\n// next.config.js\nmodule.exports = { experimental: { globalNotFound: true } };\n// app/global-not-found.tsx\nexport default function GlobalNotFound() {\n  return <html><body><h1>404</h1></body></html>;\n}\n```",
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
    "question": "What does this Next.js testing config do?\n\n```\nimport { defineConfig } from \"@playwright/test\";\nexport default defineConfig({\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\n  use: { baseURL: \"http://localhost:3000\" },\n});\n```",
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
    "question": "What is being asserted by this Next.js testing utility?\n\n```\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);\n```",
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
    "question": "Which commands produce and serve a production Next.js build here?\n{\n\n```\n  \"scripts\": {\n    \"build\": \"next build\",\n    \"start\": \"next start\"\n  }\n}\n```",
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
    "question": "What does output export mean for deployment?\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build emits out/\n```",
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
    "question": "What is this Next.js component used for?\n\n```\n\"use client\";\nimport { useReportWebVitals } from \"next/web-vitals\";\nexport function Vitals() {\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\n  return null;\n}\n```",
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
    "question": "What does priority do on this next/image?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\n}\n```",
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
    "question": "How often can this Next.js page be regenerated?\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <p>Items</p>;\n}\n```",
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
    "question": "Where must this Next.js handler be placed to serve /api/health?\n\n```\nimport { NextResponse } from \"next/server\";\nexport async function GET() {\n  return NextResponse.json({ ok: true });\n}\n```",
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
    "question": "How does a client form invoke this Next.js action?\n\n```\n\"use server\";\nexport async function updateName(formData) {\n  await db.update(formData.get(\"name\"));\n}\n```",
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
    "question": "Which value will be exposed to browser code in this Next.js page?\n\n```\nexport default function Page() {\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\n}\n```",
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
    "question": "What does this next.config.js enable?\n\n```\nmodule.exports = {\n  images: {\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\n  },\n};\n```",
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
    "question": "Why must this Next.js root layout include html and body tags?\n\n```\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "What is rendered by app/blog/[slug]/page.tsx for /blog/hello?\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "Which URL does app/(marketing)/about/page.tsx create?\n\n```\n// File path: app/(marketing)/about/page.tsx\nexport default function Page() { return <p>About</p>; }\n```",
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
    "question": "What prop receives @analytics in this Next.js layout?\n\n```\n// app/dashboard/@analytics/page.tsx\nexport default function Analytics() { return <p>Analytics</p>; }\n// app/dashboard/layout.tsx\nexport default function Layout({ children, analytics }) { return children; }\n```",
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
    "question": "What does this Next.js App Router folder do?\n\n```\n// File path: app/feed/(..)photo/[id]/page.tsx\nexport default function Page() { return <p>Modal photo</p>; }\n```",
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
    "question": "What does this Next.js config do for /old?\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  },\n};\n```",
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
    "question": "What does revalidate 3600 mean in this Next.js page?\n\n```\nexport const revalidate = 3600;\nexport default function Page() {\n  return <p>Static content</p>;\n}\n```",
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
    "question": "What does this App Router page stream?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\n}\n```",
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
    "question": "What does this route segment config change in Next.js?\n\n```\nexport const runtime = \"edge\";\nexport default function Page() {\n  return <p>Edge</p>;\n}\n```",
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
    "question": "Why does this Next.js testing flow use build and start?\nnpm run build\nnpm run start\n\n```\n// then run Playwright against http://localhost:3000\n```",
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
    "question": "What capability does this deployment setup provide?\n\n```\n// package.json scripts\n\"build\": \"next build\",\n\"start\": \"next start\"\n// provider runs npm run start\n```",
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
    "question": "What does this Next.js config enable?\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\n  enabled: process.env.ANALYZE === \"true\",\n});\nmodule.exports = withBundleAnalyzer({});\n```",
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
    "question": "Which Next.js optimizations are used here?\n\n```\nimport Image from \"next/image\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <>\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\n  </>;\n}\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Which bundler powers the development server in recent Next.js releases when no bundler flag is passed?",
    "options": [
      "Webpack alone, with no other option in development",
      "Turbopack",
      "Parcel running as a separate process",
      "Browserify injected by React"
    ],
    "correctIndex": 1,
    "explanation": "Recent Next.js releases use Turbopack for `next dev` by default, while production builds still use the production bundler unless Turbopack is opted into. It focuses on fast startup and incremental recompilation during development.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "project-structure"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "A project uses a `src` directory. Where do its App Router route folders live?",
    "options": [
      "Under `src/pages` only",
      "Under a root `routes` folder",
      "Under `src/app`",
      "Directly beside `node_modules`"
    ],
    "correctIndex": 2,
    "explanation": "When the `src` directory is present, Next.js looks for the App Router in `src/app` and the Pages Router in `src/pages`. The folder nesting below `app` then defines the routes.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "In the App Router, which files turn a folder into a public route?",
    "options": [
      "Any `.tsx` file placed in the folder",
      "Only files named `layout.tsx`",
      "Only files named `index.tsx`",
      "`page` or `route` files such as `page.tsx` and `route.ts`"
    ],
    "correctIndex": 3,
    "explanation": "A `page` file makes a segment publicly reachable, and a `route` file creates a Route Handler. Other files in `app`, such as components or utilities, are colocated without creating routes by themselves.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "How does the Pages Router decide the URL for `pages/blog/index.tsx` and `pages/index.tsx`?",
    "options": [
      "They become `/blog` and `/` respectively",
      "They become `/blog/index` and `/index`",
      "They stay hidden until linked from a layout",
      "They both become `/` and conflict"
    ],
    "correctIndex": 0,
    "explanation": "In the Pages Router, an `index` file maps to its folder path, so `pages/index.tsx` is `/` and `pages/blog/index.tsx` is `/blog`. File paths under `pages` are the route table.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Where does `next.config.js` code run?",
    "options": [
      "Only in the browser after hydration",
      "In Node.js when the server starts or a build runs",
      "Only inside Edge Middleware",
      "Only inside Client Components"
    ],
    "correctIndex": 1,
    "explanation": "Next.js loads `next.config.js` in Node.js at build and server startup, so it can read environment variables and compute options there. Its values are not re-evaluated in the browser.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What does `trailingSlash: true` change in a Next.js application?",
    "options": [
      "It appends a slash to every API request body",
      "It removes the slash before file extensions in `public`",
      "It makes route URLs end with a trailing slash, redirecting those without one",
      "It disables trailing-slash redirects"
    ],
    "correctIndex": 2,
    "explanation": "With `trailingSlash: true`, Next.js redirects paths such as `/about` to `/about/` so URLs consistently end in a slash. The default `false` redirects `/about/` back to `/about`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Which environment file has the highest loading priority for a variable during `next dev`?",
    "options": [
      "`.env`",
      "`.env.production.local`",
      "`.env.development`",
      "A variable already in the shell environment, then `.env.development.local`"
    ],
    "correctIndex": 3,
    "explanation": "Values already present in the shell environment are not overridden, and Next.js loads `.env.development.local` before `.env.development` and `.env` in development. Production-specific files are skipped in development.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "configuration"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "What is the generated `next-env.d.ts` file for in a TypeScript Next.js project?",
    "options": [
      "It holds generated type references for Next.js and is meant to be committed, not hand-edited",
      "It replaces `tsconfig.json` entirely",
      "It stores every environment variable in plaintext",
      "It compiles components into plain JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Next.js generates `next-env.d.ts` with references such as route types and image module declarations, and its header warns not to edit it. TypeScript compiler settings still belong in `tsconfig.json`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "In the App Router, what is a route segment?",
    "options": [
      "A single query-string parameter",
      "A folder in `app` that contributes one part of the URL path",
      "A React fragment returned by a page",
      "A `<section>` element in a layout"
    ],
    "correctIndex": 1,
    "explanation": "Each folder under `app` is a segment of the URL path and can contain its own `layout`, `page`, `loading`, and other special files. Nested folders build longer paths.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "How does a nested layout receive the page and child segments it wraps?",
    "options": [
      "Through a router singleton import",
      "Through a global CSS variable",
      "Through its `children` prop from React",
      "Through `document.querySelector`"
    ],
    "correctIndex": 2,
    "explanation": "Next.js renders nested segments into the parent layout and passes them as the `children` prop. That is the composition point where shared UI surrounds the current route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What type of values must `generateStaticParams` return for dynamic segments?",
    "options": [
      "React elements",
      "Functions that render the page",
      "Numbers only, never strings",
      "Serialisable params whose values can be strings for each segment"
    ],
    "correctIndex": 3,
    "explanation": "`generateStaticParams` returns an array of param objects, typically with string values matching each dynamic segment name. Next.js uses them to prerender those concrete paths at build time.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Does a required catch-all route `app/docs/[...slug]/page.tsx` match `/docs` by itself?",
    "options": [
      "No; it requires at least one segment after `/docs`",
      "Yes; it always matches `/docs` and renders an empty slug",
      "Yes; it matches every URL in the whole app",
      "No; catch-all routes never match"
    ],
    "correctIndex": 0,
    "explanation": "A required catch-all `[...slug]` matches one or more remaining segments, so `/docs` alone does not match it. Use the optional `[[...slug]]` form when the parent path should also match.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "What happens if two route groups at the same level both define a page for `/about`?",
    "options": [
      "Next.js merges the two pages automatically",
      "Next.js reports a route conflict because both resolve to `/about`",
      "The first group in alphabetical order silently wins",
      "Both pages render side by side"
    ],
    "correctIndex": 1,
    "explanation": "Route groups are removed from the URL, so `(marketing)/about/page.tsx` and `(shop)/about/page.tsx` would both claim `/about`. Next.js errors on the ambiguous parallel routes instead of guessing.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "When a parallel route slot has no matching page for the current URL, which file supplies its fallback UI?",
    "options": [
      "`loading.tsx` in the slot",
      "`error.tsx` in the slot",
      "`default.tsx` in the slot",
      "`not-found.tsx` at the app root"
    ],
    "correctIndex": 2,
    "explanation": "A slot without a matching route needs a `default.tsx` fallback, otherwise Next.js may return a 404 for the whole layout. Sibling slots keep rendering their own matched content.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "What does the `(..)` intercepting-route prefix target?",
    "options": [
      "The same routing level",
      "Every route above the root",
      "Only routes inside `public`",
      "A segment one level above the current folder"
    ],
    "correctIndex": 3,
    "explanation": "`(..)` intercepts a segment one level up from the folder it is defined in, while `(.)` targets the same level and `(...)` goes to the root. This lets a modal sub-route be reached contextually.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Why does rendering a real anchor matter for a Next.js `Link`?",
    "options": [
      "The rendered `<a href>` works with open-in-new-tab, accessibility tools, and without JavaScript-enhanced navigation",
      "It guarantees the target page is static",
      "It replaces the need for a router",
      "It disables prefetching automatically"
    ],
    "correctIndex": 0,
    "explanation": "`next/link` renders a real `<a>` element when possible, so links remain understandable to browsers and assistive technology. Next.js then enhances clicks with client-side navigation and prefetching.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What does `router.refresh()` do in an App Router Client Component?",
    "options": [
      "It hard-reloads the whole document from disk",
      "It re-requests the current route from the server and updates Server Components without a full reload",
      "It clears all browser cookies",
      "It recompiles the project in development"
    ],
    "correctIndex": 1,
    "explanation": "`router.refresh()` asks the server to re-render the current route and replaces the payload, preserving client state where React keeps it. It is useful after a mutation done outside a Server Action.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "What status code does a temporary Next.js redirect use by default, versus a permanent one?",
    "options": [
      "401 for temporary and 403 for permanent",
      "200 for temporary and 204 for permanent",
      "307 for temporary and 308 for permanent",
      "404 for temporary and 410 for permanent"
    ],
    "correctIndex": 2,
    "explanation": "Redirects in `next.config.js` default to the temporary 307 status, while `permanent: true` sends 308, which browsers and search engines may cache. A rewrite sends neither status and changes the URL internally.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Why can Server Components safely import a database client or heavy server-only library?",
    "options": [
      "Because Node.js modules are copied into the browser bundle",
      "Because the browser downloads them lazily",
      "Because Next.js strips secrets from the bundle",
      "Because their code runs on the server and is not shipped to the client"
    ],
    "correctIndex": 3,
    "explanation": "Server Components execute on the server, so their imports stay in the server bundle and never reach the browser. That keeps credentials and large dependencies out of client JavaScript.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Which pattern lets interactive client UI wrap server-rendered content without making that content a Client Component?",
    "options": [
      "Pass the server-rendered content as `children` from a Server Component into the client wrapper",
      "Import the server page into a Client Component",
      "Add `use client` to the page file only",
      "Fetch the server page HTML with `window.location`"
    ],
    "correctIndex": 0,
    "explanation": "Composition works downwards: a Server Component can render a Client Component and pass already-rendered server content as `children` or a prop. The client wrapper gains interactivity without turning its children into client code.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "How can a Server Component avoid a sequential data-fetching waterfall for independent resources?",
    "options": [
      "Forces each fetch into its own page reload",
      "Starts the independent fetches together, for example with `Promise.all`, and awaits them in the component",
      "Disables caching for every fetch",
      "Moves every fetch into `useEffect` on the client"
    ],
    "correctIndex": 1,
    "explanation": "Independent server fetches can run concurrently when they are started together rather than awaited one after another. Nested components that each await their own data can also stream in parallel.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "What forms the key for a response stored in the Next.js Data Cache?",
    "options": [
      "Only the developer hostname",
      "Only the HTTP status code",
      "The fetch URL together with its options",
      "The name of the component that called it"
    ],
    "correctIndex": 2,
    "explanation": "Cached fetch responses are keyed by their URL and relevant options, so the same request can be reused across routes and renders. Changing options such as tags or revalidation changes that entry.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "How does on-demand revalidation differ from time-based revalidation?",
    "options": [
      "On-demand only works at build time",
      "On-demand requires deleting the deployment",
      "On-demand is only for image files",
      "On-demand purges or refreshes specific cached entries when application code calls it"
    ],
    "correctIndex": 3,
    "explanation": "Time-based revalidation refreshes after a configured interval, whereas on-demand revalidation is triggered by code when data changes, using paths or tags. The two approaches can be combined.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "What does static generation mean for an App Router route?",
    "options": [
      "The route HTML is prerendered ahead of requests and served as a static response",
      "The page is rendered only in the browser",
      "The route is generated by a CSS preprocessor",
      "Every request runs a database query"
    ],
    "correctIndex": 0,
    "explanation": "Static generation prerenders the route at build or revalidation time, so later requests serve the stored HTML quickly. The route is dynamic only if it opts into request-time data or APIs.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "isr"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "With ISR, what happens on the first request after a page passes its revalidation interval?",
    "options": [
      "The visitor waits for a full rebuild of the app",
      "The stale page is served while a fresh version regenerates in the background",
      "Next.js returns a 500 to force a reload",
      "The page is deleted until the next deployment"
    ],
    "correctIndex": 1,
    "explanation": "ISR serves the cached page immediately once it is stale and regenerates it in the background for subsequent visitors. The next request after regeneration sees the new content.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "In streaming, why does a page with a slow inner section still send its shell immediately?",
    "options": [
      "Because the server waits for every component before sending anything",
      "Because streaming disables JavaScript",
      "Because Suspense boundaries let ready parts flush while pending parts show fallbacks",
      "Because the slow section is silently dropped"
    ],
    "correctIndex": 2,
    "explanation": "Streaming sends the initial HTML shell and any resolved Suspense content first, keeping unresolved boundaries in their fallback state. Later chunks replace fallbacks as data arrives.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Which APIs are characteristic of the Edge Runtime rather than the Node.js runtime?",
    "options": [
      "Full `node:fs` and process access",
      "Direct database drivers only",
      "DOM APIs such as `document`",
      "Web-standard APIs such as `fetch`, `URL`, and `Headers` in a lightweight isolate"
    ],
    "correctIndex": 3,
    "explanation": "Edge code runs in V8 isolates close to users and exposes Web-standard APIs, not the full Node.js API surface. File-system and many native Node modules are unavailable there.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Which statement about App Router Route Handlers is correct?",
    "options": [
      "A `route.ts` file can export handlers such as `GET` and `POST` for its segment",
      "A Route Handler must be a React component",
      "Route Handlers can only be defined in `pages/api`",
      "Every Route Handler runs in the browser"
    ],
    "correctIndex": 0,
    "explanation": "A segment-local `route.ts` may export HTTP-method functions that run on the server for that URL. They replace the Pages Router API-route convention inside `app`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "In a Pages Router file `pages/api/posts/[id].ts`, where does the handler read the dynamic `id`?",
    "options": [
      "From `request.nextUrl.params` only",
      "From `req.query.id` on the API request object",
      "From a `params` prop passed to the handler",
      "From the `Link` component href"
    ],
    "correctIndex": 1,
    "explanation": "Pages Router API handlers receive `(req, res)`, and dynamic route values are merged into `req.query`, including body and query-string fields. App Router handlers instead receive route params alongside the request.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Why must a Server Action still validate its arguments and authorisation?",
    "options": [
      "Because it runs before the browser adds form fields",
      "Because client components cannot import it",
      "Because a crafted POST can invoke exposed Server Actions, so the server must not trust caller-supplied data",
      "Because Next.js discards arguments from forms"
    ],
    "correctIndex": 2,
    "explanation": "Server Actions are exposed as server endpoints, so a client can send unexpected or forged arguments. Server-side validation and authorisation checks are therefore required, just as in any API.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "What is the usual purpose of a Proxy `matcher` that excludes `_next/static` and image paths?",
    "options": [
      "To force every asset through authentication",
      "To disable the Proxy on API routes only",
      "To make Proxy run during the build",
      "To skip Proxy work for static assets and files that do not need request interception"
    ],
    "correctIndex": 3,
    "explanation": "A negative-lookahead matcher such as `/((?!api|_next/static|_next/image|.*\\.png$).*)` limits Proxy to page-like requests. That avoids overhead and accidental redirects for assets the Proxy does not need to touch.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "When several inputs share the same `name`, which FormData method retrieves all of their submitted values?",
    "options": [
      "`formData.getAll(name)`",
      "`formData.get(name)` only",
      "`formData.push(name)`",
      "`formData.query(name)`"
    ],
    "correctIndex": 0,
    "explanation": "Inputs with the same name submit multiple entries, and `formData.getAll(name)` returns them as an array. `get(name)` returns only the first matching value.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "How can server code remove a cookie it previously set with `cookies().set(...)`?",
    "options": [
      "By setting `window.location` to the cookie path",
      "By calling `cookies().delete(name)` or setting the cookie with an expired/max-age-zero value",
      "By removing the entry from `document.cookie` in a Server Component",
      "Cookies set by Next.js can never be removed"
    ],
    "correctIndex": 1,
    "explanation": "Server Functions and Route Handlers can call `delete(name)` on the cookies store, or set an expired cookie. Client components cannot write `httpOnly` cookies, so removal belongs on the server.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "What can server code do with the read-only result of `headers()`?",
    "options": [
      "Mutate response headers directly",
      "Set cookies for the response",
      "Read request headers such as host, user agent, or forwarded-for",
      "Inject scripts into the page head"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` exposes the incoming request headers for reading in Server Components, Route Handlers, and Server Functions. Writing response headers is done through `NextResponse` in a Route Handler or Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "How does a page use `title: { absolute: \"Checkout\" }` in its metadata?",
    "options": [
      "It appends the page name to the parent template",
      "It removes the parent layout",
      "It sets the title only for search engines",
      "It bypasses ancestor title templates and uses that exact title"
    ],
    "correctIndex": 3,
    "explanation": "An `absolute` title replaces the templated title for that segment instead of being interpolated into a parent `%s` template. It is the escape hatch when a page needs an exact `<title>`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "What does the `sizes` prop tell `next/image` when using `fill`?",
    "options": [
      "The sizes the image will render at across viewport widths, so suitable candidates can be chosen",
      "The exact pixel dimensions of the source file",
      "How many times the image should be prefetched",
      "The compression level for the original upload"
    ],
    "correctIndex": 0,
    "explanation": "With `fill`, the image takes its parent size, and `sizes` describes that rendered size at different breakpoints. Next.js uses it to pick appropriate responsive image candidates instead of downloading the largest by default.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What does `display: \"swap\"` achieve for a `next/font` font?",
    "options": [
      "It preloads every weight of the font",
      "It swaps text to a fallback font immediately and replaces it when the web font arrives",
      "It installs the font on the user device",
      "It disables subsetting"
    ],
    "correctIndex": 1,
    "explanation": "With `display: \"swap\"`, text renders in a fallback font while the web font loads and then swaps in, avoiding a long invisible-text period. Fonts are still self-hosted and optimised by Next.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "When may callbacks such as `onLoad` be used on a `next/script` component?",
    "options": [
      "In any Server Component, without restriction",
      "Only inside `next.config.js`",
      "Only in a Client Component, because the callback is client-side code",
      "Only in a Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Script event callbacks contain functions that must run in the browser, so they require a Client Component boundary. Server Components can render the `Script` but cannot pass those callbacks.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "What does importing `styles.button` from a `.module.css` file provide?",
    "options": [
      "A global `button` element style",
      "Access to the raw CSS file path for inline styles",
      "A compiled Tailwind utility",
      "A locally scoped, hashed class name for that component’s styles"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules generate unique class names per file, exported as a mapping object such as `styles.button`. This prevents one component’s class names from colliding with another’s globally.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Which errors does a segment’s `error.tsx` boundary NOT catch?",
    "options": [
      "Errors in the layout of that same segment",
      "Errors thrown while rendering that segment’s page and nested children",
      "Errors in a client child component",
      "Errors thrown by a server data fetch in the page"
    ],
    "correctIndex": 0,
    "explanation": "An `error.tsx` wraps its segment’s page and children, but not the layout defined in the same folder, because the boundary sits inside that layout. Errors there propagate to a parent boundary or the global handler.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "What happens to the shared layout when navigation triggers a sibling segment’s `loading.tsx`?",
    "options": [
      "The root layout unmounts and reloads",
      "The shared layout stays mounted and interactive while the segment shows its fallback",
      "All client state is reset",
      "Navigation is blocked until loading finishes"
    ],
    "correctIndex": 1,
    "explanation": "`loading.tsx` creates an automatic Suspense boundary around the page segment, not around its parent layout. Users can keep interacting with navigation and shared UI while the new segment streams in.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Which HTTP status does a matched `not-found.tsx` page normally produce?",
    "options": [
      "200 with the custom page",
      "307 redirect to home",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Rendering `not-found.tsx` sets a 404 status for the response while showing the custom UI. That is why it is preferable to merely displaying “not found” text with a successful status.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Which pairing matches the testing tools recommended in the Next.js testing guide?",
    "options": [
      "Playwright for unit tests and Jest for browsers",
      "Cypress only for CSS",
      "Selenium for component tests only",
      "Vitest or Jest with Testing Library for unit/component tests, Playwright or Cypress for end-to-end tests"
    ],
    "correctIndex": 3,
    "explanation": "The guide recommends Vitest or Jest plus React Testing Library for fast unit and component tests, and Playwright or Cypress for end-to-end browser flows. Each tool targets a different level of the app.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "What does setting `output: \"standalone\"` in `next.config.js` help a self-hosted deployment do?",
    "options": [
      "Produce a minimal server bundle with only the files `next start` needs to run",
      "Remove the need for Node.js entirely",
      "Convert the app into a static export",
      "Disable server-side rendering"
    ],
    "correctIndex": 0,
    "explanation": "Standalone output traces the files needed by the production server into a `.next/standalone` folder. It suits containerised or custom-server deployments that run `node server.js` rather than a static host.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Which practice best reduces layout shift from web fonts and images in a Next.js page?",
    "options": [
      "Load fonts with a blocking external stylesheet",
      "Reserve space with explicit image dimensions or `fill` parents and use optimised `next/font` loading",
      "Set every image to `width={0}`",
      "Disable production optimisation"
    ],
    "correctIndex": 1,
    "explanation": "Explicit image dimensions and self-hosted, size-adjusted fonts let the browser reserve the final layout space before assets arrive. That reduces cumulative layout shift compared with unmeasured images and render-blocking font CSS.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "fonts"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Can a single Next.js project use both the App Router and the Pages Router?",
    "options": [
      "No; enabling `app` deletes `pages`",
      "Only during migration tooling, never at runtime",
      "Yes; they can coexist, with `app` routes taking precedence where they overlap",
      "Only if the project is converted to a static export"
    ],
    "correctIndex": 2,
    "explanation": "Next.js supports incremental adoption: an `app` directory and a `pages` directory may exist together. Route resolution checks the App Router first for overlapping paths.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "How is a favicon supplied to an App Router application by file convention?",
    "options": [
      "By linking `/favicon.png` from `public` in every page",
      "By adding `<link rel=\"icon\">` to each layout manually",
      "By renaming the logo file to `icon.png` anywhere",
      "By placing `favicon.ico`, or an `icon` file, in the `app` directory"
    ],
    "correctIndex": 3,
    "explanation": "The App Router automatically serves `app/favicon.ico` or metadata/icon files placed in `app` or a route segment. Files under `public` are served at the root but are not picked up as the icon convention.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "How does `template.tsx` differ from `layout.tsx` when navigating between sibling routes?",
    "options": [
      "A new instance mounts on navigation, resetting its local state",
      "It is never re-rendered",
      "It replaces the root layout in every route",
      "It stores state in the URL"
    ],
    "correctIndex": 0,
    "explanation": "Templates receive `children` like layouts but remount for each navigation to a child segment, so local state resets. Layouts preserve state across those navigations.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What is the role of `pages/_document.tsx` in the Pages Router?",
    "options": [
      "It defines data fetching for every page",
      "It customises the server-rendered HTML document such as `<html>` and `<body>`",
      "It is the 404 page for the App Router",
      "It replaces `pages/_app.tsx` for routing"
    ],
    "correctIndex": 1,
    "explanation": "`_document` runs only on the server and customises the initial HTML document, for example adding attributes or `lang`. `_app` wraps pages at the React level instead.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "When are `redirects()` from `next.config.js` evaluated relative to filesystem routes?",
    "options": [
      "After Pages Router files render",
      "Only after a 404 response",
      "Before checking the filesystem, so they can intercept incoming paths",
      "Only in Client Components after hydration"
    ],
    "correctIndex": 2,
    "explanation": "Config redirects are checked before filesystem routes, letting an old path be sent elsewhere before any page renders. Rewrites similarly apply before pages are looked up internally.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "What does running this scaffold command set up?\nTerminal: npx create-next-app@latest shop --typescript --app --src-dir",
    "options": [
      "Only an empty folder with a README",
      "A Pages Router project with JavaScript only",
      "A plain Vite React application",
      "A TypeScript Next.js project using the App Router with a `src` directory"
    ],
    "correctIndex": 3,
    "explanation": "The flags select TypeScript, the App Router, and a `src` directory for the generated `create-next-app` project. Its route files therefore live under `src/app`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Which URLs do these project files serve?\nProject: src/app/page.tsx, public/logo.svg",
    "options": [
      "`/` for the page and `/logo.svg` for the asset",
      "`/page` for the page and `/public/logo.svg` for the asset",
      "Neither is reachable until linked",
      "`/` for both, causing a conflict"
    ],
    "correctIndex": 0,
    "explanation": "The root App Router page serves `/`, while files in `public` are served from the site root without the folder name. The same file must not also be imported as a bundled asset for that root URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Which layouts wrap `app/about/team/page.tsx`?\nFiles: app/layout.tsx, app/about/layout.tsx, app/about/team/page.tsx",
    "options": [
      "Only `app/about/layout.tsx`",
      "The root `app/layout.tsx`, then `app/about/layout.tsx`, around the team page",
      "Only the root layout",
      "No layout, because the page file is nested"
    ],
    "correctIndex": 1,
    "explanation": "Layouts compose from the root down through every ancestor segment. The about layout therefore renders inside the root layout and around the team page.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "For a visit to `/posts/42`, what does this Pages Router component show?\n\n```\n\"use client\"\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const { query } = useRouter();\n  return <p>{query.id}</p>;\n}\nFile: pages/posts/[id].tsx\n```",
    "options": [
      "`undefined`, because query is only for search strings",
      "`42` as a query-string value, with `[id]` as a literal page name",
      "`42` merged into `query` from the dynamic segment",
      "`posts` from the folder name"
    ],
    "correctIndex": 2,
    "explanation": "In the Pages Router, dynamic segment values are merged into `router.query`. On the first render of a statically optimised page `query.id` may briefly be empty, then it populates.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "dynamic-routes"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "A developer edits `next.config.js` while `next start` is already running, changing `basePath`. What must happen before the new value is used?\nnext.config.js\n\n```\nmodule.exports = { basePath: \"/shop\" };\n```",
    "options": [
      "Nothing; browsers receive config live",
      "Only the browser cache must be cleared",
      "Only `next dev` hot reloads it",
      "The production server must be restarted, because config is loaded at startup"
    ],
    "correctIndex": 3,
    "explanation": "`next.config.js` is evaluated by Node.js when the server starts or builds, not streamed to running servers. Changing options such as `basePath` therefore requires a restart or rebuild.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "With this config, where does a browser request for `/about` end up?\nnext.config.js\n\n```\nmodule.exports = { trailingSlash: true };\n```",
    "options": [
      "Redirected to `/about/`",
      "Served internally from `/`",
      "Answered with a 404",
      "Rewritten to `/about.html`"
    ],
    "correctIndex": 0,
    "explanation": "Enabling `trailingSlash` makes Next.js redirect the slash-less URL to its trailing-slash form. The destination page then renders at `/about/`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "After a production build, `.env.local` changes `NEXT_PUBLIC_API_URL` from `https://v1.example.com` to `https://v2.example.com` and the running server is not rebuilt. Which URL do browser components use?\n.env.local\n\n```\nNEXT_PUBLIC_API_URL=https://v2.example.com\n```",
    "options": [
      "Always the new v2 URL immediately",
      "The v1 URL inlined at build time until the app is rebuilt",
      "No URL, because public variables are build-only",
      "A random value chosen per request"
    ],
    "correctIndex": 1,
    "explanation": "`NEXT_PUBLIC_` values are inlined into the client bundle at build time. Editing `.env.local` afterwards does not change an already-built production bundle until it is rebuilt.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "In current Next.js versions, what must this page do before reading the slug?\napp/docs/[slug]/page.tsx\n\n```\nexport default function Page({ params }) {\n  return <h1>{params.slug}</h1>;\n}\n```",
    "options": [
      "Read it from `useSearchParams` only",
      "Call `params()` as a function",
      "Await the promise-valued `params` prop to obtain `{ slug }`",
      "Import it from `next/headers`"
    ],
    "correctIndex": 2,
    "explanation": "Current App Router versions pass `params` as a Promise in pages, layouts, and route handlers. The component must await it before destructuring values such as `slug`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Which URL renders this page file?\napp/shop/[category]/item/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { category, id } = await params;\n  return <p>{category}-{id}</p>;\n}\n```",
    "options": [
      "`/shop/item` only",
      "`/item/42`",
      "`/shop/[category]/item/[id]` literally",
      "`/shop/shoes/item/42`, showing `shoes-42`"
    ],
    "correctIndex": 3,
    "explanation": "Each bracketed folder contributes one dynamic segment, so `/shop/shoes/item/42` supplies `category=\"shoes\"` and `id=\"42\"`. The literal bracket names never appear in the URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "For `/dashboard/billing`, in what order do these layouts render?\napp/dashboard/layout.tsx renders <section>Dashboard{children}</section>\napp/dashboard/billing/layout.tsx renders <div>Billing{children}</div>\napp/dashboard/billing/page.tsx renders <p>Pay</p>",
    "options": [
      "Root, then Dashboard section, then Billing div, then Pay",
      "Billing div, then Dashboard section, then Pay",
      "Pay only",
      "Dashboard and Billing in parallel, without nesting"
    ],
    "correctIndex": 0,
    "explanation": "Ancestor layouts wrap descendant segments, so the dashboard section surrounds the billing div, which surrounds the page content. Visual order follows that nesting.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "What happens for `/items/3` with this configuration?\napp/items/[id]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ id: \"1\" }, { id: \"2\" }];\n}\nexport default function Page() { return <p>Item</p>; }\n```",
    "options": [
      "It renders on demand and is then cached",
      "It returns the not-found page because only ids 1 and 2 were generated",
      "It redirects to `/items/1`",
      "It renders with id `3` from the query string"
    ],
    "correctIndex": 1,
    "explanation": "With `dynamicParams = false`, only paths returned by `generateStaticParams` exist for this static route. Any other id is not generated on demand and falls through to not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Which URLs match this required catch-all page?\napp/files/[...path]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { path } = await params;\n  return <p>{path.join(\"/\")}</p>;\n}\n```",
    "options": [
      "Only `/files`",
      "Every URL on the site",
      "`/files/a/b` shows `a/b`, but `/files` alone does not match",
      "Only URLs containing a literal `[...path]`"
    ],
    "correctIndex": 2,
    "explanation": "The required catch-all captures one or more trailing segments as an array. `/files/a/b` therefore renders `a/b`, while `/files` needs the optional catch-all form.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Which URLs do these route-group pages create?\napp/(admin)/dashboard/page.tsx\napp/(marketing)/page.tsx",
    "options": [
      "`/admin/dashboard` and `/marketing`",
      "`/dashboard` only if linked",
      "Both are hidden route groups with no URLs",
      "They create `/dashboard` and `/`"
    ],
    "correctIndex": 3,
    "explanation": "Parenthesised group names are omitted from the URL path. The admin dashboard is therefore `/dashboard`, and the marketing root page is `/`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "What fills the `panel` prop in this layout?\napp/layout.tsx\n\n```\nexport default function Layout({ children, panel }) {\n  return <main>{children}<aside>{panel}</aside></main>;\n}\napp/@panel/page.tsx renders <p>Filters</p>\n```",
    "options": [
      "The `@panel/page.tsx` content, “Filters”, in the aside",
      "The root `page.tsx` content",
      "Nothing, because slots need a client component",
      "`loading.tsx` from the app root"
    ],
    "correctIndex": 0,
    "explanation": "A folder named `@panel` becomes the `panel` prop of the layout in its parent segment. Next.js renders that slot’s matching page there alongside `children`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "A user soft-navigates from `/feed` to `/feed/item/9`, then hard-loads `/feed/item/9` in a new tab. What differs?\napp/feed/(.)item/[id]/page.tsx renders a <dialog> overlay",
    "options": [
      "Both cases always show the identical full page",
      "Soft navigation opens the intercepting dialog over the feed, while a hard load renders the canonical item page",
      "Hard load shows the dialog and soft navigation replaces the feed",
      "Neither navigation matches the URL"
    ],
    "correctIndex": 1,
    "explanation": "Intercepting routes apply to client-side transitions reaching the target from the matching context. A direct load has no feed context, so Next.js renders the real item route instead of the overlay.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Which URL does this link point to?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href={{ pathname: \"/docs/[slug]\", query: { slug: \"intro\" } }}>Intro</Link>;\n}\n```",
    "options": [
      "`/docs/intro?slug=intro`",
      "`/docs/[slug]?slug=intro`",
      "`/docs/intro`",
      "`/` because dynamic hrefs are unsupported"
    ],
    "correctIndex": 2,
    "explanation": "For a dynamic pathname, Next.js substitutes query values matching bracketed segments into the path. The remaining query entries, if any, would be appended as search params.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "What happens when this button is clicked?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Back() {\n  const router = useRouter();\n  return <button onClick={() => router.back()}>Back</button>;\n}\n```",
    "options": [
      "It navigates to `/`",
      "It pushes a new history entry for the current page",
      "It refreshes server data only",
      "It moves to the previous entry in browser history, if one exists"
    ],
    "correctIndex": 3,
    "explanation": "`router.back()` delegates to the browser history stack, moving backwards when an entry exists. It does not manufacture a fallback route when the user landed directly on the page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "A request to `/api/users` arrives with this config. What serves it and what URL does the user see?\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/api/:path*\", destination: \"https://backend.example.com/:path*\" }];\n  }\n};\n```",
    "options": [
      "The backend at `https://backend.example.com/users` serves it internally, while the browser URL stays `/api/users`",
      "The browser is redirected to the backend domain",
      "Next.js returns its own 404 page",
      "The request is rejected because destinations must be local"
    ],
    "correctIndex": 0,
    "explanation": "A rewrite proxies matching paths to the destination without changing the browser URL. Wildcard segments are forwarded into the destination path.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Where does the count come from and where is it displayed?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const total = await db.count(\"orders\");\n  return <Badge total={total} />;\n}\napp/badge.tsx\n\"use client\"\nexport default function Badge({ total }) { return <p>{total}</p>; }\n```",
    "options": [
      "The browser queries the database directly before showing the badge",
      "The server queries the database and passes the serialisable number to the client badge",
      "The badge is rendered only on the server forever",
      "The count is stored in a cookie by default"
    ],
    "correctIndex": 1,
    "explanation": "The Server Component page awaits the database on the server and passes a plain number across the boundary. The client badge then renders and hydrates with that value.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "What goes wrong with this file in a production build?\napp/widget.tsx\n\n```\n\"use client\"\nimport { querySecret } from \"./db\";\nexport default function Widget() { return <p>{querySecret()}</p>; }\n```",
    "options": [
      "Nothing; client components can import database modules safely",
      "The widget becomes a Server Component automatically",
      "The client bundle tries to include server-only database code, which Next.js rejects or leaks into the client",
      "Only the CSS stops working"
    ],
    "correctIndex": 2,
    "explanation": "Everything imported by a Client Component is bundled for the browser, including transitive server-only modules. Importing a database client there breaks the boundary and puts secrets at risk.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "How do these two independent fetches run?\n\n```\nasync function getUser() { return fetch(\"https://api.example.com/me\").then(r => r.json()); }\nasync function getPosts() { return fetch(\"https://api.example.com/posts\").then(r => r.json()); }\nexport default async function Page() {\n  const user = await getUser();\n  const posts = await getPosts();\n  return <p>{user.name} {posts.length}</p>;\n}\n```",
    "options": [
      "In parallel automatically",
      "Only on the client after hydration",
      "From the Data Cache with no requests",
      "Sequentially as a waterfall, because the second await starts after the first resolves"
    ],
    "correctIndex": 3,
    "explanation": "Awaiting `getUser()` before calling `getPosts()` serialises two independent requests. Starting both promises first and awaiting them together would let them run concurrently.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "performance"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Two Server Components fetch the same URL this way during one production request sequence. What happens on the second fetch?\n\n```\nawait fetch(\"https://api.example.com/config\", { cache: \"force-cache\" })\n```",
    "options": [
      "The cached Data Cache response is reused without another network request",
      "A browser request is forced every time",
      "The fetch always throws in production",
      "Next.js appends a cache-busting query parameter"
    ],
    "correctIndex": 0,
    "explanation": "`force-cache` stores the response in the Data Cache keyed by URL and options. Later identical fetches can be served from that cache until revalidation removes the entry.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "After this action saves a product, when does the tagged product list refresh?\n\n```\n\"use server\"\nimport { revalidateTag } from \"next/cache\";\nexport async function saveProduct() {\n  await db.updateProduct();\n  revalidateTag(\"products\");\n}\n// fetch for products uses next: { tags: [\"products\"] }\n```",
    "options": [
      "Only after the next deployment",
      "Entries tagged `products` are invalidated, so the next request refetches them",
      "The browser must hard-refresh every client",
      "The tag is removed from all other routes too"
    ],
    "correctIndex": 1,
    "explanation": "`revalidateTag(\"products\")` purges Data Cache entries carrying that tag. The next matching fetch goes back to the origin and repopulates the cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Which pages exist when `next build` for this route finishes?\napp/categories/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"shoes\" }, { name: \"hats\" }];\n}\nexport default function Page() { return <p>Category</p>; }\n```",
    "options": [
      "No pages; params must come from the URL only",
      "Only `/categories`",
      "`/categories/shoes` and `/categories/hats` are prerendered",
      "Every category in the database, whether listed or not"
    ],
    "correctIndex": 2,
    "explanation": "`generateStaticParams` enumerates the concrete paths for a dynamic segment at build time. Next.js prerenders exactly the returned combinations and builds on demand for others unless restricted.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "A page renders `{Date.now()}` and exports `revalidate = 10`. A visitor arrives at t=11, then another arrives after regeneration. What do they see?\n\n```\nexport const revalidate = 10;\nexport default function Page() { return <p>{Date.now()}</p>; }\n```",
    "options": [
      "Both wait for a rebuild and see the same time",
      "Both see a 500 error",
      "The first sees t=11 exactly and the second sees no page",
      "The t=11 visitor sees the stale cached time, and a later visitor sees the regenerated time"
    ],
    "correctIndex": 3,
    "explanation": "After the interval expires, ISR serves the stale cached page while regenerating in the background. The next request after that regeneration receives the fresh timestamp.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "What does a visitor see first for this page?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Reports</h1><Suspense fallback={<p>Crunching numbers…</p>}><SlowChart /></Suspense></main>;\n}\n```",
    "options": [
      "The heading plus “Crunching numbers…” while the chart streams in",
      "A blank page until the chart finishes",
      "Only the chart, with no heading",
      "An error page because Suspense needs a client component"
    ],
    "correctIndex": 0,
    "explanation": "The shell containing the heading is ready immediately, and the unresolved chart is replaced by its fallback. Streaming then swaps in the chart without resending the heading.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "What does `GET /api/region` return for a request carrying `x-region: eu-west`?\napp/api/region/route.ts\n\n```\nexport const runtime = \"edge\";\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ region: h.get(\"x-region\") });\n}\n```",
    "options": [
      "A filesystem error, because edge has no headers",
      "`{ \"region\": \"eu-west\" }`, using Web-standard APIs available at the edge",
      "`{ \"region\": null }` always, because headers are Node-only",
      "An HTML page rendered by React"
    ],
    "correctIndex": 1,
    "explanation": "The Edge Runtime supports `headers()` and Web-standard request handling, so the handler can read the forwarded header and return JSON. Node-only modules are what the edge restriction removes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "headers"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "What response does `POST /api/notes` with JSON `{\"title\":\"Hi\"}` produce?\napp/api/notes/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json({ title: body.title }, { status: 201 });\n}\n```",
    "options": [
      "A rendered React page for the note",
      "A redirect to `/`",
      "HTTP 201 with JSON `{ \"title\": \"Hi\" }`",
      "HTTP 200 with the request URL as plain text"
    ],
    "correctIndex": 2,
    "explanation": "The exported `POST` handler parses the JSON body and returns it in a `Response.json` with status 201. Route Handlers return HTTP responses directly, not JSX.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "What does `GET /api/users/7` return from this Pages Router handler?\npages/api/users/[id].ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```",
    "options": [
      "`{ \"id\": \"users\" }`",
      "`{ \"id\": undefined }`",
      "An HTML 404 page",
      "`{ \"id\": \"7\" }`"
    ],
    "correctIndex": 3,
    "explanation": "The dynamic `[id]` segment is merged into `req.query`, so the handler echoes `\"7\"` as JSON with status 200. Pages API handlers use the `(req, res)` signature.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Where and how does `saveName` run when the client button calls it?\n\n```\n// app/actions.ts\n\"use server\"\nexport async function saveName(name) { return { saved: name }; }\n// app/button.tsx\n\"use client\"\nimport { saveName } from \"./actions\";\n<button onClick={async () => { await saveName(\"Ada\"); }}>\n```",
    "options": [
      "On the server as a POST-style invocation, returning `{ saved: \"Ada\" }` to the caller",
      "Entirely in the browser, including the function body",
      "Only during `next build`",
      "As a static page render"
    ],
    "correctIndex": 0,
    "explanation": "Importing a `\"use server\"` module into a Client Component creates a callable reference; the function body still executes on the server. Its return value is serialised back to the client.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "A Proxy adds a header this way. What can downstream server code read on the same request?\n\n```\nconst h = new Headers(request.headers);\nh.set(\"x-forwarded-role\", \"admin\");\nreturn NextResponse.next({ request: { headers: h } });\n```",
    "options": [
      "Nothing; headers are dropped after Proxy",
      "The `x-forwarded-role: admin` header via `headers()` in server code",
      "Only cookies set by the browser",
      "The original URL path in a cookie"
    ],
    "correctIndex": 1,
    "explanation": "Forwarding modified request headers with `NextResponse.next({ request: { headers } })` makes them visible to pages and Route Handlers. That is a common way to pass identity from Proxy to the app.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "This form has two checked boxes both named `tag`. What does the action receive for them?\n\n```\nasync function create(formData) {\n  \"use server\";\n  const tags = formData.getAll(\"tag\");\n  await save(tags);\n}\n<form action={create}>\n  <input type=\"checkbox\" name=\"tag\" value=\"react\" defaultChecked />\n  <input type=\"checkbox\" name=\"tag\" value=\"next\" defaultChecked />\n</form>\n```",
    "options": [
      "Only the string `reactnext`",
      "A single `File` object",
      "`[\"react\", \"next\"]` from `getAll(\"tag\")`",
      "An empty array, because checkboxes are client state"
    ],
    "correctIndex": 2,
    "explanation": "Same-named form fields submit repeated entries, and `getAll` collects them in order. The action therefore saves both checked tag values.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "After this Route Handler responds, where does the `session` cookie appear?\n\n```\nimport { cookies } from \"next/headers\";\nexport async function POST() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n  return Response.json({ ok: true });\n}\n```",
    "options": [
      "In `document.cookie` for JavaScript to read",
      "Inside the JSON response body",
      "Only in the request headers of the same response",
      "In a `Set-Cookie` response header sent to the browser"
    ],
    "correctIndex": 3,
    "explanation": "Setting a cookie in a Route Handler makes Next.js emit `Set-Cookie` on the response. Because it is `httpOnly`, browser JavaScript cannot read its value even though the browser stores and sends it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "What does this handler report for a client sending `user-agent: TestBot/1.0`?\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const ua = (await headers()).get(\"user-agent\");\n  return Response.json({ ua });\n}\n```",
    "options": [
      "`{ \"ua\": \"TestBot/1.0\" }`",
      "`{ \"ua\": null }`, because user-agent is stripped",
      "The page HTML for the route",
      "A 404, because Route Handlers cannot read headers"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` exposes incoming request headers to Route Handlers, including `user-agent`. The handler echoes that value as JSON.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "What `<title>` does a child page with title “Shoes” render under this layout?\n\n```\nexport const metadata = { title: { default: \"Shop\", template: \"%s — Shop\" } };\nexport default function Layout({ children }) { return children; }\n```",
    "options": [
      "`Shop`",
      "`Shoes — Shop`",
      "`Shoes` with no suffix ever",
      "`%s — Shop` literally"
    ],
    "correctIndex": 1,
    "explanation": "The parent template interpolates the child title at `%s`, producing `Shoes — Shop`. The `default` value applies only when a child segment defines no title of its own.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "On a 390px-wide phone, which candidate does this `sizes` value favour for a full-width hero?\n\n```\n<Image src=\"/hero.png\" alt=\"Hero\" fill sizes=\"(max-width: 600px) 100vw, 400px\" />\n```",
    "options": [
      "Always the largest original, on every device",
      "Only a 400px candidate, even on phones",
      "A candidate sized for the full viewport width on small screens",
      "No responsive candidate; fill disables optimisation"
    ],
    "correctIndex": 2,
    "explanation": "`sizes` tells the browser how wide the image will render at each breakpoint. On a phone the media condition matches `100vw`, so a viewport-width candidate is appropriate instead of the desktop 400px size.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "After this layout renders, what does `var(--font-brand)` resolve to in CSS?\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", variable: \"--font-brand\" });\nexport default function Layout({ children }) {\n  return <html className={brand.variable}><body>{children}</body></html>;\n}\n```",
    "options": [
      "The literal text `Brand.woff2`",
      "A colour imported from `globals.css`",
      "An empty value until JavaScript runs",
      "The generated font-family for Brand, available to CSS via the variable"
    ],
    "correctIndex": 3,
    "explanation": "The `variable` option assigns the generated font family to an HTML class that defines the CSS variable. Styles can then use `font-family: var(--font-brand)` anywhere under that element.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "When does this script load relative to page interactivity?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/analytics.js\" strategy=\"afterInteractive\" />;\n}\n```",
    "options": [
      "After hydration, without blocking first paint",
      "Before any HTML is sent, in the `<head>` parser-blocking position",
      "Only when the window `load` event has fired and the main thread is idle",
      "Never; `afterInteractive` is invalid"
    ],
    "correctIndex": 0,
    "explanation": "`afterInteractive` loads the script after the page has hydrated, so it does not block initial rendering. That suits analytics and widgets that are not needed for first paint.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "What enables Tailwind utilities like `className=\"flex p-4\"` in this App Router project?\n\n```\n// app/globals.css\n@import \"tailwindcss\";\n// app/layout.tsx\nimport \"./globals.css\";\n```",
    "options": [
      "The `next/script` component",
      "Importing the Tailwind stylesheet once in the root layout’s global CSS, processed by the build",
      "Adding classes to `public/tailwind.js`",
      "Importing Tailwind inside every component separately"
    ],
    "correctIndex": 1,
    "explanation": "Global CSS imported in the root layout applies to the whole app. The Tailwind import in `globals.css` is processed at build time, making its utility classes available by name in components.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "This dashboard page throws while rendering. What does the user see, and what happens to `/about`?\n\n```\n// app/dashboard/error.tsx\n\"use client\"\nexport default function Error() { return <p>Dashboard failed</p>; }\n// app/dashboard/page.tsx throws new Error(\"boom\")\n```",
    "options": [
      "The whole app shows a blank screen",
      "`/about` also shows “Dashboard failed”",
      "The dashboard segment shows “Dashboard failed”, while unrelated routes render normally",
      "Next.js silently renders an empty dashboard"
    ],
    "correctIndex": 2,
    "explanation": "`error.tsx` is a client error boundary scoped to its segment. Navigating to a sibling route outside that segment is unaffected.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "While this page awaits its data, what is shown for `/feed`?\n\n```\n// app/feed/loading.tsx\nexport default function Loading() { return <p>Loading feed…</p>; }\n// app/feed/page.tsx\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
    "options": [
      "A blank document until data arrives",
      "The root layout’s error page",
      "The previous page frozen with no feedback",
      "“Loading feed…” in the feed segment while the page resolves"
    ],
    "correctIndex": 3,
    "explanation": "`loading.tsx` wraps the segment in a Suspense boundary, so navigation shows its UI immediately. The shared layout around it stays mounted and interactive.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "What is rendered for `/products/missing`?\n\n```\n// app/products/[id]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/products/[id]/not-found.tsx renders <p>No such product</p>\n```",
    "options": [
      "“No such product” from the nearest `not-found.tsx`, with a 404 status",
      "A successful 200 page with an empty heading",
      "The dashboard error boundary",
      "A redirect to `/products` the browser follows automatically"
    ],
    "correctIndex": 0,
    "explanation": "Calling `notFound()` throws the special not-found signal, rendering the closest `not-found.tsx` with a 404 status. That scoped file wins over the app-level one.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "What does this Playwright test assert when run against `npm run start`?\n\n```\nimport { test, expect } from \"@playwright/test\";\ntest(\"home title\", async ({ page }) => {\n  await page.goto(\"/\");\n  await expect(page).toHaveTitle(/Shop/);\n});\n```",
    "options": [
      "That the build contains no TypeScript errors",
      "That the home page document title matches /Shop/",
      "That a Server Action returns JSON",
      "That every image has width and height"
    ],
    "correctIndex": 1,
    "explanation": "Playwright drives a real browser, navigates to the served production page, and asserts its title. The web server must be running at the configured base URL for the test to reach it.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "With `output: \"standalone\"`, which command serves the generated `server.js` in a container?\n\n```\n// Dockerfile excerpt\nCOPY .next/standalone ./\nCMD [\"node\", \"server.js\"]\n```",
    "options": [
      "`next export` with no server at all",
      "`npm run dev` in production mode",
      "`node server.js` from the standalone output folder",
      "`next build` on every container start"
    ],
    "correctIndex": 2,
    "explanation": "Standalone output produces a self-contained `server.js` plus traced dependencies. Containers run that Node entrypoint instead of invoking `next start` over the full project.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Why does this hero image use `priority`?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={1200} height={600} priority />;\n}\n```",
    "options": [
      "It makes the image a Client Component",
      "It disables responsive resizing",
      "It converts the PNG to a font",
      "It preloads the likely largest-contentful-paint image instead of lazy-loading it"
    ],
    "correctIndex": 3,
    "explanation": "`priority` preloads the image and excludes it from lazy loading, improving largest-contentful-paint for above-the-fold media. It should be reserved for that first hero, not every image.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "After `npm run build`, what does this command do?\n\n```\n{ \"scripts\": { \"start\": \"next start -p 4000\" } }\n```",
    "options": [
      "Starts the production server on port 4000",
      "Starts a development server with hot reload",
      "Rebuilds the project into `out/`",
      "Runs the test suite"
    ],
    "correctIndex": 0,
    "explanation": "`next start -p 4000` serves the existing production build, here on port 4000. It expects `next build` to have produced the `.next` output first.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Which of these files creates a public route?\n- src/components/SearchBox.tsx\n- src/app/search/page.tsx\n- src/lib/format.ts\n- public/banner.png",
    "options": [
      "`src/components/SearchBox.tsx`",
      "`src/app/search/page.tsx`, serving `/search`",
      "`public/banner.png`, serving `/search`",
      "None of them creates a route"
    ],
    "correctIndex": 1,
    "explanation": "Only the `page` file inside `app` defines a route; components, libraries, and public assets are support files. The banner is served at `/banner.png`, not as a page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "A counter lives in `app/shop/template.tsx`. Navigating from `/shop/shoes` to `/shop/hats` — what happens to the count?\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Template({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}{n}</div>;\n}\n```",
    "options": [
      "It keeps its value, like a layout",
      "It is stored in the URL query string",
      "It resets to 0 because templates remount on navigation",
      "It increments automatically on every navigation"
    ],
    "correctIndex": 2,
    "explanation": "A template creates a new component instance for each navigation to a child segment, so its local state resets. Layouts, by contrast, preserve state across sibling navigations.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Which file in this Pages Router project can add a `lang=\"en\"` attribute to `<html>`?\npages/_app.tsx wraps every page\npages/_document.tsx extends ServerDocument methods such as getInitialProps",
    "options": [
      "`pages/_app.tsx`, because it wraps pages",
      "Any page component via a `useEffect`",
      "A layout in the App Router merged automatically",
      "`pages/_document.tsx`, which controls the server document"
    ],
    "correctIndex": 3,
    "explanation": "`_document` is the only Pages Router file allowed to customise the initial `<html>` and `<body>` on the server. `_app` composes page components inside that document.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "With this config, what status and location does `GET /old/guide` receive?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old/:path*\", destination: \"/new/:path*\", permanent: true }];\n  }\n};\n```",
    "options": [
      "308 redirect to `/new/guide`",
      "200 rewrite serving `/old/guide` unchanged",
      "307 redirect to `/`",
      "404 from the not-found page"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` sends a cacheable 308, and the `:path*` wildcard carries `guide` from source to destination. The browser then requests the new URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Which React capabilities does the App Router build its rendering model around?",
    "options": [
      "Only class components and `componentDidMount`",
      "Server Components, Server Actions, and streaming with Suspense",
      "DOM manipulation through refs to the document",
      "Server-side rendering of Pages Router `_app` only"
    ],
    "correctIndex": 1,
    "explanation": "The App Router is built on React features for server rendering: Server Components, Server Actions, and Suspense-based streaming. Client Components are added at explicit boundaries inside that model.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What is `instrumentation.ts` used for at Next.js server startup?",
    "options": [
      "Defining the root layout",
      "Storing public assets",
      "Registering monitoring or telemetry such as OpenTelemetry when the server starts",
      "Replacing `next.config.js`"
    ],
    "correctIndex": 2,
    "explanation": "The instrumentation hook runs once when a server instance starts, making it the place to initialise OpenTelemetry, error reporting, or other observability integrations. It does not define routes or configuration.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Which features are specific to the App Router’s file conventions rather than the Pages Router?",
    "options": [
      "File-based `<Link>` navigation",
      "Static file serving from `public`",
      "`getStaticProps` data fetching",
      "Parallel and intercepting routes defined by `@slot` and `(.)` folders"
    ],
    "correctIndex": 3,
    "explanation": "Slots and intercepting folders are App Router conventions that compose a layout from several route trees. The Pages Router has neither convention.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "When does `getServerSideProps` run in the Pages Router?",
    "options": [
      "On every request on the server, passing fresh props to the page",
      "Only once at build time",
      "Only in the browser after hydration",
      "Only inside API routes"
    ],
    "correctIndex": 0,
    "explanation": "`getServerSideProps` executes per request and serialises its returned props into the page. That opts the page out of static optimisation in favour of request-time data.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Which forms can `next.config.js` take?",
    "options": [
      "Only a JSON file parsed by the browser",
      "A JavaScript or TypeScript config module, including an async function returning the config object",
      "Only environment variables",
      "A CSS file with a config comment"
    ],
    "correctIndex": 1,
    "explanation": "The config is a Node module and may export an object directly or an async function that computes it. That flexibility lets it read environment variables at startup.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What does `compiler: { removeConsole: { exclude: ['error'] } }` do in a production build?",
    "options": [
      "Removes React from the bundle",
      "Logs every console call to a file",
      "Strips console calls except `console.error` during compilation",
      "Disables all error handling"
    ],
    "correctIndex": 2,
    "explanation": "The compiler option uses build-time transforms to drop eligible `console.*` calls from production output while keeping the excluded categories. It is a compiler setting, not a runtime logger.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "performance"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Why is a `NEXT_PUBLIC_` value not a runtime switch for a deployed client bundle?",
    "options": [
      "Because the browser deletes unknown variables",
      "Because public variables are encrypted at rest",
      "Because they are read only by middleware",
      "Because Next.js inlines them at build time, so changing them requires a rebuild to reach that bundle"
    ],
    "correctIndex": 3,
    "explanation": "Public values are substituted into client code when the bundle is built. A runtime environment change alone cannot rewrite code already delivered to browsers.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "What risk comes with `typescript.ignoreBuildErrors: true`?",
    "options": [
      "Type errors stop failing `next build`, so broken types can ship unnoticed",
      "TypeScript is removed from the project",
      "Every page becomes dynamic",
      "Runtime errors become impossible"
    ],
    "correctIndex": 0,
    "explanation": "Ignoring build errors only suppresses the build-time signal; the underlying type mismatches remain in the source. It should be a temporary escape hatch, not a permanent setting.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "How is an App Router route table defined compared with a hand-written router config?",
    "options": [
      "By an array of path strings in `next.config.js`",
      "By the folder and special-file hierarchy under `app`",
      "By entries in a client-side route object",
      "By the names of CSS modules"
    ],
    "correctIndex": 1,
    "explanation": "Folders, dynamic segments, groups, and special files under `app` form the route tree. There is no central routes array to keep in sync.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Can a layout be an async Server Component that fetches shared data?",
    "options": [
      "No; layouts must be synchronous",
      "No; only pages may fetch",
      "Yes; layouts can await server data and pass it to nested server or client children",
      "Only through `getServerSideProps`"
    ],
    "correctIndex": 2,
    "explanation": "Layouts render on the server by default and can be `async`, so they can load session or navigation data once for their subtree. Children still arrive through props.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "In current Next.js versions, how do Route Handlers receive dynamic segment values?",
    "options": [
      "As props to a React component",
      "From `req.query` on a Pages-style request",
      "From the URL string only, with no API",
      "As a second `context` argument whose `params` is a Promise to await"
    ],
    "correctIndex": 3,
    "explanation": "A handler such as `GET(request, context)` receives `context.params` as a Promise in current versions. Awaiting it yields the segment values for that request.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "route-handlers"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "What is `params.slug` for `/docs` using an optional catch-all `[[...slug]]`?",
    "options": [
      "`undefined`, because no segments were captured",
      "An empty string always",
      "The array `[\"docs\"]`",
      "`null` with a redirect"
    ],
    "correctIndex": 0,
    "explanation": "The optional catch-all matches the parent path with no captured segments, leaving `slug` undefined. Code must handle that case instead of assuming an array is present.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Why would a project give different route groups different root layouts?",
    "options": [
      "To duplicate the same home page",
      "To provide different document shells, such as a marketing site and an authenticated app, at distinct URL trees",
      "To disable the App Router",
      "To make group names appear in URLs"
    ],
    "correctIndex": 1,
    "explanation": "Each root layout in a top-level route group supplies its own `<html>` and `<body>` for the routes under that group. The group name itself stays out of the URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "What does it mean for parallel route slots to be independent?",
    "options": [
      "They share one `page.tsx` file",
      "They must all navigate together",
      "Each slot can match, load, and show its fallback independently of the others",
      "They are rendered only on the client"
    ],
    "correctIndex": 2,
    "explanation": "Slots are separate subtrees with their own matching and fallbacks, so one can update while another retains its content. A layout composes the results.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "app-router"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Which intercepting prefix reaches a segment at the application root from a deeply nested folder?",
    "options": [
      "`(.)`",
      "`(..)`",
      "`(..;..)` only",
      "`(...)`"
    ],
    "correctIndex": 3,
    "explanation": "Three dots resolve to the root segment regardless of nesting depth, while one and two dot groups step up one or two levels. That makes the convention predictable in deep trees.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "What is the default prefetch behaviour of a production `Link` to a static route?",
    "options": [
      "It prefetches when the link enters the viewport",
      "It never prefetches",
      "It downloads the entire site",
      "It prefetches only after a click"
    ],
    "correctIndex": 0,
    "explanation": "In production, `Link` prefetches static routes as they approach the viewport, so navigation feels instant. Dynamic routes prefetch only their shared/loading parts by default unless configured.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Why should `useSearchParams` be wrapped in a Suspense boundary in a statically generated page?",
    "options": [
      "To enable the Edge Runtime",
      "Because search params otherwise bail the page out of static prerendering to client rendering",
      "Because it returns a Promise",
      "Because it can only run in Route Handlers"
    ],
    "correctIndex": 1,
    "explanation": "Reading search params on the client during prerendering would force a client-side bailout for the whole boundary. A Suspense boundary confines that bailout to the component that needs the values.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What do rewrite phases such as `beforeFiles`, `afterFiles`, and `fallback` control?",
    "options": [
      "The order stylesheets are loaded",
      "Which fonts are downloaded",
      "When rewrites are checked relative to filesystem pages and dynamic routes",
      "How images are compressed"
    ],
    "correctIndex": 2,
    "explanation": "`beforeFiles` rewrites run before pages, `afterFiles` run after filesystem checks but before dynamic routes, and `fallback` runs last. The phase decides whether a real page or a rewrite wins.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "routing"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Which advantage comes from a Server Component being an async function?",
    "options": [
      "It can use React hooks for fetching",
      "It runs in the browser with `await`",
      "It automatically becomes a Client Component",
      "It can await data directly during server rendering"
    ],
    "correctIndex": 3,
    "explanation": "Async Server Components can await fetches or database calls inline and render with the resolved data. Client fetching effects are not needed for that server work.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "What happens to a Client Component during the initial server response?",
    "options": [
      "It is prerendered to HTML on the server, then hydrated in the browser",
      "It is skipped entirely until clicked",
      "It always runs only in a web worker",
      "It is converted to a Server Action"
    ],
    "correctIndex": 0,
    "explanation": "Client Components participate in SSR by producing initial HTML on the server, after which React hydrates them for interactivity. Interactivity, not rendering, is what waits for the browser.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What does React’s `cache()` do for a function called repeatedly during one server render?",
    "options": [
      "Stores it in localStorage",
      "Memoises per-request results so identical calls share one execution",
      "Caches it forever in the Data Cache",
      "Moves it to the client"
    ],
    "correctIndex": 1,
    "explanation": "React `cache()` deduplicates calls with the same arguments for the duration of a single request render. It does not persist responses across requests like the Data Cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What does the Full Route Cache store for a static route?",
    "options": [
      "Only raw database tables",
      "Only client cookies",
      "The rendered RSC payload and HTML so the route can be served without re-rendering",
      "The source maps for every component"
    ],
    "correctIndex": 2,
    "explanation": "Prerendered static routes keep their rendered output in the Full Route Cache and on the server/CDN. Redeployment or revalidation is what replaces that stored response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "What happens when `revalidatePath('/blog/[slug]', 'page')` is called with a dynamic template?",
    "options": [
      "It deletes the blog folder",
      "It redirects every blog URL",
      "It clears browser history",
      "It invalidates cached pages matching that dynamic route pattern"
    ],
    "correctIndex": 3,
    "explanation": "Passing a route pattern with a type revalidates the generated pages for that pattern rather than one literal URL. A literal path would target just that page.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Which of these makes a route render dynamically instead of statically by default?",
    "options": [
      "Using request-time APIs such as `headers()`, `cookies()`, or an uncached `fetch`",
      "Exporting a `metadata` object",
      "Using a nested layout",
      "Adding a `loading.tsx` file"
    ],
    "correctIndex": 0,
    "explanation": "Request-dependent APIs opt a route into dynamic rendering because their values differ per visitor. Metadata, layouts, and loading files alone do not force per-request rendering.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "data-fetching"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "How can ISR be triggered on demand rather than only by time?",
    "options": [
      "By restarting the browser",
      "By calling `revalidatePath` or `revalidateTag` when data changes, so the next request regenerates",
      "By deleting `node_modules`",
      "By changing the favicon"
    ],
    "correctIndex": 1,
    "explanation": "On-demand revalidation purges specific cached entries from application code. The following request then regenerates those pages while other static pages stay cached.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Why does placing a Suspense boundary close to a slow component improve streaming?",
    "options": [
      "It loads that component on the client instead",
      "It disables caching for the whole page",
      "Only the slow subtree waits behind its fallback while surrounding content streams immediately",
      "It converts the component to a Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Boundary placement controls blast radius: a boundary around the slow component lets everything outside it render and flush first. A boundary at the page root would hold back the whole segment.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "What trade-off comes with running a route on the Edge Runtime?",
    "options": [
      "Routes become static HTML only",
      "Every request pays a full server boot",
      "The browser must install Node.js",
      "Low latency near users, at the cost of a restricted Web-standard API surface"
    ],
    "correctIndex": 3,
    "explanation": "Edge isolates start close to the user and scale quickly, but they omit much of Node.js. Work needing filesystem or native modules belongs on the Node runtime instead.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Which Route Handler responses are eligible for static caching by default?",
    "options": [
      "A `GET` with no dynamic functions or request data, which can be prerendered and cached",
      "A `POST` that creates records",
      "A handler reading cookies on every request",
      "A handler returning `Set-Cookie` headers"
    ],
    "correctIndex": 0,
    "explanation": "Cacheable `GET` handlers without dynamic APIs can be treated like static routes. Mutating methods and request-dependent reads opt out because their responses vary.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "How does a Pages Router API route differ from an App Router Route Handler in shape?",
    "options": [
      "Both use named method exports",
      "Pages API routes use one default `(req, res)` handler that branches on `req.method`",
      "Pages API routes render JSX",
      "Route Handlers use `res.status().json()`"
    ],
    "correctIndex": 1,
    "explanation": "Pages API files export a single default handler receiving Node-style request and response objects. App Router handlers instead export per-method functions returning Web responses.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Which condition is required for values a Server Action returns to a client caller?",
    "options": [
      "They must be React elements",
      "They must be functions",
      "They must be serialisable across the server-client boundary",
      "They must be stored in cookies first"
    ],
    "correctIndex": 2,
    "explanation": "Server Action results travel over HTTP to the client, so only serialisable values can cross. Class instances, functions, and other non-serialisable objects are rejected.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What can Proxy do to a request before it reaches a route?",
    "options": [
      "Run React effects in the browser",
      "Compile TypeScript",
      "Render the root layout",
      "Redirect, rewrite, or set request and response headers for downstream code"
    ],
    "correctIndex": 3,
    "explanation": "Proxy intercepts the request early enough to redirect, rewrite to another path, or forward modified headers. Pages and handlers then see the request Proxy chose to pass along.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Why are uncontrolled inputs with `defaultValue` recommended in React/Next.js server-action forms?",
    "options": [
      "Their initial value is submitted without client state plumbing",
      "They disable validation",
      "They render only on the client",
      "They store values in the URL"
    ],
    "correctIndex": 0,
    "explanation": "Uncontrolled inputs let the browser own field values and submit them as FormData, which matches Server Action forms well. The server reads the submitted entries directly.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Where can `cookies().get(...)` be read in the App Router?",
    "options": [
      "In a Client Component via `document.cookie` replacement",
      "In Server Components, Server Functions, and Route Handlers on the server",
      "Only inside `next.config.js`",
      "Only in CSS files"
    ],
    "correctIndex": 1,
    "explanation": "The `next/headers` cookies API is a server API, so reads happen during server rendering or handling. Browser code would use its own cookie access for non-`httpOnly` cookies.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Why is the object returned by `headers()` described as read-only?",
    "options": [
      "It is frozen by the browser",
      "It mirrors a CSS header block",
      "Incoming request headers can be inspected but not mutated for the response from that API",
      "It expires after one render"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` exposes the request that arrived, so server components can read values such as host or `referer`. Changing response headers belongs to Proxy or a Route Handler response.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "metadata"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "What file convention generates a social-card image at `opengraph-image` for a segment?",
    "options": [
      "Placing `og.png` in `public` and linking it manually",
      "Adding it to `sitemap.xml`",
      "Exporting it from CSS",
      "Placing an image such as `opengraph-image.jpg` beside the segment’s page"
    ],
    "correctIndex": 3,
    "explanation": "Special image files beside a route are picked up as that segment’s Open Graph image automatically. The `public` folder serves files but does not bind them to a segment’s metadata.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "When does `placeholder=\"blur\"` on `next/image` need a `blurDataURL`?",
    "options": [
      "For remote images without a locally generated placeholder",
      "For every static import",
      "Only when `priority` is set",
      "Never; blur always downloads a thumbnail automatically"
    ],
    "correctIndex": 0,
    "explanation": "A blur placeholder needs a tiny inline value. Statically imported local images provide one automatically, whereas remote URLs supplied as strings require an explicit `blurDataURL`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "How does `adjustFontFallback` in `next/font` help web performance?",
    "options": [
      "It removes the need for subsets",
      "It sizes the fallback font to reduce layout shift while the web font loads",
      "It embeds the font in every image",
      "It disables `display` options"
    ],
    "correctIndex": 1,
    "explanation": "Next.js computes fallback metrics so text occupies nearly the same space before and after the swap. That reduces cumulative layout shift caused by font substitution.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Where can a `beforeInteractive` script be placed in the App Router?",
    "options": [
      "Anywhere in a page body",
      "Only inside a Route Handler",
      "Only in the root layout, because it must be in the initial HTML head region",
      "Only in a CSS file"
    ],
    "correctIndex": 2,
    "explanation": "`beforeInteractive` scripts are injected into the initial HTML and are restricted to the root layout in the App Router. Page-level placement would be too late to guarantee that position.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Where may global styles be imported from in the App Router?",
    "options": [
      "Only from `_app.tsx`",
      "Only from `pages/index.tsx`",
      "Only through `<link>` tags",
      "From any layout, page, or component under `app`, taking effect for that part of the tree"
    ],
    "correctIndex": 3,
    "explanation": "Unlike the Pages Router, the App Router allows global CSS imports in layouts, pages, and components within `app`. Importing in the root layout is the usual way to make styles site-wide.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "app-router"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Why must `global-error.tsx` render its own `<html>` and `<body>`?",
    "options": [
      "It replaces the root layout when the root layout itself fails, so it must supply the document shell",
      "It is rendered inside an iframe",
      "Browsers require two body elements",
      "It replaces `not-found.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "A global error boundary sits outside the root layout, so the failing shell is unavailable. The fallback therefore has to provide a complete document structure itself.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "What does the instant-loading state from `loading.tsx` preserve during navigation?",
    "options": [
      "A full page reload spinner covering everything",
      "The parent layout and already-loaded surrounding UI, while the segment is pending",
      "The previous page’s exact scroll with no update",
      "All server components without re-rendering"
    ],
    "correctIndex": 1,
    "explanation": "The automatic Suspense boundary is inside the shared layout, so navigation can show the fallback immediately without unmounting that layout. Only the pending segment waits.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Which `not-found.tsx` handles a URL that matches no App Router route at all?",
    "options": [
      "The closest segment’s page",
      "A segment’s `error.tsx`",
      "The root `app/not-found.tsx`",
      "A file in `public`"
    ],
    "correctIndex": 2,
    "explanation": "Unmatched App Router URLs render the root not-found file with a 404 status. Segment-level files handle `notFound()` calls inside their own routes first.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "What environment do unit/component tests with Jest or Vitest for Next.js components normally run in?",
    "options": [
      "A real production CDN",
      "Only inside `next dev`",
      "Inside Route Handlers",
      "A simulated DOM such as jsdom, without a real browser network"
    ],
    "correctIndex": 3,
    "explanation": "Component tests render into jsdom and simulate events, making them fast and isolated. End-to-end browser behaviour still needs a browser runner such as Playwright.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Why does standalone output suit Docker deployments?",
    "options": [
      "It traces only the files the production server needs, shrinking the image",
      "It removes all JavaScript",
      "It converts routes to static HTML",
      "It runs the build inside the browser"
    ],
    "correctIndex": 0,
    "explanation": "Next.js traces required files into the standalone folder, so a container can copy that minimal runtime. It avoids shipping source and dev dependencies in the image.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "How does keeping a heavy library in a Server Component reduce client bundle size?",
    "options": [
      "It preloads the library in every page",
      "Its code stays in the server bundle and is never sent to the browser",
      "It compresses the library into CSS",
      "It moves the library into `public`"
    ],
    "correctIndex": 1,
    "explanation": "Server-only imports are executed and bundled on the server, so their bytes do not download to clients. Only the serialised result crosses to the browser.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Which built-in optimisations does Next.js provide without adding separate optimisation plugins?",
    "options": [
      "Only routing",
      "Only CSS resets",
      "Image, font, and script optimisation through `next/image`, `next/font`, and `next/script`",
      "Only test runners"
    ],
    "correctIndex": 2,
    "explanation": "The framework ships component-level optimisations for images, fonts, and scripts in addition to routing and rendering. They integrate with the build pipeline rather than requiring wrappers.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "performance"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Which generated directory should be gitignored in a Next.js project?",
    "options": [
      "`app`",
      "`public`",
      "`src`",
      "`.next`, the build output directory"
    ],
    "correctIndex": 3,
    "explanation": "`.next` contains generated build and cache output that is recreated by `next build` and `next dev`. Committing it would conflict across machines and deployments.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "deployment"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Can an App Router `page.tsx` be an async function?",
    "options": [
      "Yes; it can await server data before returning JSX",
      "No; pages must be class components",
      "No; async pages require a use client directive",
      "Only Route Handlers can be async"
    ],
    "correctIndex": 0,
    "explanation": "Pages are Server Components by default and may be async, awaiting fetches before rendering. Adding a use client directive would move them to the client and change that behaviour.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Which Pages Router APIs provide build-time and request-time data fetching?",
    "options": [
      "`generateStaticParams` and `cacheLife`",
      "`getStaticProps`/`getStaticPaths` for build time and `getServerSideProps` per request",
      "Server Actions and `revalidateTag`",
      "`use server` and `cookies()`"
    ],
    "correctIndex": 1,
    "explanation": "The Pages Router pairs `getStaticProps` and `getStaticPaths` for prerendering with `getServerSideProps` for per-request props. App Router substitutes server components and cache APIs for that model.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "What does a `headers()` entry in `next.config.js` configure?",
    "options": [
      "Request headers readable in CSS",
      "Browser console output",
      "Custom response headers applied to matching routes",
      "The order of fonts in `<head>`"
    ],
    "correctIndex": 2,
    "explanation": "Config `headers()` returns source/key/value rules that Next.js applies to matching responses. They are response headers, distinct from the request headers read by `headers()`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "headers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "What does running this command change for the developer machine?\nTerminal: npx next telemetry disable",
    "options": [
      "It disables React Strict Mode",
      "It removes `node_modules`",
      "It stops the development server",
      "It opts this machine out of anonymous Next.js telemetry collection"
    ],
    "correctIndex": 3,
    "explanation": "The telemetry subcommand controls Next.js anonymous usage data collection for the local installation. It does not affect the application code, build output, or running servers.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "A request for `/favicon.ico` arrives and this file exists. How is it served?\nProject: src/app/favicon.ico",
    "options": [
      "Automatically as the app icon from the `app` directory convention",
      "Only if every page links to `/src/app/favicon.ico`",
      "From `public` under `/app/favicon.ico`",
      "It 404s because icons must live in `pages`"
    ],
    "correctIndex": 0,
    "explanation": "App Router metadata files in `app` are served at their conventional URLs without manual links. A `src/app` location works the same way when the project uses a `src` directory.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "The counter is clicked twice on `/docs/guide`, then the user navigates to `/docs/api`. What value does the shared layout show?\napp/docs/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}<span>{n}</span></div>;\n}\n```",
    "options": [
      "It resets to 0, because layouts remount per child",
      "It still shows 2, because the shared layout stays mounted across sibling navigation",
      "It shows the old page title instead",
      "It throws because state cannot live in layouts"
    ],
    "correctIndex": 1,
    "explanation": "Navigation between children of the same layout does not remount that layout, so its client state survives. That is the key difference from a `template.tsx` in the same segment.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "When is this Pages Router title fetched and rendered?\npages/about.tsx\n\n```\nexport async function getStaticProps() {\n  return { props: { title: \"About us\" } };\n}\nexport default function About({ title }) { return <h1>{title}</h1>; }\n```",
    "options": [
      "In the browser after every click",
      "On the server for every request forever",
      "Once at build time, then served as a prerendered page with that title",
      "Only inside an API route"
    ],
    "correctIndex": 2,
    "explanation": "`getStaticProps` runs at build time and its props are baked into the prerendered page. Later requests serve that static result without re-running the function.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Which base path does the production server use start-up with this config function?\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n// environment: BASE_PATH=/portal\n```",
    "options": [
      "`/` because async config is ignored",
      "The browser URL, untouched",
      "`/docs` hardcoded by Next.js",
      "`/portal`, resolved by Node.js when the config loads"
    ],
    "correctIndex": 3,
    "explanation": "An async config function is awaited by Node.js at startup, so environment values present then shape the options. The app is then served under `/portal`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "What happens when a page renders this remote image at runtime?\n\n```\nmodule.exports = { images: { remotePatterns: [{ protocol: \"https\", hostname: \"images.example.com\" }] } };\n<Image src=\"https://images.example.com/shoe.png\" alt=\"Shoe\" width={400} height={300} />\n```",
    "options": [
      "The HTTPS image is allowed by the matching pattern",
      "Next.js always blocks remote images",
      "The image is fetched from `public` instead",
      "Only HTTP URLs are optimised, so HTTPS is rejected"
    ],
    "correctIndex": 0,
    "explanation": "The pattern allows HTTPS images from that exact hostname, so the default loader optimises the request. A different host or protocol would be rejected.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Jest runs with `NODE_ENV=test`. Which value does this code read first?\n\n```\nasync function getApi() { return process.env.API_URL; }\n// .env.test.local: API_URL=https://test.example.com\n// .env.local: API_URL=https://dev.example.com\n```",
    "options": [
      "The dev value, because `.env.local` always wins",
      "The test value from `.env.test.local`, loaded for the test environment",
      "An empty string, because env files are build-only",
      "A value from `public`"
    ],
    "correctIndex": 1,
    "explanation": "Next.js loads environment-specific files for the current `NODE_ENV`, with `.env.test.local` taking precedence in test. That keeps test endpoints separate from development values.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "testing"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "With this setting, what happens to `next build` for the type error below?\n\n```\n// next.config.js\nmodule.exports = { typescript: { ignoreBuildErrors: true } };\n// app/page.tsx: const n: number = \"three\";\n```",
    "options": [
      "The build always fails loudly",
      "TypeScript is disabled at runtime",
      "The build passes despite the error, hiding the mismatch until it causes a runtime problem",
      "The string is converted to NaN automatically"
    ],
    "correctIndex": 2,
    "explanation": "`ignoreBuildErrors` suppresses type-check failures during the production build. The erroneous code can still be emitted, so the defect surfaces later instead of at build time.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Which URL renders this group-and-dynamic page?\napp/(shop)/items/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <p>Item {id}</p>;\n}\n```",
    "options": [
      "`/shop/items/42`",
      "`/items/[id]` literally",
      "Only `/`",
      "`/items/42`, showing “Item 42”"
    ],
    "correctIndex": 3,
    "explanation": "The `(shop)` group disappears from the path, leaving `/items/[id]`. Visiting `/items/42` therefore supplies `id=\"42\"` to the page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "What does the header display on a request from a logged-in user named “Mina”?\napp/layout.tsx\n\n```\nexport default async function Layout({ children }) {\n  const user = await getCurrentUser();\n  return <html><body><Header name={user.name} />{children}</body></html>;\n}\n```",
    "options": [
      "“Mina”, fetched on the server in the async layout and passed to the header",
      "An empty name, because layouts cannot fetch",
      "The name typed into a client input",
      "A value read from `localStorage` during SSR"
    ],
    "correctIndex": 0,
    "explanation": "The async root layout awaits the current user on the server and passes a plain string down. The header receives that value whether it is a server or client component.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Which author pages are generated by this file?\napp/authors/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"ada\" }, { name: \"grace\" }];\n}\nexport default function Page() { return <p>Author</p>; }\n```",
    "options": [
      "Only `/authors`",
      "`/authors/ada` and `/authors/grace`",
      "Every author ever created",
      "No author pages, because params come only from links"
    ],
    "correctIndex": 1,
    "explanation": "Each returned object becomes one concrete path for the dynamic segment. Build output therefore contains the ada and grace pages.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "What renders for `/docs` with this optional catch-all?\napp/docs/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"Docs home\"}</p>;\n}\n```",
    "options": [
      "A 404, because slug is empty",
      "The literal text `[[...slug]]`",
      "“Docs home”, because `slug` is undefined for the parent path",
      "“undefined” as the slug value"
    ],
    "correctIndex": 2,
    "explanation": "The optional catch-all matches the parent `/docs` route with no captured segments. The ternary therefore takes its fallback branch and renders “Docs home”.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Which shell wraps each page?\napp/(public)/layout.tsx renders a marketing header\napp/(app)/layout.tsx renders an app sidebar\napp/(public)/pricing/page.tsx\napp/(app)/settings/page.tsx",
    "options": [
      "Both pages get both shells",
      "Neither page gets a layout",
      "The sidebar wraps `/pricing`",
      "`/pricing` gets the marketing header and `/settings` gets the app sidebar"
    ],
    "correctIndex": 3,
    "explanation": "Each page inherits the layout from its own route group while the group name stays out of the URL. The two URL trees can therefore have different root shells.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "A user hard-loads `/feed/photo/5` in a new tab. What appears in the `@modal` slot?\n\n```\n// app/@modal/default.tsx returns null\n// app/@modal/(.)photo/[id]/page.tsx renders a dialog\n// app/feed/photo/[id]/page.tsx renders the full photo page\n```",
    "options": [
      "Nothing from the modal slot (`default.tsx` returns null); the full photo page renders",
      "The intercepting dialog, because hard loads also intercept",
      "Both the dialog and the full page twice",
      "A 404 for the whole layout because no slot page matches"
    ],
    "correctIndex": 0,
    "explanation": "On a hard load there is no client navigation to intercept, so the canonical page matches in `children` and the unmatched slot falls back to `default.tsx`. Returning null leaves that slot empty.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Which canonical URL does this intercepting folder target from inside `app/feed`?\napp/feed/(..)photo/[id]/page.tsx",
    "options": [
      "`/feed/photo/[id]` at the same level",
      "`/photo/[id]`, one level above `feed`",
      "Every photo URL in the app",
      "Only `public/photo/[id]`"
    ],
    "correctIndex": 1,
    "explanation": "`(..)` steps up exactly one segment from the folder containing it. Defined in `feed`, it intercepts the sibling-level `/photo/…` route instead of a nested feed item.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "In production, what prefetch behaviour does this link opt into?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/billing\" prefetch={false}>Billing</Link>;\n}\n```",
    "options": [
      "It always prefetches immediately on mount",
      "It can never be prefetched, even after interaction",
      "It skips viewport prefetching, although hovering can still trigger a prefetch in production",
      "It turns the link into a plain GET form"
    ],
    "correctIndex": 2,
    "explanation": "`prefetch={false}` disables automatic viewport prefetching. Hovering the link in production may still start a prefetch, so the flag is a restraint, not an absolute ban.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "What does `next build` report for this statically prerendered page component?\napp/search/page.tsx\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Search() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n// No Suspense boundary wraps Search\n```",
    "options": [
      "Nothing; search params are always static",
      "It redirects to `/search` automatically",
      "It converts the page to an API route",
      "A CSR bailout warning: `useSearchParams` needs a Suspense boundary during prerendering"
    ],
    "correctIndex": 3,
    "explanation": "Without a boundary, reading search params during static generation bails the page out of prerendering. Wrapping the reader in Suspense confines that bailout to the component that needs the query.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "static-generation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "A real `app/promo/page.tsx` exists. With this config, what happens to `GET /promo`?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/promo\", destination: \"/sale\", permanent: false }];\n  }\n};\n```",
    "options": [
      "A temporary redirect to `/sale` happens before the filesystem page is considered",
      "The promo page renders because filesystem routes win",
      "Both responses are combined",
      "Next.js deletes the page file"
    ],
    "correctIndex": 0,
    "explanation": "Config redirects are evaluated before filesystem routes. The temporary redirect therefore intercepts `/promo` even though a page exists there.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Where do the products in this client list come from?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const products = await db.products();\n  return <PriceList products={products} />;\n}\napp/price-list.tsx\n\"use client\"\nexport default function PriceList({ products }) {\n  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;\n}\n```",
    "options": [
      "From a client-side fetch in `useEffect`",
      "Fetched on the server and passed as serialisable props to the client list",
      "Read from page HTML scraping",
      "Stored in a cookie by the database driver"
    ],
    "correctIndex": 1,
    "explanation": "The Server Component page awaits the database and sends plain product data across the boundary. The client component only renders that data and hydrates its interactivity.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Which side renders `<Chart />` in this composition?\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Shell><Chart /></Shell>;\n}\napp/chart.tsx\nexport default async function Chart() {\n  const rows = await db.rows();\n  return <p>{rows.length}</p>;\n}\napp/shell.tsx\n\"use client\"\nexport default function Shell({ children }) { return <section>{children}</section>; }\n```",
    "options": [
      "Entirely in the browser, because Shell is a client component",
      "It disappears because children cannot cross boundaries",
      "On the server; Shell receives it already rendered as `children`",
      "Only after a `useEffect` fetch"
    ],
    "correctIndex": 2,
    "explanation": "React renders server children before passing them into the client wrapper, so the async chart stays on the server. The client shell gains interactivity around server-rendered content.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "How many times does the underlying user query run in this request?\n\n```\nimport { cache } from \"react\";\nconst getUser = cache(async () => db.user());\nexport default async function Page() {\n  const a = await getUser();\n  const b = await getUser();\n  return <p>{a.name}{b.name}</p>;\n}\n```",
    "options": [
      "Twice, once per call",
      "Once per hour",
      "Never, because cache memoises forever",
      "Once for this render, because React `cache()` deduplicates identical calls per request"
    ],
    "correctIndex": 3,
    "explanation": "React `cache()` memoises the wrapped function for the current server request, so the second identical call reuses the first result. A new request starts a fresh memoisation scope.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Why is this page rendered per request in production?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const ua = (await headers()).get(\"user-agent\");\n  const res = await fetch(\"https://api.example.com/feed\", { cache: \"no-store\" });\n  return <p>{ua}</p>;\n}\n```",
    "options": [
      "Both the dynamic `headers()` read and `no-store` fetch opt it out of static caching",
      "Layouts always force dynamic rendering",
      "Fetch in a page is always an error",
      "Static routes cannot read user-agent"
    ],
    "correctIndex": 0,
    "explanation": "Request headers differ per visitor and the uncached fetch must run fresh, so the route cannot be prerendered once for everyone. Next.js renders it dynamically.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "After an admin edits product 42, this action runs. Which pages refresh next?\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updateProduct() {\n  await db.update(42);\n  revalidatePath(\"/products/[id]\", \"page\");\n}\n```",
    "options": [
      "Only the admin’s browser tab",
      "Cached pages matching the `/products/[id]` pattern are invalidated for regeneration",
      "The whole deployment is rebuilt",
      "Only static images are refreshed"
    ],
    "correctIndex": 1,
    "explanation": "Revalidating a dynamic pattern with type `page` targets every generated page for that route. The next visit to an affected product regenerates it with the new data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "What does `next build` do with this route?\napp/status/page.tsx\n\n```\nexport const dynamic = \"force-static\";\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/status\", { cache: \"force-cache\" });\n  return <p>ok</p>;\n}\n```",
    "options": [
      "Renders it on every request forever",
      "Fails because fetch is banned in static pages",
      "Prerenders it at build time and serves the static result",
      "Moves it to the Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "`force-static` opts the route into static prerendering, and the forced-cache fetch is resolved at build time. Requests then serve the stored output.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "A curator publishes a correction and calls the webhook below. When does `/news` show it?\napp/api/revalidate/route.ts\n\n```\nexport async function POST() {\n  revalidateTag(\"news\");\n  return Response.json({ ok: true });\n}\n// /news fetches with next: { tags: [\"news\"] }\n```",
    "options": [
      "Immediately for visitors already loaded, without request",
      "Only after a full redeploy",
      "Never; tags require a layout change",
      "On the next request after the tag purge, when `/news` regenerates"
    ],
    "correctIndex": 3,
    "explanation": "Purging the `news` tag invalidates the cached fetch, so the next `/news` request refetches and regenerates the page. Already-open browser tabs keep what they loaded.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "What arrives in the first streamed chunk for this page?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Account</h1><Suspense fallback={<p>Loading profile…</p>}><Profile /></Suspense><Suspense fallback={<p>Loading orders…</p>}><Orders /></Suspense></main>;\n}\n```",
    "options": [
      "The heading plus both fallbacks, with each section streaming in as it resolves",
      "Nothing until Profile and Orders both finish",
      "Only Orders, because it is last",
      "A client-side error because Suspense needs a boundary per page only"
    ],
    "correctIndex": 0,
    "explanation": "Each Suspense boundary streams independently, so the shell and fallbacks flush first. Faster sections replace their fallbacks without waiting for slower siblings.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Where does this page render?\napp/api/geo/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET(request) {\n  return Response.json({ url: request.nextUrl.pathname });\n}\n```",
    "options": [
      "In the browser as a Client Component",
      "On the Edge Runtime using Web-standard request APIs",
      "Only at build time, never per request",
      "Inside `public` as a static file"
    ],
    "correctIndex": 1,
    "explanation": "The `runtime = \"edge\"` segment config places this handler in the Edge Runtime. It handles the request near the user with `Request`/`Response` APIs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "With no dynamic APIs in this handler, how is its `GET` response treated?\napp/api/version/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ version: 3 });\n}\n```",
    "options": [
      "As a client navigation only",
      "As a rejected method because GET needs a page",
      "It can be prerendered and cached like a static `GET` response",
      "As a Server Action result"
    ],
    "correctIndex": 2,
    "explanation": "A `GET` handler with no request-dependent calls can be statically generated and cached. Adding cookies, headers, or `no-store` data would make it dynamic.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "What does a `PUT /api/ping` request receive?\npages/api/ping.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"GET\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
    "options": [
      "HTTP 200 with `{ \"ok\": true }`",
      "A rendered React page",
      "A redirect to `/`",
      "HTTP 405 with `{ \"error\": \"Method not allowed\" }`"
    ],
    "correctIndex": 3,
    "explanation": "The single Pages API handler branches on `req.method`, so non-GET requests take the 405 path in this code. App Router handlers would instead rely on method exports and framework 405 handling.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "A user submits an empty title. What does the form display?\n\n```\n\"use client\"\nimport { useActionState } from \"react\";\nimport { createPost } from \"./actions\";\nexport function Form() {\n  const [state, action] = useActionState(createPost, { message: \"\" });\n  return <form action={action}><p>{state.message}</p><input name=\"title\" /></form>;\n}\n// createPost returns { message: \"Title is required\" } for empty input\n```",
    "options": [
      "“Title is required” from the action state returned to the client",
      "A hard reload with the input as the URL",
      "The raw FormData object rendered as text",
      "Nothing, because actions cannot return errors"
    ],
    "correctIndex": 0,
    "explanation": "`useActionState` stores the serialisable value returned by the Server Function and re-renders with it. The empty-title branch therefore surfaces its message beside the field.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Which requests run through this Proxy?\n\n```\nexport const config = {\n  matcher: [\"/account/:path*\", \"/checkout/:path*\"]\n};\nexport function proxy() { return; }\n```",
    "options": [
      "Only `/`",
      "Requests under `/account/...` and `/checkout/...`, but not `/about`",
      "Every request including static files",
      "No requests, because arrays are invalid"
    ],
    "correctIndex": 1,
    "explanation": "Each matcher pattern limits Proxy execution to paths it describes. `/account` and `/checkout` subtrees match here, while unrelated routes skip the Proxy entirely.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "What does `deletePost` receive when the Delete button is clicked?\n\n```\nasync function deletePost(id, formData) {\n  \"use server\";\n  await db.remove(id);\n}\nexport default function Row({ id }) {\n  const action = deletePost.bind(null, id);\n  return <form action={action}><button>Delete</button></form>;\n}\n```",
    "options": [
      "Only the clicked button element",
      "The whole page props object",
      "The bound `id` first, followed by the submitted `FormData`",
      "A `Request` object as the first argument"
    ],
    "correctIndex": 2,
    "explanation": "`bind` prepends the row id to the action arguments, and the form submission supplies FormData after it. The server function therefore receives `(id, formData)` in that order.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "What happens to the `draft` cookie after this action runs?\n\n```\n\"use server\"\nimport { cookies } from \"next/headers\";\nexport async function discardDraft() {\n  (await cookies()).delete(\"draft\");\n}\n```",
    "options": [
      "It is hidden only in this tab",
      "It moves into `localStorage`",
      "It is renamed to `session`",
      "The response expires it, so the browser stops sending it thereafter"
    ],
    "correctIndex": 3,
    "explanation": "Deleting through the server cookies API sends an expired cookie in the response. The browser removes that entry instead of sending it on later requests.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "What host does this handler report behind a proxy forwarding `x-forwarded-host: shop.example.com`?\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ host: h.get(\"x-forwarded-host\") });\n}\n```",
    "options": [
      "`shop.example.com` from the forwarded request header",
      "`localhost:3000` always",
      "`null`, because host headers are stripped",
      "The value of the `host` CSS property"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` exposes the forwarded request headers as received. Reading `x-forwarded-host` therefore reports the public host a trusted proxy supplied.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "What Open Graph title does `/gear` emit with this layout metadata?\n\n```\nexport const metadata = {\n  title: { default: \"Trail Shop\", template: \"%s · Trail Shop\" },\n  openGraph: { title: \"Gear guide\" }\n};\n// app/gear/page.tsx exports no metadata of its own\n```",
    "options": [
      "The raw `%s` template text",
      "`Gear guide` inherited from the layout openGraph title",
      "An empty title because the page defines none",
      "`Trail Shop` as an HTML page"
    ],
    "correctIndex": 1,
    "explanation": "Metadata inherits down the tree segment by segment, so the layout `openGraph.title` applies until a child overrides it. This page defines no metadata, so the inherited value is emitted.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Which image load is permitted by this config?\n\n```\nmodule.exports = {\n  images: { remotePatterns: [{ protocol: \"https\", hostname: \"cdn.shop.com\", pathname: \"/products/**\" }] }\n};\n// Candidates: https://cdn.shop.com/products/shoe.png and https://evil.example.com/products/shoe.png\n```",
    "options": [
      "Either host, because pathname is enough",
      "Only `evil.example.com`, because it sorts first",
      "The `cdn.shop.com/products/...` image; the other host does not match the pattern",
      "Neither, because remote patterns require `fill`"
    ],
    "correctIndex": 2,
    "explanation": "All pattern fields must match together: protocol, hostname, and pathname. The shop CDN product path matches, while the unrelated host is rejected by the image optimiser.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Polish text uses characters outside the basic Latin subset. What happens with this font?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <main className={inter.className}>{children}</main>;\n}\n```",
    "options": [
      "Next.js downloads Inter from Google at runtime per request",
      "The middle of words is blanked by the build",
      "It automatically adds every glyph offline",
      "Only Latin-subset glyphs are bundled; characters needing another subset need that subset added"
    ],
    "correctIndex": 3,
    "explanation": "`subsets: [\"latin\"]` limits the self-hosted font files to that character set. Text needing Latin Extended glyphs requires adding the relevant subset to the font options.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Where in the document does this script end up when the root layout renders it?\n\n```\n// app/layout.tsx\nimport Script from \"next/script\";\nexport default function Layout({ children }) {\n  return <html><head><Script id=\"theme-init\" strategy=\"beforeInteractive\" src=\"/theme.js\" /></head><body>{children}</body></html>;\n}\n```",
    "options": [
      "Injected into the initial HTML before interactive hydration, from the root layout",
      "Appended at the end of `<body>` after window load only",
      "Executed by the Edge Runtime",
      "Stored in the CSS bundle"
    ],
    "correctIndex": 0,
    "explanation": "`beforeInteractive` scripts in the root layout are included in the initial HTML so they run before Next.js hydration code. That placement suits tiny theme initialisation that must precede paint.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "The class `.missing` was never defined in the module. What does this render with?\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.missing}>Card</section>;\n}\n```",
    "options": [
      "A global `missing` class from the browser",
      "`undefined` className, so the section gets no scoped style from that lookup",
      "The literal string `styles.missing` in the DOM",
      "A build error only in development"
    ],
    "correctIndex": 1,
    "explanation": "CSS Modules export a mapping of defined class names to generated ones. Accessing an undefined key yields `undefined`, leaving the element without that scoped class.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "The root layout throws during render. Which fallback can still be shown?\n\n```\n// app/global-error.tsx\n\"use client\"\nexport default function GlobalError() {\n  return <html><body><p>Something broke</p></body></html>;\n}\n```",
    "options": [
      "The segment `error.tsx`, because it wraps the root layout",
      "Nothing; a crashed shell is always blank",
      "The custom `not-found.tsx` with status 500",
      "The `global-error.tsx` document, because it supplies its own html and body outside the root layout"
    ],
    "correctIndex": 3,
    "explanation": "Segment boundaries sit inside the root layout, so they cannot recover if that layout itself fails. The global boundary replaces the whole document and must render the shell.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Clicked from `/home`, this link is followed while `/orders` is slow. What shows immediately along the way?\n\n```\n// app/orders/loading.tsx renders <p>Loading orders…</p>\nimport Link from \"next/link\";\n<Link href=\"/orders\">Orders</Link>\n```",
    "options": [
      "The home page frozen until orders finish",
      "A browser-native blank tab",
      "A 404 while data loads",
      "The orders `loading.tsx` fallback in the segment, keeping shared layout mounted"
    ],
    "correctIndex": 3,
    "explanation": "Navigation commits to the new segment and streams its loading UI while page data resolves. The surrounding layout remains available instead of freezing the previous screen.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "What renders for `/teams/missing`?\n\n```\n// app/teams/[slug]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/teams/[slug]/not-found.tsx renders <p>Team not found</p>\n// app/not-found.tsx renders <p>App not found</p>\n```",
    "options": [
      "“Team not found” from the nearest segment not-found file",
      "“App not found”, because root files always win",
      "A redirect to `/teams`",
      "An empty 200 heading"
    ],
    "correctIndex": 0,
    "explanation": "`notFound()` renders the closest `not-found.tsx` in the segment hierarchy. The team segment file is nearer than the app-level fallback, so it wins.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "What does this component test verify?\n\n```\nimport { render, screen, fireEvent } from \"@testing-library/react\";\ntest(\"counter increments\", () => {\n  render(<Counter />);\n  fireEvent.click(screen.getByRole(\"button\"));\n  expect(screen.getByText(\"1\")).toBeInTheDocument();\n});\n```",
    "options": [
      "That a production server is required for the counter",
      "That clicking the button updates the rendered count to 1 in a simulated DOM",
      "That the Next.js router prefetches the page",
      "That fonts are downloaded from Google"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library renders the component into jsdom, fires a real click event, and asserts the resulting DOM. No production server or browser navigation is involved.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "A team deploys this build to a purely static host. Which expectation should they set?\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build writes the out/ folder\n```",
    "options": [
      "Server Actions and Route Handlers keep running on the host",
      "The host runs `next start` automatically",
      "They must remove server-only features such as API Route Handlers from the exported output",
      "Images optimise through the default loader without a server"
    ],
    "correctIndex": 2,
    "explanation": "A static export contains HTML and assets with no Next.js server to execute handlers or actions. Server-only features therefore cannot be part of that deployment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Running the build with `ANALYZE=true` against this config produces what?\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({ enabled: process.env.ANALYZE === \"true\" });\nmodule.exports = withBundleAnalyzer({});\n```",
    "options": [
      "A lighthouse performance score",
      "A database migration plan",
      "A static export in `out/`",
      "Client/server bundle visualisations for inspecting what ships"
    ],
    "correctIndex": 3,
    "explanation": "Enabling the bundle analyser plugin emits interactive reports of bundle composition during build. Those reports help find heavy client dependencies to move or remove.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Both routers define `/about`. Which one serves the request?\n\n```\n// app/about/page.tsx renders “App about”\n// pages/about.tsx renders “Pages about”\n```",
    "options": [
      "The App Router page, because `app` routes take precedence where they overlap",
      "The Pages Router page, because `pages` is older",
      "A random router per request",
      "Neither; overlapping routes are deleted"
    ],
    "correctIndex": 0,
    "explanation": "A project may contain both routers during migration, and route resolution checks the App Router first. The `app/about/page.tsx` therefore wins for `/about`.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "How is `logo.png` referenced if it sits in `public`?\n\n```\n<File tree: public/logo.png>\n// Candidate code:\n<img src=\"/logo.png\" alt=\"Logo\" />\n```",
    "options": [
      "It must be imported to receive a hashed URL",
      "It is served at `/logo.png`, referenced by that root path rather than an import",
      "It is served at `/public/logo.png` only",
      "It is inlined into CSS automatically"
    ],
    "correctIndex": 1,
    "explanation": "Files in `public` are copied as-is and served from the site root. Referencing `/logo.png` works directly; imports are for assets processed through the bundler.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Soft-navigating from `/feed` to `/photo/7` with this file shows what?\napp/@modal/(..)photo/[id]/page.tsx renders <dialog>Photo 7</dialog>\napp/@modal/default.tsx returns null",
    "options": [
      "A 404, because the canonical page is outside feed",
      "The full photo page with no dialog, on every navigation",
      "The dialog in the modal slot over the feed",
      "The feed page duplicated twice"
    ],
    "correctIndex": 2,
    "explanation": "The `(..)` segment intercepts the sibling-level photo route during soft navigation from the feed context. Rendering it into the modal slot overlays the dialog while the feed remains behind it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "app-router",
      "intercepting-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "A Pages Router page needs an analytics script injected into the server `<head>`. Which file may do this?\npages/_document.tsx extends the server document\npages/_app.tsx wraps page components in React",
    "options": [
      "`pages/_app.tsx`, because it wraps every page",
      "Any client component through `useEffect` before paint",
      "A CSS module import",
      "`pages/_document.tsx`, which controls the initial server document including `<head>`"
    ],
    "correctIndex": 3,
    "explanation": "Only `_document` customises the server-rendered document shell in the Pages Router. `_app` composes React trees inside that shell and cannot alter its head structure.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "scripts"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "A request for `/old-shoes` arrives with this config. What status and destination result?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old-shoes\", destination: \"/shoes\", permanent: true }];\n  }\n};\n```",
    "options": [
      "308 redirect to `/shoes`",
      "200 serving `/old-shoes` internally",
      "307 redirect to `/`",
      "404 from `not-found.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` makes the redirect use the cacheable 308 status while pointing the browser at `/shoes`. The source page itself is never rendered for that request.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Why choose a React framework such as Next.js instead of plain React in a single-page app?",
    "options": [
      "Because it bundles routing, rendering, data fetching and deployment conventions into one toolchain",
      "Because plain React cannot render components",
      "Because it replaces JavaScript with another language",
      "Because it removes the need for a build step entirely"
    ],
    "correctIndex": 0,
    "explanation": "Next.js adds the surrounding machinery React alone does not provide, so routing and rendering choices are handled by convention rather than assembled by hand.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "What does hybrid rendering mean for a Next.js application?",
    "options": [
      "Every page must use the same rendering method",
      "Rendering is chosen per route, mixing static, dynamic, server and client rendering",
      "The server and browser must render identical trees",
      "Only the home page is rendered on the server"
    ],
    "correctIndex": 1,
    "explanation": "Different routes have different data freshness and interactivity needs, so Next.js lets each route pick the rendering strategy that fits instead of forcing one model globally.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "static-generation"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "How does filesystem routing reduce configuration compared with a hand-written router?",
    "options": [
      "Routes are stored in a database table",
      "Routes are generated from comments in components",
      "Routes are declared by adding files in conventional folders",
      "Routes must be registered in next.config.js"
    ],
    "correctIndex": 2,
    "explanation": "Placing page files in the expected directories creates the routes automatically, because the framework scans the folder structure instead of reading a central route list.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "routing"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Is create-next-app itself a runtime dependency of a generated application?",
    "options": [
      "Yes, every page imports it",
      "Yes, the production server runs it",
      "No, generated apps need no dependencies at all",
      "No, it only scaffolds project files; the app depends on next and react at runtime"
    ],
    "correctIndex": 3,
    "explanation": "The scaffolder writes the template and installs dependencies, but the running server uses next and React, not the scaffolding tool.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "What is the primary purpose of the Next.js upgrade guide and codemods during a major version bump?",
    "options": [
      "To rename or remove deprecated APIs in existing code and config",
      "To redesign the application UI automatically",
      "To replace the package manager",
      "To migrate hosting providers"
    ],
    "correctIndex": 0,
    "explanation": "Major releases remove old APIs, so codemods transform call sites mechanically and the guide explains manual changes the tool cannot make.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Why should the next, react and react-dom package versions be upgraded together?",
    "options": [
      "Because one package contains all three",
      "Because Next.js validates and depends on a compatible React release",
      "Because they are released on a single version number",
      "Because separate versions are rejected by npm"
    ],
    "correctIndex": 1,
    "explanation": "Next.js renders React Server Components itself, so it is tested against specific React builds and mismatched versions can break rendering protocols.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "What distinguishes build-time work from runtime work in a Next.js deployment?",
    "options": [
      "Build-time work only runs in the browser",
      "Runtime work must happen before deployment",
      "Build-time work compiles pages; runtime work serves requests and can fetch per-request data",
      "There is no distinction; every request rebuilds"
    ],
    "correctIndex": 2,
    "explanation": "Separating the phases lets static output be produced once at build time while dynamic routes are evaluated when requests arrive.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "What is the .next folder produced by next build used for?",
    "options": [
      "It is the source code repository",
      "It stores uploaded user files",
      "It replaces package.json",
      "It holds build output the production server reads at runtime"
    ],
    "correctIndex": 3,
    "explanation": "The production server serves routes from compiled output in .next, which is why next start requires a prior successful build.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "When scaffolding a new app today, which router does create-next-app select unless flags say otherwise?",
    "options": [
      "App Router in an app directory",
      "Pages Router in a pages directory",
      "No router until one is installed",
      "A hash-based router in the browser"
    ],
    "correctIndex": 0,
    "explanation": "The App Router is the default for new projects because it supports Server Components, streaming and nested layouts.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Can the same Next.js application mix JavaScript and TypeScript files?",
    "options": [
      "No, one project must choose a single language",
      "Yes, TypeScript support is incremental and typed files can sit alongside plain JavaScript",
      "Only in test files",
      "Only under pages/api"
    ],
    "correctIndex": 1,
    "explanation": "Next.js does not force an all-or-nothing migration, so a team can type new modules while legacy JavaScript files keep working.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "When a project uses a src directory, where may the App Router root folder live?",
    "options": [
      "Only inside src so routes become /src/...",
      "As src/app next to components and lib folders",
      "Only at the repository root, never in src",
      "Inside public so it is served statically"
    ],
    "correctIndex": 1,
    "explanation": "Next.js detects an app directory at the root or inside src, and the folder name app is a convention marker rather than a URL segment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Why can non-route files such as helpers and components live inside app folders without becoming pages?",
    "options": [
      "Next.js ignores every file that is not page or layout",
      "Only route.ts files create routes",
      "A folder becomes a public route only when it contains page.js or route.js",
      "Files inside app are always private"
    ],
    "correctIndex": 2,
    "explanation": "Route creation is driven by special files, so co-located components and utilities are reachable by import but not by URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "What does prefixing an app folder with an underscore, such as _components, accomplish?",
    "options": [
      "It sorts the folder first alphabetically",
      "It makes every file inside public",
      "It enables the Edge Runtime for that folder",
      "It marks the folder private so it is excluded from routing"
    ],
    "correctIndex": 3,
    "explanation": "Underscore-prefixed folders are an opt-out mechanism for co-locating code that must never be treated as a route segment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "What does a folder named with an at-sign, such as @sidebar, represent in the project tree?",
    "options": [
      "A parallel route slot, not a URL segment",
      "A private folder",
      "A route group",
      "A public asset folder"
    ],
    "correctIndex": 0,
    "explanation": "The @ prefix creates a named slot filled by the parent layout, so the folder organizes parallel UI without adding path text.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "parallel-routes"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Which set contains only App Router special files rather than ordinary component names?",
    "options": [
      "Header, Sidebar, Footer, Card",
      "page, layout, loading, error, not-found",
      "index, main, home, root",
      "styles, utils, hooks, types"
    ],
    "correctIndex": 1,
    "explanation": "These reserved filenames trigger framework behavior for a segment, while ordinary names are just modules the developer imports.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Which file convention supplies a web app manifest for an App Router segment?",
    "options": [
      "app.json at the project root",
      "public/config.json referenced manually",
      "manifest.json or manifest.ts in the segment",
      "meta.json inside the layout folder"
    ],
    "correctIndex": 2,
    "explanation": "A manifest file convention emits the manifest and links it, so installable-app metadata follows the same folder-based model as other conventions.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "How does importing an image from src/assets differ from referencing a file in public?",
    "options": [
      "Public imports are type-checked, asset imports are not",
      "Public files can only be used in Client Components",
      "Imported assets require a remotePatterns entry",
      "Imported assets can be optimized and hashed by the bundler, while public files are served as-is"
    ],
    "correctIndex": 3,
    "explanation": "Module imports pass through the build pipeline for sizing and hashing, whereas public files bypass processing and keep stable URLs.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Where must a proxy file sit relative to the app directory for Next.js to discover it?",
    "options": [
      "At the project root, or at the root of src when using a src directory",
      "Inside app at the root segment",
      "Inside public next to static files",
      "Nested inside any route segment"
    ],
    "correctIndex": 0,
    "explanation": "Proxy runs before routing, so it lives beside the app root rather than inside a routable segment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "middleware"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Which entries normally belong in .gitignore for a generated Next.js project?",
    "options": [
      "src/app and package.json",
      "node_modules, .next and .env.local",
      "public folder and next.config.js",
      "Only the README file"
    ],
    "correctIndex": 1,
    "explanation": "Dependencies, build output and local secrets are regenerated or machine-specific, so committing them causes churn and leaks credentials.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "environment-variables"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "What is the role of next-env.d.ts in the project tree?",
    "options": [
      "It is a hand-written entry point that must export a component",
      "It routes requests to the app directory",
      "It is generated to reference Next.js and React types for TypeScript",
      "It stores environment variable values"
    ],
    "correctIndex": 2,
    "explanation": "The generated declaration file gives the editor and compiler the framework types without requiring manual edits.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "typescript"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "How does the App Router represent nesting between a dashboard folder and a billing folder inside it?",
    "options": [
      "As sibling routes with no shared UI",
      "As a single flat route list in a config file",
      "As nested segments where parent layouts wrap child pages",
      "As redirects from parent to child"
    ],
    "correctIndex": 2,
    "explanation": "Folder nesting mirrors route nesting, so each parent segment can contribute layouts and loading or error boundaries around its children.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Why can an App Router application use different root layouts for different top-level sections?",
    "options": [
      "Root layouts are generated randomly per request",
      "Only the first root layout in alphabetical order loads",
      "Root layouts must be duplicated in pages",
      "Route groups let each group supply its own root layout without sharing one shell"
    ],
    "correctIndex": 3,
    "explanation": "Multiple root layouts are valid when separated by route groups, letting marketing pages and app pages have distinct document shells.",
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
    "question": "What does partial rendering do during an App Router soft navigation?",
    "options": [
      "Sends only the changed segment payloads and reuses shared layouts",
      "Re-downloads every asset on the new page",
      "Forces a full browser reload for each click",
      "Renders the new page entirely on the client"
    ],
    "correctIndex": 0,
    "explanation": "Because layouts persist, the server can stream just the differing segments, keeping shared chrome mounted and state intact.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "navigating"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Which capabilities are exclusive to the App Router rather than the Pages Router?",
    "options": [
      "File-based URLs",
      "Parallel and intercepting routes",
      "Server-side rendering",
      "API endpoints under /api"
    ],
    "correctIndex": 1,
    "explanation": "Slots and interception depend on nested segment composition, which the flat Pages Router file mapping cannot express.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "In App Router composition, what is the default kind of a component that has no directive?",
    "options": [
      "Client Component",
      "Web Component",
      "Server Component",
      "Static HTML file"
    ],
    "correctIndex": 2,
    "explanation": "Server-by-default is the core inversion from Pages Router pages: interactivity must be opted into, and server code stays off the client bundle.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Which per-segment files let a folder define fallback UI without a central router config?",
    "options": [
      "_app.tsx and _document.tsx",
      "index.tsx in every folder",
      "main.tsx and router.tsx",
      "loading.tsx, error.tsx and not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "Each segment can declare its own loading, error and not-found UI, so fallbacks are scoped naturally by the folder hierarchy.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "loading-ui"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Where does data fetching normally live for a leaf page in the App Router?",
    "options": [
      "Co-located in the Server Component that renders the result",
      "In a separate API layer every page must call",
      "In the browser URL query by default",
      "In a global store initialized in _app"
    ],
    "correctIndex": 0,
    "explanation": "Co-location lets the component that needs the data await it directly, avoiding extra client round trips and prop drilling through an API.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "data-fetching"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "How is document metadata managed in the App Router instead of editing a shared head component?",
    "options": [
      "Only through pages/_document.tsx",
      "Through metadata exports and generateMetadata per segment",
      "Through a single index.html template",
      "Through CSS comments in the layout"
    ],
    "correctIndex": 1,
    "explanation": "Metadata is exported from the same segment files as the UI, so titles can be dynamic and scoped without a global document component.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "metadata"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "What file creates an HTTP endpoint inside an App Router segment?",
    "options": [
      "api.tsx exporting a component",
      "page.ts returning JSX",
      "route.ts exporting HTTP method functions",
      "handler.js in a handlers folder"
    ],
    "correctIndex": 2,
    "explanation": "A route file turns its segment into an endpoint, and its exported GET or POST functions handle requests directly.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-handlers"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Why does the App Router support coexisting Pages Router routes during migration?",
    "options": [
      "Because both routers must render every URL twice",
      "Because the App Router cannot define pages yet",
      "So old pages can override new ones by filename order",
      "So teams can move one segment at a time instead of rewriting the whole app"
    ],
    "correctIndex": 3,
    "explanation": "Incremental migration lowers risk: untouched pages keep working in Pages Router while rebuilt areas adopt App Router features.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "pages-router"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "How are nested URLs formed by the Pages Router file mapping?",
    "options": [
      "Only from a routes array passed to _app",
      "From component display names",
      "From links rendered on the home page",
      "From nested folders and files, where each segment adds path text"
    ],
    "correctIndex": 3,
    "explanation": "folder structure is the route table in the Pages Router, so pages/docs/intro.tsx naturally becomes /docs/intro.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Which reserved files exist in the Pages Router besides page components?",
    "options": [
      "_app, _document, 404 and 500 special files",
      "layout, template and loading files",
      "global-error and default files",
      "route.ts and proxy.ts files"
    ],
    "correctIndex": 0,
    "explanation": "The Pages Router uses underscore-prefixed special files and status pages, a different convention set from App Router segments.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "What is the default component model for a Pages Router page component?",
    "options": [
      "Server Component with hooks disabled",
      "Client Component rendered in the browser after server HTML",
      "Static HTML that cannot import React",
      "Web Component requiring registration"
    ],
    "correctIndex": 1,
    "explanation": "Pages are ordinary React components that hydrate on the client, because there is no Server Component boundary in this router.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "client-components"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "What does getStaticPaths provide for dynamic Pages Router routes?",
    "options": [
      "Runtime cache tags for API responses",
      "Middleware matchers for those paths",
      "The list of concrete paths to pre-render at build time",
      "A sitemap submitted to search engines"
    ],
    "correctIndex": 2,
    "explanation": "Enumerating params at build time tells the generator which dynamic pages to emit before any request arrives.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Which statement describes getStaticProps accurately?",
    "options": [
      "It runs for every request with access to headers",
      "It runs in the browser after hydration",
      "It can return JSX elements as props",
      "It runs on build machines and its return value must be serializable into page props"
    ],
    "correctIndex": 3,
    "explanation": "Because props are embedded in generated HTML and JSON, only serializable data survives the build boundary.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "What context does getServerSideProps receive that getStaticProps does not?",
    "options": [
      "The incoming request and response objects among its context fields",
      "Only the build output folder",
      "Client component state after mount",
      "Generated static params exclusively"
    ],
    "correctIndex": 0,
    "explanation": "Per-request data methods can inspect cookies and headers because they execute inside the server handling that exact request.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Why is getInitialProps considered legacy in the Pages Router guides?",
    "options": [
      "It only works in the App Router",
      "It runs on both server and client navigation and opts pages out of automatic static optimization",
      "It is a CSS preprocessor hook",
      "It requires a separate API server"
    ],
    "correctIndex": 1,
    "explanation": "A data method that can run client-side cannot be statically optimized in the same way, so modern guides prefer the split static and server methods.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "How can a Pages Router page fetch fresh data after hydration without a data method?",
    "options": [
      "By calling getStaticProps from an effect",
      "By defining a route handler in the same file",
      "By fetching in an effect with a client data library such as SWR",
      "By exporting generateMetadata"
    ],
    "correctIndex": 2,
    "explanation": "Client fetching trades server pre-rendering for freshness after mount, which suits dashboards whose data is per-user.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Which special status page lets a Pages Router project customise server-error output?",
    "options": [
      "pages/error.tsx",
      "pages/500.tsx",
      "app/global-error.tsx",
      "pages/_error.tsx for all errors as the documented page-level option"
    ],
    "correctIndex": 3,
    "explanation": "Pages Router projects handle production 500s through the _error convention, while 404.tsx covers unmatched routes specifically.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "error-handling"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Why do Pages Router pages commonly receive data as pageProps in _app?",
    "options": [
      "_app wraps every page and forwards the props supplied by data methods",
      "pageProps is a CSS class merged into the page",
      "The router injects URL segments as props automatically",
      "pageProps replaces the Component prop entirely"
    ],
    "correctIndex": 0,
    "explanation": "The App component signature exposes Component and pageProps so shared providers can pass server-fetched data through uniformly.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "When is next.config.js normally evaluated in a production deployment?",
    "options": [
      "At build and server startup, not continuously per request",
      "Once per incoming request, fresh each time",
      "Only inside Client Components",
      "Only when a page file changes in production"
    ],
    "correctIndex": 0,
    "explanation": "Configuration shapes the server and build, so it is loaded during those phases rather than re-read for individual requests.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Which forms may the main Next.js configuration take?",
    "options": [
      "A JSON file only",
      "A JavaScript or TypeScript module, including an async function returning the config",
      "A CSS custom property block",
      "Only settings hardcoded in package.json"
    ],
    "correctIndex": 1,
    "explanation": "Supporting functions and promises lets configuration depend on environment or phases, while plain objects remain the common case.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Why are options under the experimental key treated cautiously?",
    "options": [
      "They are ignored in production builds",
      "They require the Pages Router",
      "Their behaviour and shape may change between releases without stability guarantees",
      "They disable TypeScript checking globally"
    ],
    "correctIndex": 2,
    "explanation": "Experimental flags preview unfinished features, so production code depending on them risks breakage at upgrade time.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "If next.config.js reads process.env.BASE_PATH, when does that value get captured?",
    "options": [
      "On every browser visit",
      "When a user clicks a Link",
      "Never; config cannot read environment variables",
      "When the config module loads on the server at build or startup"
    ],
    "correctIndex": 3,
    "explanation": "Config code runs in Node.js at load time, so the environment present at that moment determines the resulting settings.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "What does the distDir option control?",
    "options": [
      "The folder that receives build output instead of .next",
      "Where static assets in public are copied",
      "The directory containing route files",
      "Where uploaded media is stored"
    ],
    "correctIndex": 0,
    "explanation": "Renaming the output directory affects tooling and deployment scripts that expect the conventional .next location.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "What does pageExtensions customise?",
    "options": [
      "Which image formats the optimizer emits",
      "Which file extensions are treated as route pages",
      "Which fonts next/font downloads",
      "Which locales the router supports"
    ],
    "correctIndex": 1,
    "explanation": "Extending the list lets files such as .mdx become pages, because the router only recognises configured extensions.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Why would a team set compress: false in next.config.js?",
    "options": [
      "To disable image optimization",
      "To force dynamic rendering",
      "To let an upstream proxy handle gzip instead of Next.js",
      "To turn off JavaScript minification"
    ],
    "correctIndex": 2,
    "explanation": "When a CDN or reverse proxy already compresses responses, double compression wastes CPU, so disabling the built-in step is deliberate.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "performance"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "What happens if next.config.js exports an invalid option shape at startup?",
    "options": [
      "Next.js silently ignores the whole file per request",
      "Only Client Components fail to hydrate",
      "The invalid option is treated as a route",
      "Startup or build validation reports the configuration error"
    ],
    "correctIndex": 3,
    "explanation": "Config is validated before serving, so malformed files fail fast instead of producing unpredictable runtime behaviour.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "How can configuration differ between development and production builds?",
    "options": [
      "By branching on the phase value provided to the config function",
      "By editing page components per environment",
      "By changing CSS variables only",
      "It cannot; one static config serves both"
    ],
    "correctIndex": 0,
    "explanation": "The config function receives the current phase, allowing settings such as rewrites to target a dev API separately from production.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "What is the default value of poweredByHeader and why change it?",
    "options": [
      "False by default; setting true enables compression",
      "True by default; setting false stops advertising the framework in responses",
      "True by default; disabling it speeds up hydration",
      "False by default; enabling it adds security headers"
    ],
    "correctIndex": 1,
    "explanation": "Suppressing the X-Powered-By header reduces fingerprinting without affecting routing or rendering.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "What does images.formats in next.config.js control?",
    "options": [
      "The file extensions treated as pages",
      "Which modern formats the image optimizer may emit, such as avif or webp",
      "Which fonts are preloaded",
      "The output folder for static exports"
    ],
    "correctIndex": 1,
    "explanation": "Restricting formats trades smaller payloads against encoding cost, so the optimizer negotiates only the listed types.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "What do deviceSizes and imageSizes customise for next/image?",
    "options": [
      "The maximum size of uploaded files",
      "The display size of the dev overlay",
      "The breakpoints used to generate responsive candidate widths",
      "The number of parallel workers"
    ],
    "correctIndex": 2,
    "explanation": "Candidate widths derive from these lists, so tuning them avoids generating sizes the layout never displays.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "What does eslint.ignoreDuringBuilds: true change?",
    "options": [
      "TypeScript checks are also disabled",
      "Pages are exempt from the linter only in dev",
      "ESLint rules are deleted from the project",
      "next build produces output without running ESLint, leaving linting to CI"
    ],
    "correctIndex": 3,
    "explanation": "Separating lint from build speeds deployment pipelines, at the cost of possibly shipping code the linter would have flagged.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "How does the env option in next.config.js differ from a .env file?",
    "options": [
      "It inlines values into bundles from the config object itself",
      "It stores secrets on the server only",
      "It is read by the browser from a JSON endpoint",
      "It replaces dotenv loading entirely"
    ],
    "correctIndex": 0,
    "explanation": "Values placed in env are substituted into code at build time, making them effectively public unless used only server-side.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "environment-variables"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "What does reactStrictMode:true surface during development?",
    "options": [
      "Extra production bundle size",
      "Undesirable side effects by double-invoking renders and effects in dev",
      "Disabled hydration everywhere",
      "Server Components becoming client components"
    ],
    "correctIndex": 1,
    "explanation": "Strict mode deliberately repeats work in development so impure components fail loudly before production.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "client-components"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "What does productionBrowserSourceMaps: true affect?",
    "options": [
      "Server stack traces only",
      "CSS sourcemaps in development",
      "Whether browser source maps ship in production, aiding debugging at a size cost",
      "Image metadata extraction"
    ],
    "correctIndex": 2,
    "explanation": "Shipping maps helps production debugging in the browser but increases download size for every visitor.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "How does assetPrefix differ from basePath?",
    "options": [
      "basePath only prefixes asset URLs",
      "They are exact synonyms",
      "assetPrefix rewrites page URLs",
      "assetPrefix loads build assets from a CDN prefix while routes stay unprefixed"
    ],
    "correctIndex": 3,
    "explanation": "Separating asset hosting from routing lets static files live on a CDN while the HTML routes keep their normal paths.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "What does skipTrailingSlashRedirect control?",
    "options": [
      "Whether a trailing-slash correction redirect happens when trailingSlash is enabled",
      "Whether images keep trailing slashes in URLs",
      "Whether the dev server adds slashes to API routes",
      "Whether static exports end folders with index.html"
    ],
    "correctIndex": 0,
    "explanation": "It prevents the automatic redirect step so rewrites or proxies can handle slash normalisation themselves.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "redirects-rewrites"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "What is onDemandEntries used to tune?",
    "options": [
      "Cache TTLs for ISR pages",
      "How long compiled pages stay in dev-server memory before disposal",
      "The number of prerendered workers",
      "Proxy matcher exclusions"
    ],
    "correctIndex": 1,
    "explanation": "In development, entries control memory retention for compiled pages, balancing recomputation speed against RAM use.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What does logging.fetches.fullUrl reveal in development?",
    "options": [
      "Client IP addresses for every request",
      "Image optimization URLs only",
      "Full request URLs in server fetch logs, aiding cache debugging",
      "Database query text"
    ],
    "correctIndex": 2,
    "explanation": "Verbose fetch logging exposes which URLs were requested during rendering, helping spot accidental uncached calls.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "data-fetching"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "In what order are same-named variables resolved across dotenv files during next dev?",
    "options": [
      ".env always wins over every specific file",
      "Files are merged alphabetically by filename",
      ".env.local wins over .env.development.local, then .env.development, then .env",
      "Only .env.local is ever loaded in development"
    ],
    "correctIndex": 2,
    "explanation": "More specific files for the current environment and machine take precedence, so local overrides do not require editing shared files.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "What does a Client Component receive for a server-only variable name in process.env?",
    "options": [
      "The real secret value",
      "An empty string with a warning",
      "The value from .env.example",
      "undefined, because only NEXT_PUBLIC_ names are inlined for the browser"
    ],
    "correctIndex": 3,
    "explanation": "Bundling decides exposure, so unprefixed names never reach client code and evaluate as undefined there.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "client-components"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Why does changing a NEXT_PUBLIC_ value require a rebuild to affect browsers?",
    "options": [
      "The value is substituted into the client bundle during compilation",
      "Browsers cache .env files",
      "The server caches env vars per route",
      "NEXT_PUBLIC_ variables are read from cookies"
    ],
    "correctIndex": 0,
    "explanation": "Inlining bakes the value into shipped JavaScript, so a new value exists only after recompiling the bundle.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "When are .env.production and .env.development loaded?",
    "options": [
      "Whenever any server runs",
      "Only when NODE_ENV matches that environment",
      "Only during tests",
      "On every client navigation"
    ],
    "correctIndex": 1,
    "explanation": "Environment-specific files let shared defaults differ between production and development without code branches.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "What role does a committed .env.example file play?",
    "options": [
      "It supplies real production secrets",
      "It overrides .env.local at runtime",
      "It documents required variable names with placeholder values for teammates",
      "It is served to browsers as configuration"
    ],
    "correctIndex": 2,
    "explanation": "Example files communicate the shape of configuration while real values stay in ignored local files.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Why validate environment variables at server startup?",
    "options": [
      "Because browsers require validation",
      "To encrypt the values automatically",
      "To copy them into public assets",
      "To fail fast with a clear error instead of obscure runtime failures later"
    ],
    "correctIndex": 3,
    "explanation": "Catching missing or malformed variables at boot turns deployment mistakes into immediate, diagnosable failures.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Can a server-only secret in a Route Handler be rotated without rebuilding the client bundle?",
    "options": [
      "Yes, because server code reads the process environment at runtime",
      "No, every env change needs a rebuild",
      "Only if the name starts with NEXT_PUBLIC_",
      "Only after editing next.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Server bundles evaluate process.env per process, so restarting with new values rotates secrets without recompiling browser code.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "route-handlers"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "What happens when the same variable is defined in both .env.local and .env during development?",
    "options": [
      "Both values are concatenated",
      "The .env.local value wins by priority",
      "The .env value wins because it loads last",
      "Next.js refuses to start over duplicates"
    ],
    "correctIndex": 1,
    "explanation": "Priority ordering resolves duplicates deterministically, with local files overriding shared defaults.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Why must NEXT_PUBLIC_ variables never hold API secrets?",
    "options": [
      "They are encrypted in transit",
      "They expire after one request",
      "They are inlined into publicly downloadable JavaScript",
      "They are only visible to logged-in users"
    ],
    "correctIndex": 2,
    "explanation": "Anything inlined for the browser is readable by every visitor, so secrets belong exclusively in server environment.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Does Next.js automatically load .env files inside the public folder as configuration?",
    "options": [
      "Yes, public files are configuration sources",
      "Only files named .env.public load",
      "Only in production builds",
      "No, dotenv loading looks at the project root conventions"
    ],
    "correctIndex": 3,
    "explanation": "Configuration files live at the root by convention; placing them in public would expose them as static downloads instead.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "project-structure"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "How does Next.js compile TypeScript during builds?",
    "options": [
      "By asking the browser to strip types",
      "Only through tsc emitting JavaScript files",
      "By ignoring type annotations entirely",
      "With SWC transpilation, while type checking runs as a separate validation step"
    ],
    "correctIndex": 3,
    "explanation": "Transpilation and type checking are split, which is why type errors can fail a build whose code would compile.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "What happens by default when `next build` encounters a genuine type error?",
    "options": [
      "The build fails until the error is fixed or explicitly ignored",
      "The build warns and always ships anyway",
      "Only that page is skipped silently",
      "TypeScript automatically rewrites the file"
    ],
    "correctIndex": 0,
    "explanation": "Failing the build prevents shipping code that violates the project types, unless the team deliberately opts out.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Why is the generated tsconfig.json allowed to change after initial setup?",
    "options": [
      "Editors rewrite it from format settings",
      "Next.js may adjust compiler options as routes and plugins require",
      "Git hooks regenerate it nightly",
      "npm install replaces it each time"
    ],
    "correctIndex": 1,
    "explanation": "The framework owns parts of the config needed for its plugins and route types, so manual edits should expect regeneration.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "What must stay in sync for an import alias such as \"@/lib/db\" to resolve?",
    "options": [
      "Only package.json dependencies",
      "A route in app/ for every alias",
      "The paths mapping in tsconfig.json that the compiler and bundler share",
      "The NEXT_PUBLIC_ prefix list"
    ],
    "correctIndex": 2,
    "explanation": "Aliases are a compiler convention, so the mapping in tsconfig tells both type checking and module resolution where @ points.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "What happens to next-env.d.ts if it is deleted from a TypeScript project?",
    "options": [
      "TypeScript support is permanently lost",
      "The dev server refuses to start forever",
      "All .tsx files become JavaScript",
      "It is regenerated on the next dev or build run"
    ],
    "correctIndex": 3,
    "explanation": "The file is generated boilerplate referencing framework types, so the tool recreates it rather than treating it as source.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "How are params typed for a current App Router dynamic page?",
    "options": [
      "As a Promise resolving to the segment values",
      "As a synchronous string record",
      "As the raw request URL",
      "They are untyped by design"
    ],
    "correctIndex": 0,
    "explanation": "Recent versions model params asynchronously, so pages await them and type the resolved shape explicitly.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "What benefit does typing a Route Handler request as NextRequest provide?",
    "options": [
      "Automatic authentication",
      "Access to nextUrl parsing helpers beyond the standard Request",
      "Conversion to a Client Component",
      "Static rendering of the handler"
    ],
    "correctIndex": 1,
    "explanation": "NextRequest extends the web Request with parsed URL and cookie helpers, and the type exposes them without casts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "route-handlers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Why type Server Action arguments at the boundary?",
    "options": [
      "Types alone authorise the caller",
      "They encrypt the payload",
      "They document expected serializable shapes and catch mismatches at compile time",
      "They replace runtime validation"
    ],
    "correctIndex": 2,
    "explanation": "Compile-time types catch developer mistakes early, but untrusted input still needs runtime checking on the server.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "server-actions"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Can a JavaScript file participate in type checking inside a TypeScript Next.js project?",
    "options": [
      "Never; JS files are invisible to tsc",
      "Only if renamed to .tsx",
      "Only in test folders",
      "Yes, with checkJs and JSDoc or allowJs settings"
    ],
    "correctIndex": 3,
    "explanation": "Incremental typing lets teams check legacy JavaScript gradually instead of converting the whole codebase at once.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "What does the strict compiler option in generated tsconfig.json enable?",
    "options": [
      "Strict null checks and related safety flags",
      "Strict mode double-rendering in React",
      "Forced dynamic rendering",
      "Mandatory Server Components"
    ],
    "correctIndex": 0,
    "explanation": "Strict settings surface null-safety and implicit-any problems early, which is why generated projects start strict.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "What defines the UI at a leaf URL in the App Router?",
    "options": [
      "The page.js file in that segment, wrapped by ancestor layouts",
      "The nearest layout file alone",
      "The first component alphabetically in the folder",
      "A route entry in next.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Pages are leaf UI while layouts compose around them, so URLs resolve to page files inside their folder ancestry.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Which folder decorations do not add text to the URL?",
    "options": [
      "Dynamic segments in brackets",
      "Route groups in parentheses and parallel slots prefixed with @",
      "Catch-all segments with ellipses",
      "Ordinary named folders"
    ],
    "correctIndex": 1,
    "explanation": "Groups and slots organize composition only, which is why they can restructure layouts without changing addresses.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups",
      "parallel-routes"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "How does a bracketed segment differ from a catch-all segment?",
    "options": [
      "Bracketed segments cannot appear in layouts",
      "Catch-all segments are only for API routes",
      "Bracketed matches exactly one path piece; catch-all matches the remaining pieces",
      "They behave identically in params"
    ],
    "correctIndex": 2,
    "explanation": "Single-segment dynamics capture one value, while catch-alls collect an array of all following segments.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes",
      "catch-all-routes"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "What is the routing effect of a folder whose only file is layout.tsx?",
    "options": [
      "It creates a public page at that path",
      "It redirects to the parent segment",
      "It becomes a static public asset",
      "It contributes wrapping UI to child routes but creates no leaf page itself"
    ],
    "correctIndex": 3,
    "explanation": "Layouts compose around pages, so a layout-only folder has no terminal UI to serve unless a descendant page exists.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "layouts"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Which convention opts a co-located folder out of the route table?",
    "options": [
      "Prefixing the folder with an underscore",
      "Naming it index",
      "Wrapping it in parentheses",
      "Adding a loading file"
    ],
    "correctIndex": 0,
    "explanation": "Private folders let components live beside routes without being matched, unlike groups which still route their children.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "When both a static folder and a dynamic sibling could match a URL, which wins?",
    "options": [
      "Whichever file was created first",
      "The static segment, because exact matches take precedence",
      "The dynamic sibling always, to capture values",
      "Next.js throws an ambiguity error at build"
    ],
    "correctIndex": 1,
    "explanation": "Specificity ordering prefers literal segments over parameters, so /blog/about beats /blog/[slug] for that exact path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "What does a route.ts file contribute to its segment route table entry?",
    "options": [
      "A page rendered inside layouts",
      "A static asset copied to public",
      "HTTP method handlers answering requests at that path",
      "Client-side navigation state"
    ],
    "correctIndex": 2,
    "explanation": "Route files terminate routing with responses instead of UI, which is why they pair with API-style endpoints.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "How do folders map to URL segments for deeply nested pages?",
    "options": [
      "Only the deepest folder name appears in the URL",
      "Folder order is reversed in the URL",
      "Nesting depth is capped at two",
      "Each ordinary folder adds one segment in hierarchy order"
    ],
    "correctIndex": 3,
    "explanation": "Path text mirrors folder ancestry, so app/a/b/c/page.tsx naturally serves /a/b/c.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Why must page.tsx and route.ts not coexist in one segment?",
    "options": [
      "The segment cannot be both a rendered page and a bare endpoint",
      "They use different languages",
      "One file is always ignored silently",
      "They would double the URL depth"
    ],
    "correctIndex": 0,
    "explanation": "A segment has one terminal contract, either HTML UI or raw responses, and ambiguity there would be unresolvable.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "What happens to a URL with no matching page or route file in its segment chain?",
    "options": [
      "The nearest layout renders alone as the page",
      "Routing falls through to not-found handling",
      "The home page is substituted automatically",
      "A redirect to the parent segment is issued"
    ],
    "correctIndex": 1,
    "explanation": "Without a terminal file there is nothing to render, so the framework invokes the not-found convention instead.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "not-found"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "What does the children prop of a layout represent?",
    "options": [
      "A list of route names for the router",
      "The page and nested segments rendered inside that layout",
      "Only direct child components written in the same file",
      "Query parameters for the segment"
    ],
    "correctIndex": 1,
    "explanation": "Children is the rendered subtree below the layout, which is what makes layouts composable wrappers instead of terminal pages.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "What constraint applies to the root layout of an App Router tree?",
    "options": [
      "It may omit html and body if a page provides them",
      "Every folder needs its own root layout",
      "It must define the html and body tags and is required once per root",
      "It must be a Client Component"
    ],
    "correctIndex": 2,
    "explanation": "Because the root layout replaces the old document template, it owns the document skeleton exactly once.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Which values can a layout in a dynamic segment receive as props in current versions?",
    "options": [
      "Only the final page component",
      "Request headers directly",
      "The router instance from Pages Router",
      "params for its segment and children"
    ],
    "correctIndex": 3,
    "explanation": "Layouts participate in the same segment model as pages, so dynamic layouts can scope shared UI per parameter value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "dynamic-routes",
      "typescript"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "How do templates differ from layouts on navigation between sibling segments?",
    "options": [
      "Layouts remount on segment change; templates get a fresh instance per navigation",
      "Templates stay mounted while layouts remount with a new key",
      "They are identical files with different names",
      "Templates cannot contain Server Components"
    ],
    "correctIndex": 0,
    "explanation": "Remounting templates reset client state and effects for each child, which suits pages needing fresh UI per segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Where do loading and error files sit relative to a segment layout in the hierarchy?",
    "options": [
      "Outside and above the layout",
      "Inside the layout, wrapping the page portion it contains",
      "Only at the application root",
      "Inside page.tsx files"
    ],
    "correctIndex": 1,
    "explanation": "Segment boundaries nest inside their layout, so fallbacks replace the inner content while shared chrome remains.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Why fetch shared data in a layout instead of each child page?",
    "options": [
      "Layouts forbid child data fetching",
      "Children cannot be async",
      "One fetch in the common ancestor avoids duplicating the same query across siblings",
      "Layout data is automatically public"
    ],
    "correctIndex": 2,
    "explanation": "Ancestor fetching centralises common needs such as the current user, while leaf pages fetch only what is unique to them.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "How can a Client Component layout render Server Component children?",
    "options": [
      "Server children become client code when wrapped",
      "Layouts must be server components to accept children",
      "Children must be serialised to JSON",
      "Pass them as children from a Server Component parent without importing them into the client file"
    ],
    "correctIndex": 3,
    "explanation": "Composition passes already-rendered server content through the client boundary as a prop, preserving the server/client split.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "What happens to nested layout UI during soft navigation between its children?",
    "options": [
      "Shared layouts stay mounted and only the differing segment re-renders",
      "The whole layout subtree is replaced every time",
      "Layouts are fetched again from the server as HTML",
      "Navigation is blocked until layouts unmount"
    ],
    "correctIndex": 0,
    "explanation": "Partial rendering reuses ancestor layouts, which preserves their state and avoids re-sending shared chrome.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Can one route tree have more than one root layout?",
    "options": [
      "Never, the build rejects it outright",
      "Yes, when route groups partition the tree into separate roots",
      "Only with the Pages Router enabled",
      "Only if one root layout is in src"
    ],
    "correctIndex": 1,
    "explanation": "Separate groups can each define a document shell, enabling different chrome for public and authenticated sections.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "route-groups"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "What defaults apply to a layout file with no directive?",
    "options": [
      "It becomes a Client Component",
      "It renders only on the edge",
      "It is a Server Component and may be async",
      "It cannot receive children"
    ],
    "correctIndex": 2,
    "explanation": "Server-by-default layouts can fetch directly, and interactivity is added by extracting small client pieces.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "What does a folder named [productId] declare in an App Router segment?",
    "options": [
      "A private folder for product code",
      "A route group for product pages",
      "A dynamic segment capturing one value named productId",
      "A static folder served from public"
    ],
    "correctIndex": 2,
    "explanation": "Brackets turn the folder into a parameterised segment, so any single path piece matches and is exposed to the page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "How do nested dynamic segments appear in the params object?",
    "options": [
      "As one joined string",
      "Only the leaf value is exposed",
      "As an array in folder order",
      "As separate properties keyed by each folder name"
    ],
    "correctIndex": 3,
    "explanation": "Each bracketed folder contributes a named field, so nested routes receive every captured value distinctly.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "What must generateStaticParams return for a segment named [slug]?",
    "options": [
      "An array of objects containing a slug value for each path",
      "An array of full URLs",
      "A single slug string",
      "The params of the first request"
    ],
    "correctIndex": 0,
    "explanation": "The generator enumerates parameter combinations, and partial objects are completed by parent segment values.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "What does dynamicParams: false change for a generated dynamic route?",
    "options": [
      "All dynamic values become static assets",
      "Only enumerated paths exist; others return 404 instead of generating on demand",
      "The segment stops accepting params",
      "Generation happens in the browser"
    ],
    "correctIndex": 1,
    "explanation": "Closing on-demand generation makes the build-time enumeration exhaustive, which suits finite catalogues.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "With the default dynamicParams behaviour, what happens to a never-generated value on first request?",
    "options": [
      "It 404s until redeploy",
      "It redirects to the nearest static sibling",
      "It generates on demand and is then cached",
      "It renders the home page"
    ],
    "correctIndex": 2,
    "explanation": "Default behaviour allows lazy generation, so new values materialize at request time and are cached afterward.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Which files in a dynamic segment can read the captured params?",
    "options": [
      "Only the root layout",
      "Only Client Components via hooks",
      "Only route.ts files",
      "page, layout and generateMetadata for that segment"
    ],
    "correctIndex": 3,
    "explanation": "Segment-scoped files share the same parameter context, letting layouts and metadata react to the captured value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "layouts",
      "metadata"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "How are captured values delivered to a page component in current versions?",
    "options": [
      "Through an awaited params promise",
      "Synchronously as plain strings",
      "Only through useSearchParams",
      "As props injected by next/link"
    ],
    "correctIndex": 0,
    "explanation": "The promise models may be dynamic values, so awaiting params is the typed, supported access pattern.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "typescript"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "What does a dynamic segment do with a value containing a space encoded as %20?",
    "options": [
      "Fails matching entirely",
      "Captures the decoded value \" \" containing space",
      "Treats %20 as a new segment",
      "Redirects to a slugified URL automatically"
    ],
    "correctIndex": 1,
    "explanation": "URL decoding happens before capture, so encoded characters arrive as their real values in params.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Why validate a dynamic param before using it as a database key?",
    "options": [
      "Params are always trusted because routing checked them",
      "Params arrive encrypted from the server",
      "Routing only captures shape; attackers can supply arbitrary values",
      "Validation changes the URL structure"
    ],
    "correctIndex": 2,
    "explanation": "A dynamic segment matches anyone’s input, so existence and authorisation checks still belong in the page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "data-fetching"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Can generateStaticParams live in a layout to pre-render child dynamic pages?",
    "options": [
      "No, only in page files",
      "Only in route handlers",
      "Only in Client Components",
      "Yes, layouts may export it for their dynamic children"
    ],
    "correctIndex": 3,
    "explanation": "Static generation parameters can be declared at ancestors, covering pages nested below the layout.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "layouts",
      "static-generation"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "What type does a required catch-all param have in a page?",
    "options": [
      "A single string containing the whole remainder",
      "A number counting the segments",
      "Undefined always",
      "An array of the captured segment strings"
    ],
    "correctIndex": 3,
    "explanation": "Capturing multiple pieces naturally yields a list, so pages typically join or map over the array.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "How does an optional catch-all param differ at the parent path?",
    "options": [
      "It is undefined when no extra segments are present",
      "It is an empty array",
      "It is the parent folder name",
      "Matching fails and 404s"
    ],
    "correctIndex": 0,
    "explanation": "Optionality is represented by absence, so code must handle undefined for the bare parent URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Can a catch-all segment appear in a Route Handler route?",
    "options": [
      "Only in Pages Router API files",
      "Yes, route.ts under a catch-all folder receives the array param",
      "No, handlers cannot be dynamic",
      "Only for POST requests"
    ],
    "correctIndex": 1,
    "explanation": "Handlers share the segment model, so wildcard API endpoints capture the remainder the same way pages do.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "route-handlers"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "What must generateStaticParams return for a catch-all segment?",
    "options": [
      "One flat string per path",
      "Full URL paths",
      "Objects whose param value is an array of segment strings",
      "Objects with numeric indexes"
    ],
    "correctIndex": 2,
    "explanation": "Each generated combination supplies the whole array, mirroring the runtime param shape.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "static-generation"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Is the name inside [...name] fixed by the framework?",
    "options": [
      "It must always be named slug",
      "It must match the parent folder",
      "It is ignored at runtime",
      "Any valid identifier name works and becomes the param key"
    ],
    "correctIndex": 3,
    "explanation": "The folder name is the developer’s choice, and params exposes the capture under exactly that key.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "How does a required catch-all differ from an optional one in matching?",
    "options": [
      "Required needs at least one trailing segment; optional also matches the bare parent",
      "Required matches fewer URLs but faster",
      "Optional only works in route groups",
      "They are synonyms"
    ],
    "correctIndex": 0,
    "explanation": "The double brackets make the trailing portion optional, which is the sole matching difference.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Where does a catch-all segment sit in its folder hierarchy?",
    "options": [
      "It can be followed by ordinary child segments",
      "As the terminal folder whose children are not separately routed",
      "Only at the application root",
      "Only inside route groups"
    ],
    "correctIndex": 1,
    "explanation": "Because it consumes the remainder, nothing below it can also match, making it a leaf convention.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "What happens if both an index page and an optional catch-all claim the parent path?",
    "options": [
      "The optional catch-all always wins",
      "The index page is ignored silently",
      "Both claim /docs, creating a conflict the developer must resolve",
      "Routing alternates between requests"
    ],
    "correctIndex": 2,
    "explanation": "Two terminal pages for one URL is ambiguous, so projects choose one of them for the parent path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "routing"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "How are encoded pieces delivered inside a catch-all array?",
    "options": [
      "Raw percent-encoded strings",
      "One joined decoded string",
      "Only the first piece decoded",
      "Decoded segment strings"
    ],
    "correctIndex": 3,
    "explanation": "Decoding applies per segment before capture, so array entries contain readable values.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "What is a typical use for an optional catch-all in documentation routes?",
    "options": [
      "Serving the docs index and every nested topic page from one component",
      "Matching only API verbs",
      "Replacing the root layout",
      "Handling static asset requests"
    ],
    "correctIndex": 0,
    "explanation": "One page can render the index when params are absent and resolve nested paths when they are present.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "What is the primary purpose of a route group folder?",
    "options": [
      "To organize routes and layouts without affecting the URL",
      "To add a URL segment written in parentheses",
      "To make its pages private",
      "To mark routes for the Edge Runtime"
    ],
    "correctIndex": 0,
    "explanation": "Groups partition the tree for structure and layout scoping while leaving addresses untouched.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "How does a route group differ from an underscore private folder?",
    "options": [
      "Groups hide their pages; private folders publish them",
      "Group children remain routable; underscore folders are excluded from routing",
      "They are interchangeable names",
      "Private folders create slots instead"
    ],
    "correctIndex": 1,
    "explanation": "Parentheses organize without opting out, whereas the underscore prefix deliberately removes the subtree from the route table.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "project-structure"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Why can route groups enable multiple root layouts?",
    "options": [
      "Root layouts are duplicated per folder automatically",
      "Groups disable the default root layout",
      "Each group forms a separate root while sharing one URL space",
      "Multiple roots are allowed only inside groups"
    ],
    "correctIndex": 2,
    "explanation": "Partitioning by group lets disjoint URL areas each terminate in their own document shell.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "What happens when two groups at the same level define pages for the identical URL?",
    "options": [
      "The alphabetically first group wins silently",
      "Both pages render stacked",
      "The request alternates between them",
      "A route conflict error because one URL would have two pages"
    ],
    "correctIndex": 3,
    "explanation": "URL uniqueness is invariant, so overlapping group pages are rejected instead of resolving ambiguously.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Can a route group be nested inside other folders or dynamic segments?",
    "options": [
      "Yes, groups can appear at any level to scope organization and layouts",
      "No, groups only exist at the app root",
      "Only inside parallel slots",
      "Only beside the root layout"
    ],
    "correctIndex": 0,
    "explanation": "Groups are a naming convention for any segment, so they can segment large subtrees wherever structure helps.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "What changes when an existing page is moved into a route group without other edits?",
    "options": [
      "Its URL gains the group name",
      "Its URL stays the same, but ancestor layouts from the group may now apply",
      "It stops being routable",
      "It becomes a parallel slot"
    ],
    "correctIndex": 1,
    "explanation": "The move is URL-neutral yet structural, which is precisely why it can rescope layouts without breaking links.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Can a route group contain its own loading and error boundaries?",
    "options": [
      "No, boundaries must sit at the root",
      "Only error files are allowed in groups",
      "Yes, shared fallbacks can be scoped to the grouped subtree",
      "Boundaries in groups apply to the whole app"
    ],
    "correctIndex": 2,
    "explanation": "Segment conventions compose inside groups, so fallback UI can be tailored per section.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Why name groups descriptively, such as (marketing) and (dashboard)?",
    "options": [
      "The names become URL segments readers see",
      "Names determine rendering mode",
      "Parentheses require descriptive names to route",
      "They document intent for developers without leaking into user-facing paths"
    ],
    "correctIndex": 3,
    "explanation": "Since groups are invisible in URLs, meaningful names communicate structure to maintainers only.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Does a route group folder itself answer a request to its parent path?",
    "options": [
      "No, a page file in a child segment still provides the URL",
      "Yes, it renders its layout as a page",
      "Only if it contains a layout",
      "It redirects to its first child"
    ],
    "correctIndex": 0,
    "explanation": "Groups are transparent containers, so terminal pages inside them determine what URLs serve.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "How do groups help when sections need different shared chrome?",
    "options": [
      "By duplicating the root layout per page",
      "By giving each section its own layout under a URL-neutral folder",
      "By disabling layouts globally",
      "By forcing client components per section"
    ],
    "correctIndex": 1,
    "explanation": "Scoping layouts by group is the main structural payoff, keeping public and private shells separate.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "What does the special children prop of a layout with slots represent?",
    "options": [
      "A list of slot folder names",
      "The default slot for the main page content",
      "Only Client Component children",
      "The matched route.ts response"
    ],
    "correctIndex": 1,
    "explanation": "Children is the implicit primary slot, while @ folders arrive as additional named props alongside it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "What does default.tsx do inside a parallel slot folder?",
    "options": [
      "It becomes the slot URL page",
      "It disables the slot permanently",
      "It supplies fallback UI when no sub-route matches the slot",
      "It exports metadata for the slot"
    ],
    "correctIndex": 2,
    "explanation": "Fallback files fill slots whose URL leaves them unmatched, preventing hard-navigation holes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Can each parallel slot have independent loading and error files?",
    "options": [
      "No, slots share one boundary",
      "Only the children slot can fail gracefully",
      "Only error files, never loading files",
      "Yes, slots are independent subtrees with their own conventions"
    ],
    "correctIndex": 3,
    "explanation": "Independent navigation per slot implies independent fallbacks, so one slow panel need not block the page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Why combine parallel routes with intercepting routes for modals?",
    "options": [
      "To render a page and its modal overlay simultaneously in separate slots",
      "To disable URL changes entirely",
      "Because modals cannot be components",
      "To avoid needing a layout"
    ],
    "correctIndex": 0,
    "explanation": "The page slot keeps the underlying content while an intercepted slot shows the dialog, matching photo-feed UX.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "What happens on a hard navigation when a slot has no matching subpage and no default.tsx?",
    "options": [
      "The previous slot content is kept forever",
      "The slot renders its fallback requirement, commonly causing a 404 for unmatched states",
      "The URL gains the slot name",
      "The slot silently clones the children page"
    ],
    "correctIndex": 1,
    "explanation": "Without a fallback the framework cannot fill the slot for the requested URL, so it signals not found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "not-found"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "How does a slot folder name become available in the parent layout?",
    "options": [
      "By importing the folder path directly",
      "Through useSearchParams",
      "As a prop named after the folder without the @ sign",
      "As a CSS class on the page"
    ],
    "correctIndex": 2,
    "explanation": "The @ prefix is stripped to form the prop name, wiring folders to layout composition by convention.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Can a parallel slot contain nested layouts and pages of its own?",
    "options": [
      "No, slots hold only a single component",
      "Only loading files are permitted",
      "Slots cannot contain pages",
      "Yes, each slot is a full subtree with conventions"
    ],
    "correctIndex": 3,
    "explanation": "Slots behave like independent route trees, including their own pages, layouts and boundaries.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "What does independent slot navigation mean on soft navigation?",
    "options": [
      "Each slot can change its subpage without disturbing the others",
      "All slots must navigate together",
      "Slots are replaced by plain anchors",
      "Only the browser URL changes"
    ],
    "correctIndex": 0,
    "explanation": "State per slot lets a modal open while the main feed scroll position and content remain intact.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "navigating"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Must every named slot be rendered by the parent layout?",
    "options": [
      "Yes, unrendered slots cause a build error",
      "No, the layout chooses which slot props to place",
      "Only children can be omitted",
      "Slots render automatically above children"
    ],
    "correctIndex": 1,
    "explanation": "Props are opt-in composition points, so layouts may ignore a slot entirely on some viewports.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Does typing the slot folder name after a slash reach the slot page directly?",
    "options": [
      "Yes, /@team is its URL",
      "Only in development",
      "No, @ folders are not URL segments at any depth",
      "Only for GET requests"
    ],
    "correctIndex": 2,
    "explanation": "Slots exist for composition inside layouts, so their names never appear in browser addresses.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "What does the (.) prefix mean in an intercepting folder name?",
    "options": [
      "Match the application root",
      "Match two levels up",
      "Match a segment at the same routing level",
      "Match every remaining segment"
    ],
    "correctIndex": 2,
    "explanation": "Dot conventions count relative levels from the current segment, so (.) targets its own level.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "What does the (..) prefix target?",
    "options": [
      "The same level segment",
      "The root segment exclusively",
      "A catch-all remainder",
      "A segment one level above the current folder"
    ],
    "correctIndex": 3,
    "explanation": "Each additional .. climbs one hierarchy level before descending into the named segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "What does (..)(..) target from a deeply nested folder?",
    "options": [
      "Two levels above the current segment",
      "The same level",
      "Every parent at once",
      "The root layout file"
    ],
    "correctIndex": 0,
    "explanation": "Repeating the climb composes relative targeting, reaching segments two ancestors up.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "What does the (...) prefix target regardless of nesting depth?",
    "options": [
      "Only sibling segments",
      "The segment at the application root",
      "The nearest dynamic segment",
      "All segments with that name anywhere"
    ],
    "correctIndex": 1,
    "explanation": "Three dots express an absolute target, removing the need to count ancestors.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "When does interception apply?",
    "options": [
      "On hard loads and soft navigations equally",
      "Only during builds",
      "Only on client-side soft navigations",
      "Only in the Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "The server cannot know a modal was intended on a cold load, so interception is a client navigation behaviour.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Does an intercepted folder replace the canonical page for its URL?",
    "options": [
      "Yes, it deletes the real route",
      "Only in production builds",
      "It replaces it everywhere",
      "No, the canonical page still serves hard loads; interception only overlays on soft navigation"
    ],
    "correctIndex": 3,
    "explanation": "Shared, bookmarkable URLs must render fully on cold load, so both routes coexist by design.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Which prefixes are relative to the folder containing the intercepting route?",
    "options": [
      "(.) and (..) count from the containing segment",
      "(...) counts from the containing segment too",
      "All prefixes are absolute URLs",
      "Prefixes count from the root layout"
    ],
    "correctIndex": 0,
    "explanation": "Relative prefixes resolve against where the folder lives, which determines the canonical target.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "What UX problem do intercepting routes solve for modals?",
    "options": [
      "Modals cannot update the URL",
      "Opening a modal can keep the underlying page and its state while showing a shareable URL",
      "Modals need separate applications",
      "Dialogs cannot contain links"
    ],
    "correctIndex": 1,
    "explanation": "Interception preserves background context that a plain navigation would destroy, while keeping the deep link valid.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Where is intercepted content typically rendered in a slots layout?",
    "options": [
      "In place of the root layout",
      "Inside the public folder",
      "Inside the @modal parallel slot",
      "As a route.ts response"
    ],
    "correctIndex": 2,
    "explanation": "A named slot is the mount point, letting the page slot keep the background route untouched.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "What happens when a user closes an intercepted modal by soft-navigating back?",
    "options": [
      "The browser unloads the app",
      "The canonical page replaces the background feed",
      "The URL is cleared to root",
      "The underlying page remains with its state intact"
    ],
    "correctIndex": 3,
    "explanation": "Because the background never unmounted, returning restores the exact previous context.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Why does next/link render a real anchor element?",
    "options": [
      "Because React requires host elements",
      "To avoid client navigation entirely",
      "Only for styling purposes",
      "So links work without JavaScript, with middle-click, and for assistive technology"
    ],
    "correctIndex": 3,
    "explanation": "Progressive enhancement means the href still functions as a normal document link while JS upgrades it to soft navigation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "How does production prefetching differ for static and dynamic routes?",
    "options": [
      "Static routes prefetch fully; dynamic routes prefetch only up to the nearest loading boundary",
      "Both are never prefetched",
      "Dynamic routes prefetch more aggressively",
      "Prefetching only happens in development"
    ],
    "correctIndex": 0,
    "explanation": "Prefetch depth mirrors render cost, so dynamic pages warm the shell instead of stale data.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "performance"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "What is the default scroll behaviour after a Link navigation to a new page?",
    "options": [
      "Scroll position is preserved exactly",
      "The new page starts at the top",
      "The page scrolls to the footer",
      "Scroll is disabled in production"
    ],
    "correctIndex": 1,
    "explanation": "Top-of-page is the familiar document expectation, with opt-outs available for tab-like interfaces.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "How does the modern Link component handle its child anchor?",
    "options": [
      "The developer must nest an a element manually",
      "Children are ignored unless legacyBehavior is set",
      "Link renders the anchor itself around the provided content",
      "Link renders a button instead"
    ],
    "correctIndex": 2,
    "explanation": "Current Link owns anchor rendering, so custom <a> nesting is unnecessary and can cause invalid markup.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "What forms may the href prop of Link take?",
    "options": [
      "Only absolute external URLs",
      "Only dynamic patterns",
      "Functions returning paths",
      "A string path or an object with pathname and query"
    ],
    "correctIndex": 3,
    "explanation": "Object form builds URLs from patterns and structured query values, encoding them safely.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Why prefer Link over a plain anchor for internal routes?",
    "options": [
      "Link enables client navigation, prefetching and shared-layout reuse",
      "Anchors cannot point to internal paths",
      "Anchors are slower to render",
      "Link encrypts the destination"
    ],
    "correctIndex": 0,
    "explanation": "The framework features attach to Link, so internal navigation avoids full reloads and reuses mounted layouts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "What happens when Link points to an external absolute URL?",
    "options": [
      "It rewrites it to an internal route",
      "It renders a normal anchor to that URL without client routing",
      "Prefetching downloads the external page",
      "The build fails for external links"
    ],
    "correctIndex": 1,
    "explanation": "External destinations bypass the router, behaving like ordinary anchors while internal ones get soft navigation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Can a Server Component render a Link without becoming a client file?",
    "options": [
      "No, Link forces use client on importers",
      "Only inside route handlers",
      "Yes, Link is a client building block the framework provides to server trees",
      "Only in Pages Router files"
    ],
    "correctIndex": 2,
    "explanation": "Framework client components can be imported by server components, so navigation links need no boundary change.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "When is replace preferable for a Link?",
    "options": [
      "For footer links that should stack history",
      "Only for external URLs",
      "Whenever the target is static",
      "After login or logout, where going back should not revisit the auth screen"
    ],
    "correctIndex": 3,
    "explanation": "Replacing the history entry models a state transition rather than a new place the user chose to visit.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "What must a query value in an object href be encoded as?",
    "options": [
      "Structured values the router serialises and encodes for you",
      "A raw string with spaces pasted into the URL",
      "A JSON blob",
      "A separate Link per parameter"
    ],
    "correctIndex": 0,
    "explanation": "Structured hrefs remove manual encoding mistakes, including reserved characters in values.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Which methods does the App Router navigation object expose?",
    "options": [
      "push, replace, back, forward, refresh and prefetch",
      "Only push and a legacy reload",
      "getInitialProps and shallow routing",
      "Static param generation controls"
    ],
    "correctIndex": 0,
    "explanation": "The hook returns a small imperative surface covering history moves, cache refresh and manual prefetching.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "What does router.prefetch achieve when called on hover?",
    "options": [
      "Nothing until the click",
      "It warms the destination route so the later navigation is faster",
      "It submits any pending forms",
      "It clears the router cache"
    ],
    "correctIndex": 1,
    "explanation": "Manual prefetch trades early bandwidth for perceived speed on predictable next steps.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "How does router.refresh differ from a full reload?",
    "options": [
      "It only clears browser cache",
      "It rebuilds the production bundle",
      "It re-requests server data for the current route while preserving client state",
      "It navigates to the home page"
    ],
    "correctIndex": 2,
    "explanation": "Refreshing invalidates stale server payloads without unmounting the client tree the way a document reload would.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Why is there no router.events equivalent in the App Router?",
    "options": [
      "Events were removed with no replacement",
      "Navigation is always instant",
      "Events exist only in Pages Router files by accident",
      "Progress is modelled with transitions, pending states and pathname effects instead"
    ],
    "correctIndex": 3,
    "explanation": "Concurrent rendering exposes pending UI through React primitives rather than lifecycle callbacks on a singleton router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "pages-router"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "How should filter UI update search params without a document reload in the App Router?",
    "options": [
      "By calling router.replace with the new query and scroll disabled",
      "By mutating window.location.search",
      "By editing the address bar through a form GET only",
      "By storing params in cookies"
    ],
    "correctIndex": 0,
    "explanation": "Programmatic replace drives a soft navigation, letting the server component re-render with new searchParams while preserving scroll.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "data-fetching"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "What does useSearchParams return and where can it appear?",
    "options": [
      "A mutable URL object usable in server components",
      "ReadonlyURLSearchParams inside a Client Component, ideally under Suspense for static pages",
      "The full request headers",
      "A Promise of params"
    ],
    "correctIndex": 1,
    "explanation": "Client hooks read the current URL, and static generation needs a boundary so surrounding content can prerender.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components",
      "streaming"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "What scroll behaviour applies to Back and Forward history navigation?",
    "options": [
      "Always resets to top like new pushes",
      "Disables scrolling permanently",
      "Restores the previous position for that history entry",
      "Scrolls to the footer"
    ],
    "correctIndex": 2,
    "explanation": "History restoration mirrors browser expectations, unlike fresh navigations which start at the top by default.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Why must navigation hooks live in Client Components?",
    "options": [
      "Server components cannot render links",
      "Hooks are reserved for layouts",
      "The router only exists at build time",
      "Hooks read browser location and router state unavailable on the server"
    ],
    "correctIndex": 3,
    "explanation": "Current URL and imperative navigation are client concerns, so server parents pass callbacks or render Link instead.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "What does pending navigation UI during a slow soft navigation rely on?",
    "options": [
      "Transitions and segment loading boundaries that keep the old UI until ready",
      "Router event subscriptions from Pages Router",
      "Window load events",
      "Manual polling of pathname"
    ],
    "correctIndex": 0,
    "explanation": "React keeps the current screen interactive while the next segment streams, so loaders come from boundaries not callbacks.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "loading-ui"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "How does usePathname help active-link styling?",
    "options": [
      "It returns the next intended path before navigation",
      "It returns the current pathname so links can compare themselves",
      "It mutates the URL without navigating",
      "It supplies query parameters too"
    ],
    "correctIndex": 1,
    "explanation": "Comparing the live pathname with a link target is the reliable way to mark the active route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Which status codes do redirect() and permanentRedirect() use in App Router server code?",
    "options": [
      "301 for both",
      "307 temporary for redirect, 308 permanent for permanentRedirect",
      "302 for both",
      "200 with a Location script"
    ],
    "correctIndex": 1,
    "explanation": "Preserving method semantics matters for form posts, so Next.js defaults distinguish temporary from permanent redirects.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "How does redirect() stop rendering in a Server Component?",
    "options": [
      "By returning a special element",
      "By setting window.location",
      "By throwing a control-flow signal the framework converts to a redirect response",
      "By ending the Node process"
    ],
    "correctIndex": 2,
    "explanation": "Throwing lets calling code abort naturally; catching it indiscriminately would break the navigation contract.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-components"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "What order do config rewrites apply relative to the filesystem?",
    "options": [
      "All rewrites run after every file check",
      "Filesystem always wins over every phase",
      "Phases only affect external URLs",
      "beforeFiles before filesystem, afterFiles after, fallback last"
    ],
    "correctIndex": 3,
    "explanation": "Phases let earlier rules override real pages or cleanly fall back to them, giving deliberate precedence control.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "What does an external rewrite destination do to the browser URL?",
    "options": [
      "Leaves the visible URL unchanged while proxying content",
      "Changes it to the external host",
      "Always appends the host as a query param",
      "Fails outside development"
    ],
    "correctIndex": 0,
    "explanation": "Rewrites are transparent server-side mappings, which is why they suit API proxying behind a first-party path.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Why does NextResponse.redirect require an absolute URL in a Route Handler?",
    "options": [
      "Relative responses are invalid HTTP",
      "The helper builds a Location header from a URL object against the request origin",
      "Redirects only work cross-origin",
      "Handlers cannot know the current path"
    ],
    "correctIndex": 1,
    "explanation": "Supplying new URL(path, request.url) anchors the target to the incoming origin explicitly and safely.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Why do Server Actions commonly redirect after a successful mutation?",
    "options": [
      "To resubmit the form automatically",
      "To hide the action endpoint",
      "To follow Post/Redirect/Get so refreshes do not repeat the mutation",
      "To bypass revalidation"
    ],
    "correctIndex": 2,
    "explanation": "PRG separates the mutating request from the viewing request, preventing accidental duplicate submissions on reload.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-actions"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "How are captured values used in a config redirect destination?",
    "options": [
      "Only numeric indexes can be reused",
      "Captures are appended as query automatically",
      "Destination must be identical to source",
      "Names in source are substituted into matching destination placeholders"
    ],
    "correctIndex": 3,
    "explanation": "Pattern parameters carry over, enabling moves like /old/:slug to /new/:slug declaratively.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "What is the practical difference between temporary and permanent redirects for browsers and caches?",
    "options": [
      "Permanent redirects can be cached aggressively and may become hard to reverse",
      "None; browsers treat them alike",
      "Temporary redirects are never sent over HTTPS",
      "Permanent redirects preserve only GET"
    ],
    "correctIndex": 0,
    "explanation": "Caches honour permanence, so a mistaken permanent redirect can stick long after the config is fixed.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Where can proxy code redirect before routing?",
    "options": [
      "Only after the page renders",
      "Before the request reaches its route, during proxy execution",
      "Only in Client Components",
      "At build time exclusively"
    ],
    "correctIndex": 1,
    "explanation": "Proxy runs ahead of the router, making it the place for auth gates and locale normalization redirects.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "middleware"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "What distinguishes a rewrite from a proxy route handler to an external API?",
    "options": [
      "Rewrites change the visible URL",
      "Handlers cannot return external content",
      "Rewrites are declarative config mappings; handlers are code with request processing",
      "Rewrites require authentication headers"
    ],
    "correctIndex": 2,
    "explanation": "Choosing config rewrites for simple mapping and handlers for logic keeps concerns separated and readable.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "What does the server send for a Server Component subtree?",
    "options": [
      "Only its JavaScript bundle",
      "The source files for hydration",
      "Rendered HTML plus a serialized component payload for client boundaries",
      "A WebSocket connection for later renders"
    ],
    "correctIndex": 2,
    "explanation": "Flight payloads describe the tree so client components can mount in the right places without shipping server code.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Why do Server Components not need effect-based loading states for their own data?",
    "options": [
      "Effects are banned in the framework",
      "Data always arrives from props",
      "Browsers preload their queries",
      "They run after data resolves in the component body with await"
    ],
    "correctIndex": 3,
    "explanation": "Async server rendering fetches during render, so suspense boundaries handle waiting instead of client effects.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Which import direction is valid across the boundary?",
    "options": [
      "A Server Component importing a Client Component",
      "A Client Component importing a server database module",
      "Both directions are always valid",
      "Server Components importing route handlers"
    ],
    "correctIndex": 0,
    "explanation": "Server parents may render client leaves, but client code must not pull server-only modules into the browser bundle.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "What does the server-only package accomplish when imported?",
    "options": [
      "It polyfills browser APIs",
      "It throws if accidentally imported into client code",
      "It encrypts database credentials",
      "It replaces the use client directive"
    ],
    "correctIndex": 1,
    "explanation": "A guard import turns boundary mistakes into build errors instead of leaking server code.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Which values may cross from a Server Component to a Client Component as props?",
    "options": [
      "Any class instances and open connections",
      "DOM nodes",
      "Serializable data, with Server Actions as the function exception",
      "Request objects with sockets"
    ],
    "correctIndex": 2,
    "explanation": "Props are serialized over the wire, so only data shapes survive; actions are referenced specially by the framework.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "How can server-rendered content appear inside a client wrapper?",
    "options": [
      "By importing the server file in the client module",
      "By converting it with a compiler flag",
      "By loading it from public assets",
      "By passing it as children from a server parent"
    ],
    "correctIndex": 3,
    "explanation": "Children composition keeps execution on the server while the client wrapper provides interactive chrome around it.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components",
      "layouts"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "When do dynamic Server Components render?",
    "options": [
      "On the server per request or during static generation, depending on the route",
      "Only in the browser after hydration",
      "At npm install time",
      "Only inside service workers"
    ],
    "correctIndex": 0,
    "explanation": "Rendering location is server-side in both models; static generation merely moves that work to build time.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "static-generation"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Which browser capability is unavailable inside a Server Component?",
    "options": [
      "Awaiting fetch results",
      "Reading window.location or localStorage",
      "Importing CSS",
      "Rendering Link components"
    ],
    "correctIndex": 1,
    "explanation": "No browser globals exist on the server, so client-only APIs belong in Client Components.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Why can Server Components import heavy server libraries without bloating the browser?",
    "options": [
      "The bundler tree-shakes them from all bundles",
      "Heavy libraries are served from CDN automatically",
      "Their code never enters the client bundle",
      "Imports are lazy by default"
    ],
    "correctIndex": 2,
    "explanation": "Exclusion from the client graph is the architectural guarantee, enabling direct database access patterns.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "performance"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Can a Server Component render another Server Component by direct import?",
    "options": [
      "No, compositions require client wrappers",
      "Only through route handlers",
      "Only in Pages Router pages",
      "Yes, server trees compose like ordinary React on the server"
    ],
    "correctIndex": 3,
    "explanation": "Same-environment composition is unrestricted, which is why data-heavy subtrees nest naturally under pages.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "What does importing a Client Component into a Server Component do to the importer?",
    "options": [
      "It turns the importer into a client file too",
      "It forces the whole page to hydrate",
      "It disables server fetching in the parent",
      "Nothing; only the imported module and its own imports join the client graph"
    ],
    "correctIndex": 3,
    "explanation": "Boundaries are directional: the directive marks the imported subtree, not the importing server parent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Which capabilities require a Client Component in the App Router?",
    "options": [
      "Hooks, event handlers and browser APIs",
      "Fetching from a database",
      "Rendering static markup",
      "Importing CSS modules"
    ],
    "correctIndex": 0,
    "explanation": "Interactivity and browser state live in the browser runtime, which is exactly what the boundary opts into.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "How is a Client Component first delivered on a page request?",
    "options": [
      "Only as JavaScript with no initial HTML",
      "As HTML rendered on the server, then hydrated in the browser",
      "As a static file from public",
      "By the service worker after load"
    ],
    "correctIndex": 1,
    "explanation": "Server-rendering client leaves gives immediate first paint, with hydration adding interactivity afterward.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Why place the directive on a small leaf rather than a large parent?",
    "options": [
      "Leaves cannot hold state",
      "The directive only works on leaf files",
      "A lower boundary keeps more of the tree server-rendered and out of the bundle",
      "Parents cannot import children"
    ],
    "correctIndex": 2,
    "explanation": "Minimising the client subtree is the main bundle optimisation, so interactivity is isolated where it is needed.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "What happens to ordinary modules imported by a Client Component?",
    "options": [
      "They stay server-only",
      "They are loaded from a CDN",
      "They execute on both sides equally",
      "They become part of the client graph and bundle"
    ],
    "correctIndex": 3,
    "explanation": "The client graph is transitive from the boundary, which is why server utilities must not be imported there.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Can a Client Component directly import and render a Server Component module?",
    "options": [
      "No; server content must arrive as children or props from a server parent",
      "Yes, imports are unrestricted",
      "Only if it is async",
      "Only for layouts"
    ],
    "correctIndex": 0,
    "explanation": "Direct import would pull server code into the browser graph, so composition passes rendered content inward instead.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Why can a server parent not pass an ordinary onClick function to a client child?",
    "options": [
      "Functions are always serializable",
      "Cross-boundary props must serialize; server functions are not plain data",
      "Client children forbid callbacks",
      "Inline handlers are banned by React"
    ],
    "correctIndex": 1,
    "explanation": "The wire format carries data and action references, not arbitrary closures from the server.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "What happens to state in a Client Component layout during child soft navigation?",
    "options": [
      "It resets because layouts remount with pages",
      "It is copied to the new page",
      "It persists because the shared layout stays mounted",
      "It is stored in the URL"
    ],
    "correctIndex": 2,
    "explanation": "Persistent ancestors are the mechanism behind interactive shells that survive routing changes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "What does the directive file export boundary imply for its imports in a component library?",
    "options": [
      "Directives are ignored inside packages",
      "Every library file needs the directive",
      "Packages must be marked server-only instead",
      "Library components with the directive are treated as client entry points"
    ],
    "correctIndex": 3,
    "explanation": "Published client components carry the directive so consumers can import them from server trees safely.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Why do Pages Router components not need the directive?",
    "options": [
      "The Pages Router model is client-rendered pages by default, with no server boundary to declare",
      "They cannot use hooks",
      "Directives are build errors there",
      "Pages are always static files"
    ],
    "correctIndex": 0,
    "explanation": "The directive exists to opt into client rendering within a server-default tree, a distinction the older router lacks.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "pages-router"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "How does automatic fetch memoization differ from the Data Cache?",
    "options": [
      "Memoization dedupes identical GETs within one server render; Data Cache persists across requests",
      "They are the same cache",
      "Memoization lasts for a day",
      "Data Cache only applies to mutations"
    ],
    "correctIndex": 0,
    "explanation": "Request-scoped deduping prevents duplicate work in a tree, while the persistent cache serves later renders entirely.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "What does the preload pattern accomplish with a cached fetch function?",
    "options": [
      "It disables caching for that resource",
      "It starts a fetch early without awaiting, so a child can await the same in-flight promise later",
      "It moves fetching to the browser",
      "It forces dynamic rendering"
    ],
    "correctIndex": 1,
    "explanation": "Eager invocation plus later awaiting overlaps network time with other rendering work, removing artificial waterfalls.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Why fetch data inside the component that renders it in the App Router?",
    "options": [
      "To centralise all fetching in the root layout",
      "Because pages cannot receive props",
      "So loading boundaries scope to the exact section that needs the data",
      "To avoid Server Components entirely"
    ],
    "correctIndex": 2,
    "explanation": "Co-located fetching pairs naturally with per-section Suspense, letting fast sections stream before slow ones.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "When is client-side fetching with a library such as SWR appropriate despite server fetching?",
    "options": [
      "For public product pages always",
      "Never in Next.js applications",
      "Only in Pages Router API routes",
      "For highly interactive per-user views polling or depending on browser state"
    ],
    "correctIndex": 3,
    "explanation": "Freshness and interactivity requirements decide the side; neither approach is universally correct.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "What must code do after a fetch in a Server Component before trusting the body?",
    "options": [
      "Check res.ok and handle or throw errors for boundaries",
      "Assume success because fetch never rejects",
      "Parse JSON first and check later",
      "Only retry in the browser"
    ],
    "correctIndex": 0,
    "explanation": "HTTP errors resolve as fulfilled fetches, so explicit status handling prevents rendering error payloads as data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "error-handling"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "How can a server component pass a fetch promise to a client component?",
    "options": [
      "By closing over the server fetch function",
      "By starting the request on the server and handing the promise to a client use() call",
      "By serialising the Response object",
      "By loading the server module in the browser"
    ],
    "correctIndex": 1,
    "explanation": "Streaming the promise overlaps request time with shell rendering while the client suspends on the same result.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components",
      "streaming"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "When is a sequential fetch chain unavoidable rather than a waterfall bug?",
    "options": [
      "When independent calls are written with awaits in a row",
      "Never; everything can always be parallel",
      "When the second request genuinely needs the first result as input",
      "When components are siblings"
    ],
    "correctIndex": 2,
    "explanation": "Dependency dictates ordering; independent siblings awaited serially are the accidental waterfalls to fix.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "What does cache: \"no-store\" opt a fetch out of?",
    "options": [
      "Request memoization only",
      "Server rendering entirely",
      "JSON parsing",
      "Both the Data Cache and long-lived reuse, marking data per-request"
    ],
    "correctIndex": 3,
    "explanation": "No-store is the explicit freshness opt-out for data that must be read at request time.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "Where do mutations belong compared with reads in App Router data patterns?",
    "options": [
      "Reads in Server Components; mutations in Server Actions or Route Handlers",
      "Reads in route handlers only; mutations in effects",
      "Both exclusively in Client Components",
      "Reads in middleware only"
    ],
    "correctIndex": 0,
    "explanation": "Separating reads from writes keeps rendering pure while mutations get explicit server endpoints.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-actions"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Why share one cached getUser function across layout and page instead of fetching twice?",
    "options": [
      "Two fetches are required by React",
      "React cache() makes repeated calls in a render share one underlying query",
      "Layout data cannot reach pages",
      "Fetching twice improves consistency"
    ],
    "correctIndex": 1,
    "explanation": "Memoising the data function aligns every consumer on the same result without duplicate queries.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Which cache layers does a fetch result pass through conceptually in the App Router?",
    "options": [
      "Only browser HTTP cache",
      "Request memoization, Data Cache, Full Route Cache and the client Router Cache",
      "Only a CDN edge cache",
      "Only React state"
    ],
    "correctIndex": 1,
    "explanation": "Each layer optimises a different reuse scope, from one render pass up to client-side navigation.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "What does the client Router Cache store?",
    "options": [
      "Server source files",
      "Database credentials",
      "Route payloads for soft navigation, enabling instant back-and-forward",
      "Image variants only"
    ],
    "correctIndex": 2,
    "explanation": "Caching navigated routes client-side makes history traversal feel immediate without refetching unchanged trees.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "navigating"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "What forms the identity of a Data Cache entry for a fetch?",
    "options": [
      "Only the domain name",
      "The first component that requested it",
      "The user IP address",
      "The URL and relevant fetch options such as tags and revalidation settings"
    ],
    "correctIndex": 3,
    "explanation": "Options change a response’s freshness semantics, so they must participate in how entries are keyed and invalidated.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "What does the Full Route Cache hold for a static route?",
    "options": [
      "The rendered HTML and RSC payload produced at build time",
      "Only JavaScript bundles",
      "Live database connections",
      "Client component state"
    ],
    "correctIndex": 0,
    "explanation": "Storing the whole rendered route lets static pages be served without re-rendering per request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "What do cacheLife profiles such as \"hours\" or \"days\" provide?",
    "options": [
      "Database indexes for cached rows",
      "Named presets bundling a revalidation window and expiry behaviour",
      "Client router TTLs exclusively",
      "Image format choices"
    ],
    "correctIndex": 1,
    "explanation": "Profiles replace hand-tuned numbers with vetted stale and expire windows suited to the data’s volatility.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Where may the \"use cache\" directive be placed?",
    "options": [
      "Inside any synchronous client function",
      "In route.ts GET handlers only",
      "At the start of an async function or component body on the server",
      "Inside CSS files"
    ],
    "correctIndex": 2,
    "explanation": "Caching is a server rendering feature applied where async work produces reusable results.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "What determines cache key differences for a \"use cache\" function called with different arguments?",
    "options": [
      "Arguments are ignored, first result always wins",
      "Only the function name matters",
      "Entries expire on every call",
      "Serialised arguments form distinct entries per distinct call"
    ],
    "correctIndex": 3,
    "explanation": "Argument-aware keys let one cached helper serve many parameter values safely.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Why do dynamic APIs such as headers() opt a route out of static Full Route caching?",
    "options": [
      "Their values differ per request, so a build-time render cannot represent every visitor",
      "They only exist in development",
      "They disable the Data Cache globally",
      "They are banned in production"
    ],
    "correctIndex": 0,
    "explanation": "Per-request inputs conflict with one shared prerendered payload, forcing dynamic rendering instead.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "How do tags on cached data relate to revalidation?",
    "options": [
      "Tags are decorative labels",
      "revalidateTag can invalidate every entry sharing that tag in one operation",
      "Tags only work on images",
      "Tag names must match route names"
    ],
    "correctIndex": 1,
    "explanation": "Tag-based invalidation groups related data across pages, avoiding path-by-path bookkeeping.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "What risk follows from caching a \"use cache\" result that depends on the current user?",
    "options": [
      "None, users share results safely",
      "The cache disables itself automatically",
      "One user’s data could be served to another if the key ignores identity",
      "Users must opt in per request"
    ],
    "correctIndex": 2,
    "explanation": "Shared caches demand keys and scopes that respect per-user variation, or private data leaks across visitors.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "What does calling revalidatePath actually do to cached content?",
    "options": [
      "Rebuilds every page immediately in the browser",
      "Deletes the route files",
      "Marks the target cache entries stale so the next request regenerates them",
      "Forces all users to hard-refresh"
    ],
    "correctIndex": 2,
    "explanation": "Invalidation is lazy: the expensive regeneration happens on the next visit, not inside the mutating request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "How do fetch-level and segment-level revalidation differ in scope?",
    "options": [
      "They are identical settings",
      "Segment revalidate only affects images",
      "Fetch revalidate only works at build",
      "Fetch next.revalidate ages one response; exported revalidate ages the whole route segment"
    ],
    "correctIndex": 3,
    "explanation": "Choosing the narrower scope avoids regenerating sibling data that did not change.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "What does revalidatePath(path, \"page\") scope to?",
    "options": [
      "The specific page at that path",
      "Every route in the application",
      "Only layouts below that path",
      "Only API route handlers"
    ],
    "correctIndex": 0,
    "explanation": "Page-scoped invalidation refreshes the leaf without discarding surrounding cached layouts unnecessarily.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Why verify a shared secret on a revalidation webhook endpoint?",
    "options": [
      "Validation is decorative",
      "Anyone who can call it could force regeneration or probe internal endpoints",
      "Webhooks are always trusted by Next.js",
      "Secrets improve cache hit rates"
    ],
    "correctIndex": 1,
    "explanation": "Unauthenticated invalidation is a denial-of-service and integrity risk, so webhooks must be authenticated like other admin actions.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "What does stale-while-revalidate behaviour mean for ISR visitors after expiry?",
    "options": [
      "The first stale request blocks until regeneration finishes",
      "All visitors see a loading page",
      "Stale content serves instantly while regeneration happens in the background",
      "The route returns 404 until rebuilt"
    ],
    "correctIndex": 2,
    "explanation": "Serving stale content protects latency, accepting a brief window where the previous version shows.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "How do tags improve on path-only invalidation for shared data?",
    "options": [
      "Tags replace authentication",
      "Tags only label HTML files",
      "Tags disable time-based expiry",
      "Tags group data reused across many pages into one invalidation target"
    ],
    "correctIndex": 3,
    "explanation": "Shared widgets render on many routes, so grouping by data rather than path matches the dependency structure.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "When should an action call router.refresh in addition to server revalidation for the user to see changes?",
    "options": [
      "When the current client route payload is cached and must be re-requested",
      "Never; server invalidation updates open clients automatically",
      "Only after editing CSS",
      "Only for Pages Router pages"
    ],
    "correctIndex": 0,
    "explanation": "Server freshness does not rewrite an already-mounted client tree, so an explicit refresh fetches the new payload.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "navigating"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "What does revalidatePath with a dynamic template such as /blog/[slug] do with type \"page\"?",
    "options": [
      "Invalidates only a literal URL containing brackets",
      "Regenerates all matching generated blog pages",
      "Deletes the dynamic segment",
      "Only affects the home page"
    ],
    "correctIndex": 1,
    "explanation": "Templates match the family of generated pages, which is how one call refreshes every post.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Which pattern keeps a mutation and its visible result consistent?",
    "options": [
      "Mutate and rely on browsers to refetch",
      "Mutate only in client state",
      "Mutate, then revalidate the affected path or tag",
      "Mutate after rendering"
    ],
    "correctIndex": 2,
    "explanation": "Invalidating reads that depend on the write closes the stale-read window immediately after mutation.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Does on-demand revalidation remove the need for time-based revalidation?",
    "options": [
      "Yes, tags make timers obsolete",
      "Timers only exist in Pages Router",
      "On-demand calls happen automatically on a schedule",
      "No; timers cover changes that happen outside your mutations, tags cover yours"
    ],
    "correctIndex": 3,
    "explanation": "External edits need eventual expiry, while known writes can invalidate instantly; the two complement each other.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "What happens during static generation in Next.js?",
    "options": [
      "Pages render in each visitor’s browser",
      "Only JavaScript bundles are produced",
      "Routes are generated by the CDN at request time",
      "HTML is pre-rendered at build time and served to requests"
    ],
    "correctIndex": 3,
    "explanation": "Moving rendering to build time removes per-request work, which is why static pages scale cheaply behind a CDN.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Which condition keeps a route eligible for static generation?",
    "options": [
      "It depends only on build-time-known data and no per-request inputs",
      "It uses cookies for every visitor",
      "It contains a Client Component",
      "It is written in TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Static output must be identical potential for all visitors, so per-request variation forces dynamic rendering.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Can a statically generated page still be interactive?",
    "options": [
      "No, static means no JavaScript",
      "Yes, client components hydrate on a pre-rendered shell",
      "Only with a separate SPA",
      "Only before deployment"
    ],
    "correctIndex": 1,
    "explanation": "Generation describes where HTML comes from; hydration still wires client interactivity in the browser.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "What does output: \"export\" remove from a deployment?",
    "options": [
      "The need for HTML files",
      "Client components",
      "Server features such as on-demand ISR, dynamic route handlers and middleware behaviour",
      "Static generation itself"
    ],
    "correctIndex": 2,
    "explanation": "A pure static host cannot run server code, so features needing a Node server are unavailable in exports.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Why must next/image use unoptimized mode in a static export by default?",
    "options": [
      "Exports ban the Image component",
      "CDNs cannot serve images",
      "Static pages cannot reference remote files",
      "The optimizer needs a server at request time"
    ],
    "correctIndex": 3,
    "explanation": "On-demand resizing is server work, so exported sites either disable it or handle images themselves.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "images"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "How does static generation interact with personalization?",
    "options": [
      "Personal bits must be fetched or rendered client-side after the static shell arrives",
      "Personalised HTML is baked for everyone",
      "Static pages read cookies at build",
      "Each user gets a separate build"
    ],
    "correctIndex": 0,
    "explanation": "One shared shell plus client deltas is the standard hybrid for mostly-static pages.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "What does reading searchParams in a page do to its rendering mode?",
    "options": [
      "Nothing; query strings are build-time known",
      "It opts the route into dynamic rendering because values arrive per request",
      "It makes the route a Client Component automatically",
      "It requires output export"
    ],
    "correctIndex": 1,
    "explanation": "Query-dependent output cannot be fully known at build, so each request supplies its own values.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "navigating"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Why does force-static exist alongside automatic detection?",
    "options": [
      "To disable all caching",
      "To convert pages to client components",
      "To assert static intent, caching fetches and treating dynamic APIs accordingly",
      "To skip TypeScript checks"
    ],
    "correctIndex": 2,
    "explanation": "Explicit static intent stabilises routes whose data should be frozen at build even if APIs are touched.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Where is the output of output: \"export\" written?",
    "options": [
      "Into .next for a server",
      "Into public/ alongside source assets",
      "Into node_modules",
      "Into out/ as deployable static files"
    ],
    "correctIndex": 3,
    "explanation": "The out folder is the hand-off artifact a static host serves directly.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "What happens to build count for generateStaticParams returning 1,000 slugs?",
    "options": [
      "1,000 pre-rendered pages produced at build",
      "One shared page for all slugs",
      "Pages generate only in the browser",
      "The build fails until slugs are paginated"
    ],
    "correctIndex": 0,
    "explanation": "Enumeration is literal: every combination becomes a generated route, so catalogue size drives build time.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "What defines Incremental Static Regeneration?",
    "options": [
      "Static pages that regenerate in the background after expiry or on demand, without a full rebuild",
      "Rebuilding the whole site on every request",
      "Client-side rendering of prebuilt JSON",
      "Deploying a new build per content edit"
    ],
    "correctIndex": 0,
    "explanation": "Incremental regeneration updates individual stale routes as needed, avoiding both constant rebuilding and forever-stale output.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "static-generation"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "What does exporting revalidate = false mean for a route?",
    "options": [
      "It regenerates every second",
      "It never expires by time; content changes only via rebuild or on-demand invalidation",
      "It disables the route",
      "It forces client rendering"
    ],
    "correctIndex": 1,
    "explanation": "False opts out of timed expiry while leaving deliberate invalidation available.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "What does revalidate = 0 signal for a segment?",
    "options": [
      "Freeze it at build forever",
      "Regenerate only on Tuesdays",
      "Opt out of static caching so rendering is dynamic",
      "Use the Router Cache only"
    ],
    "correctIndex": 2,
    "explanation": "Zero disables the stale window, making each request render fresh server output.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Which deployment types support ISR?",
    "options": [
      "Pure static exports on file-only hosts",
      "Browser-only deployments",
      "Any host with no runtime at all",
      "Server-capable deployments that can regenerate and cache routes"
    ],
    "correctIndex": 3,
    "explanation": "Regeneration is server work triggered after deployment, so a runtime must exist beyond static files.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "deployment"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "How do on-demand and time-based ISR triggers relate?",
    "options": [
      "Timers catch external drift; tags and paths invalidate known changes instantly",
      "On-demand replaces the need to ever set a timer",
      "On-demand works only by rebuilding",
      "Timers fire webhooks to the CMS"
    ],
    "correctIndex": 0,
    "explanation": "Layering both covers changes you know about and changes you learn about only by polling expiry.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Can a dynamic value first seen after deploy become ISR-cached?",
    "options": [
      "No, unseen values 404 until redeploy",
      "Yes, on-demand generation creates and then expires it like other ISR pages",
      "Only with output export",
      "Only if it matches a static sibling"
    ],
    "correctIndex": 1,
    "explanation": "Lazy generation plus expiry applies the same lifecycle to late-arriving routes.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "dynamic-routes"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Is the visitor who triggers background regeneration guaranteed fresh content?",
    "options": [
      "Yes, regeneration blocks the response",
      "They always receive a loading shell",
      "No, that visitor typically receives the stale copy while regeneration runs",
      "They receive a 503 retry page"
    ],
    "correctIndex": 2,
    "explanation": "Latency protection is the point of stale serving; freshness applies to subsequent requests.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Why prefer a long revalidate interval for a slowly changing catalogue?",
    "options": [
      "Longer intervals always mean fresher data",
      "It disables fetch caching",
      "It forces full rebuilds hourly",
      "It balances near-static serving cost against acceptable staleness"
    ],
    "correctIndex": 3,
    "explanation": "Interval choice is a freshness budget: rare changes need only rare regeneration.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "What happens at the exact expiry second to concurrent visitors?",
    "options": [
      "Most continue serving stale while one regeneration proceeds in the background",
      "All block on one rebuild lock visibly",
      "The route briefly 404s",
      "Visitors are redirected to build output"
    ],
    "correctIndex": 0,
    "explanation": "Background regeneration decouples the refresh from user-facing responses.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "caching"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "How does ISR differ from SSR?",
    "options": [
      "ISR renders per request always",
      "ISR serves pre-generated pages and refreshes them periodically or on demand",
      "SSR cannot use a cache",
      "ISR runs only in the browser"
    ],
    "correctIndex": 1,
    "explanation": "Both are server models, but ISR amortizes renders across many requests within its freshness window.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "static-generation"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "What does streaming send to the browser for an App Router page?",
    "options": [
      "Nothing until every component finishes",
      "An initial shell followed by chunks as suspended parts resolve",
      "Only JavaScript bundles",
      "A completed document in one packet always"
    ],
    "correctIndex": 1,
    "explanation": "Progressive delivery paints the known shell early and patches slow regions later, improving perceived speed.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "server-components"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "How does loading.tsx relate to Suspense?",
    "options": [
      "It replaces React entirely",
      "It only works in Pages Router",
      "It automatically wraps the segment page in a Suspense boundary with that UI as fallback",
      "It disables streaming"
    ],
    "correctIndex": 2,
    "explanation": "The file convention is declarative Suspense wiring scoped to the segment’s page content.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Why place Suspense boundaries close to slow components?",
    "options": [
      "To make fetches start later",
      "To cache the fallback",
      "Because layouts forbid boundaries",
      "So only the slow region falls back while fast siblings render immediately"
    ],
    "correctIndex": 3,
    "explanation": "Boundary granularity is the control for how much of the page waits on the slowest data.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "What does streaming improve if total data latency is unchanged?",
    "options": [
      "Time to first byte and perceived progress, not total completion time",
      "Nothing measurable for users",
      "Database query speed",
      "Bundle size"
    ],
    "correctIndex": 0,
    "explanation": "Early paint changes experience and metrics like FCP even when the last byte arrives at the same moment.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "What is Partial Prerendering in streaming terms?",
    "options": [
      "Rendering every route client-side",
      "Prerendering the static shell and streaming dynamic holes around it",
      "Disabling the server cache",
      "Exporting to static files"
    ],
    "correctIndex": 1,
    "explanation": "The shell is served instantly from cache while personalised or slow holes fill in per request.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "What happens when a streamed component throws after the shell was sent?",
    "options": [
      "The whole document aborts with no recovery",
      "The browser reloads automatically",
      "The nearest error boundary’s streamed replacement handles that region",
      "Headers already sent make errors impossible"
    ],
    "correctIndex": 2,
    "explanation": "Boundaries are also streamed, so failures localise instead of invalidating flushed content.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Why does a slow root layout block streaming of the page below it?",
    "options": [
      "Layouts always stream first",
      "Suspense cannot wrap layouts",
      "Pages bypass layouts",
      "Content nested inside an awaited layout cannot render until the layout resolves"
    ],
    "correctIndex": 3,
    "explanation": "Ancestors render before descendants, so slow shared chrome delays everything unless the slow part gets its own boundary inside.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "layouts"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Can a Suspense fallback itself be a Server Component subtree?",
    "options": [
      "Yes, fallback UI renders like other server content",
      "No, fallbacks must be strings",
      "Only in Pages Router",
      "Only after hydration"
    ],
    "correctIndex": 0,
    "explanation": "Fallbacks are ordinary React elements produced during the same server render as the shell.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "server-components"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "What does streaming require from the transport and server timing?",
    "options": [
      "WebSockets for every page",
      "Chunked responses flushed while rendering continues",
      "HTTP/1 only",
      "Client polling for completion"
    ],
    "correctIndex": 1,
    "explanation": "Flushable chunked delivery is what turns concurrent rendering into progressive paint.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "When is a loading.tsx fallback shown during soft navigation?",
    "options": [
      "Only after the new page fully loads",
      "Never on soft navigation",
      "Immediately for the target segment while its page streams",
      "Only on browser back"
    ],
    "correctIndex": 2,
    "explanation": "Instant loading states are the point of the convention for client transitions.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "What environment does the Edge Runtime provide?",
    "options": [
      "A full Node.js process per route",
      "A browser tab on the server",
      "Web-standard APIs in lightweight isolates close to users",
      "Only static file serving"
    ],
    "correctIndex": 2,
    "explanation": "Isolates start fast and run near visitors, trading Node API breadth for latency.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Which limitation is characteristic of Edge Runtime code?",
    "options": [
      "No access to fetch or Request objects",
      "Async functions are forbidden",
      "Streaming responses are impossible",
      "Node.js built-ins such as fs are unavailable or restricted"
    ],
    "correctIndex": 3,
    "explanation": "The Web-standards surface deliberately excludes most Node APIs, shaping which work belongs at the edge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "How is a route opted into the Edge Runtime?",
    "options": [
      "By exporting runtime = \"edge\" from the route segment",
      "By naming the file edge.ts",
      "By adding a query parameter",
      "By moving it into public"
    ],
    "correctIndex": 0,
    "explanation": "Segment config selects the runtime for that route’s handlers and rendering.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "Why run redirects and header rewrites at the edge?",
    "options": [
      "They need a database connection",
      "They benefit from proximity to users with minimal cold-start cost",
      "They must render React on the client",
      "They require long-lived processes"
    ],
    "correctIndex": 1,
    "explanation": "Lightweight request shaping is the edge sweet spot, avoiding origin round trips.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "What isolation property affects global variables at the edge?",
    "options": [
      "Globals reliably persist across all users",
      "Globals are stored in cookies",
      "Isolates are short-lived and shared state cannot be trusted between requests",
      "State is replicated to every region instantly"
    ],
    "correctIndex": 2,
    "explanation": "Ephemeral isolates make module-level caches unreliable for correctness across requests.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Which work usually belongs on the Node.js runtime instead of edge?",
    "options": [
      "Setting a redirect header",
      "Checking a JWT signature with Web Crypto",
      "Returning JSON from request params",
      "Reading files or using a TCP database driver"
    ],
    "correctIndex": 3,
    "explanation": "Filesystem and socket-based libraries need Node APIs the edge deliberately omits.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "What resource constraint surprises teams moving heavy code to edge?",
    "options": [
      "Limited CPU and memory suited to short, light work",
      "Unlimited CPU time per request",
      "No network egress allowed",
      "Bundles cannot import React"
    ],
    "correctIndex": 0,
    "explanation": "Edge isolates optimise startup and proximity, not long-running computation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Which APIs are native to the Edge Runtime model?",
    "options": [
      "node:fs and child_process",
      "fetch, URL, Headers and Web Crypto",
      "Express middleware",
      "React DOM server portals only"
    ],
    "correctIndex": 1,
    "explanation": "Standard Web APIs are the supported surface shared with browsers and workers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Why can edge cold starts beat a Node container for spiky traffic?",
    "options": [
      "Containers are banned at the edge",
      "Edge requests skip TLS",
      "Isolates spin up in milliseconds without booting a full process",
      "Node cannot autoscale"
    ],
    "correctIndex": 2,
    "explanation": "Lightweight isolation is engineered for bursty, latency-sensitive entry points.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "deployment"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "What must be checked before moving a Node route handler to edge?",
    "options": [
      "Only its export name",
      "Its CSS imports",
      "Its route folder depth",
      "Its dependencies for Node-only APIs and native modules"
    ],
    "correctIndex": 3,
    "explanation": "Dependency compatibility, not handler shape, is what usually blocks edge migration.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "What creates a Route Handler endpoint in the App Router?",
    "options": [
      "A component named api.tsx",
      "A page.tsx returning JSON strings",
      "A layout with export const GET",
      "A route.ts file exporting HTTP method functions"
    ],
    "correctIndex": 3,
    "explanation": "Method exports on route.ts are the endpoint contract, distinct from page rendering in the same tree.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Which HTTP methods can a Route Handler export?",
    "options": [
      "GET, POST, PUT, PATCH and DELETE among others",
      "Only GET and POST forever",
      "Only verbs starting with P",
      "Custom verbs require middleware"
    ],
    "correctIndex": 0,
    "explanation": "Each uppercase method export maps to that verb, giving full REST surface per segment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "How does a dynamic Route Handler receive segment values?",
    "options": [
      "From a global router singleton",
      "Through the second context argument’s awaited params",
      "Only from query strings",
      "From cookies automatically"
    ],
    "correctIndex": 1,
    "explanation": "Handlers share the segment params model with pages, delivered via their context parameter.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "dynamic-routes",
      "typescript"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "What do NextRequest and NextResponse add over web primitives?",
    "options": [
      "Browser DOM access",
      "Automatic database clients",
      "Parsed nextUrl helpers and cookie convenience on the web types",
      "Client rendering"
    ],
    "correctIndex": 2,
    "explanation": "Extensions ease URL and cookie handling while handlers remain standard server code.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "headers",
      "cookies"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "When can a GET Route Handler be statically cached?",
    "options": [
      "Never; handlers are always dynamic",
      "Only in Pages Router",
      "Only with force-static segment config",
      "When it uses no dynamic APIs such as headers or cookies"
    ],
    "correctIndex": 3,
    "explanation": "Cache eligibility follows the same dynamic-API rules as pages, evaluated per handler.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Why do handlers make natural homes for secrets and database writes?",
    "options": [
      "They run on the server with full environment access",
      "They execute in every visitor’s browser",
      "They are served from public",
      "They skip authentication"
    ],
    "correctIndex": 0,
    "explanation": "Server execution is what keeps credentials and privileged operations off the client.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "environment-variables"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "How does a Route Handler differ from proxy middleware in control flow?",
    "options": [
      "Handlers continue to the next route automatically",
      "Handlers return the final response for their segment",
      "Middleware renders pages",
      "Handlers only run before routing"
    ],
    "correctIndex": 1,
    "explanation": "Termination versus interception is the distinction: handlers answer, proxies decide whether to proceed.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "middleware"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "What response types may a Route Handler return?",
    "options": [
      "Only React elements",
      "Only redirects",
      "Web Response objects including JSON, text and streams",
      "Only files from public"
    ],
    "correctIndex": 2,
    "explanation": "Handlers are HTTP endpoints first, so standard Response construction covers their outputs.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Why can route.ts not coexist with page.tsx in the same segment?",
    "options": [
      "File size limits",
      "TypeScript forbids JSON pages",
      "Layouts reject handlers",
      "One segment cannot be both an endpoint and a rendered page"
    ],
    "correctIndex": 3,
    "explanation": "The terminal contract conflict forces a choice between UI and raw responses per segment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "What happens to a request whose method has no exported handler?",
    "options": [
      "Next.js responds 405 Method Not Allowed for that route",
      "It falls through to page.tsx",
      "It is rewritten to GET",
      "The nearest layout renders"
    ],
    "correctIndex": 0,
    "explanation": "Missing method exports are explicit, so unsupported verbs are rejected rather than guessed.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "What is the handler signature for a Pages Router API route?",
    "options": [
      "A default-exported function receiving req and res",
      "Named GET and POST exports",
      "A React component receiving props",
      "A Server Action with formData"
    ],
    "correctIndex": 0,
    "explanation": "One function handles every method for that file, so method branching happens inside the handler.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "What does req.query contain in a Pages API route?",
    "options": [
      "Only dynamic segment values",
      "Dynamic segment values merged with the URL query string",
      "Headers parsed as objects",
      "The request body only"
    ],
    "correctIndex": 1,
    "explanation": "Merging both sources is convenient but means collisions between segment and query keys need care.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "How does a Pages API handler send a JSON response with a custom status?",
    "options": [
      "return Response.json(data, { status })",
      "By rendering a page component",
      "res.status(code).json(data)",
      "By throwing an object"
    ],
    "correctIndex": 2,
    "explanation": "The res helper chain is the Pages Router idiom, unlike returning web Responses in handlers.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "What does Pages API body parsing depend on?",
    "options": [
      "A client-side fetch header only",
      "The file extension of the handler",
      "Nothing; bodies arrive pre-parsed always",
      "The request content type, unless bodyParser is configured off"
    ],
    "correctIndex": 3,
    "explanation": "Disabling the parser exposes the raw stream for cases like webhook signature verification.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Can a Pages API route render React components as its response?",
    "options": [
      "No, it returns HTTP data through res helpers",
      "Yes, JSX is the normal output",
      "Only error pages",
      "Only with _app wrappers"
    ],
    "correctIndex": 0,
    "explanation": "API files are endpoints, not pages, so output is data-oriented responses.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "How does a catch-all Pages API file expose trailing segments?",
    "options": [
      "As req.params array",
      "As an array in req.query under the catch-all name",
      "Only the first segment",
      "Not at all; query excludes them"
    ],
    "correctIndex": 1,
    "explanation": "pages/api/docs/[...slug].ts publicises the remainder through the same merged query object.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "catch-all-routes"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "How are cookies commonly set from a Pages API handler?",
    "options": [
      "Through a React cookie hook",
      "In localStorage from the server",
      "By setting a Set-Cookie header on res",
      "As required route.ts exports"
    ],
    "correctIndex": 2,
    "explanation": "Manual header control is the Pages idiom before NextResponse helpers existed.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "cookies",
      "headers"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "What config export customises a Pages API route’s parser behaviour?",
    "options": [
      "export const metadata",
      "export const runtime = \"edge\" only",
      "export const dynamicParams",
      "export const config = { api: { bodyParser: false } }"
    ],
    "correctIndex": 3,
    "explanation": "Route config is the documented escape hatch for raw-body or size-sensitive endpoints.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "configuration"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Why is method handling explicit in Pages API routes?",
    "options": [
      "A single handler receives all verbs, so branching and 405s are the developer’s job",
      "The framework rejects unknown methods automatically",
      "Methods map to separate files",
      "GET handlers also answer PUT"
    ],
    "correctIndex": 0,
    "explanation": "Unlike named method exports, the default-function shape puts verb dispatch squarely in user code.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "How does migrating a Pages API file to a Route Handler change its shape?",
    "options": [
      "The handler becomes a Client Component",
      "Files move from pages/api to app segments exporting method functions",
      "req and res helpers are kept identically",
      "Dynamic segments stop working"
    ],
    "correctIndex": 1,
    "explanation": "Migration is a contract translation from one function plus helpers to named exports returning Responses.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "What happens when client code imports a Server Action?",
    "options": [
      "The server function is copied into the browser bundle",
      "The import becomes a remote reference invoked over the network",
      "The client file becomes a server file",
      "The function is inlined as a plain callback"
    ],
    "correctIndex": 1,
    "explanation": "Actions cross as invocable references, which is why their implementations stay secret on the server.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "What can an inline \"use server\" function inside a Server Component capture?",
    "options": [
      "Browser DOM nodes",
      "Client component state hooks",
      "Server-scope variables such as props and the current user id",
      "LocalStorage values"
    ],
    "correctIndex": 2,
    "explanation": "Closures form on the server, so bound context like an entity id is available without round-tripping it through the client.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "How are extra arguments supplied to a form action for a specific row?",
    "options": [
      "Through a global registry",
      "By reading row data from the URL only",
      "By exporting one action per row",
      "By binding arguments with action.bind(null, id) before passing it down"
    ],
    "correctIndex": 3,
    "explanation": "Binding presets leading arguments so each row’s form posts its own identity.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "What does useOptimistic pair with Server Actions to achieve?",
    "options": [
      "Immediate UI updates that roll back if the action fails or reconciles",
      "Automatic database transactions",
      "Server-side caching",
      "Form validation on the server only"
    ],
    "correctIndex": 0,
    "explanation": "Optimism is a client-UX layer over the action’s eventual authoritative result.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "How do redirect and notFound behave inside a Server Action?",
    "options": [
      "They are ignored silently",
      "They throw control-flow signals handled by the framework as navigation",
      "They return JSX elements",
      "They set client state"
    ],
    "correctIndex": 1,
    "explanation": "Actions share the server navigation primitives, aborting execution with the intended response.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "redirects-rewrites"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Which values may a Server Action return to its client caller?",
    "options": [
      "Database connections",
      "DOM elements",
      "Serializable data or validation state",
      "Open file handles"
    ],
    "correctIndex": 2,
    "explanation": "Return values cross the wire like props, constraining actions to plain-data results.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "What does progressive enhancement give a Server Action form with JavaScript disabled?",
    "options": [
      "Nothing; forms cannot submit",
      "A client-side reload loop",
      "Automatic conversion to GET",
      "A native POST to the action endpoint that still mutates and responds"
    ],
    "correctIndex": 3,
    "explanation": "Form actions are real HTTP posts, so no-JS flows remain functional albeit less fluid.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Which exports are valid from a \"use server\" module?",
    "options": [
      "Async functions only, which become action references",
      "Mixed constants and components",
      "Any synchronous helpers",
      "React components"
    ],
    "correctIndex": 0,
    "explanation": "The module-wide directive converts async functions to endpoints; other exports would have no wire representation.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Why must every Server Action perform its own authorisation check?",
    "options": [
      "Because actions inherit the caller’s page permissions harmlessly",
      "Because any client can invoke the endpoint directly, bypassing UI restrictions",
      "To satisfy TypeScript",
      "Because actions run in the browser"
    ],
    "correctIndex": 1,
    "explanation": "UI gating is presentation, while the endpoint is the trust boundary and must verify ownership itself.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "How does useTransition help around a slow Server Action call?",
    "options": [
      "It caches the action result",
      "It authorises the request",
      "It exposes a pending flag while keeping the UI responsive",
      "It converts it to a GET"
    ],
    "correctIndex": 2,
    "explanation": "Transitions mark non-urgent server work so the current screen stays interactive during the round trip.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "When does proxy code execute relative to rendering a matched route?",
    "options": [
      "After the page finishes rendering",
      "Only during builds",
      "Before the request is completed, allowing it to redirect, rewrite or tag headers",
      "Only inside Client Components"
    ],
    "correctIndex": 2,
    "explanation": "Pre-route execution is the entire value: decisions happen before expensive rendering or data work.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "What does the matcher config control?",
    "options": [
      "Which routes fetch data",
      "Image sizes generated",
      "Cache tag names",
      "Which request paths the proxy runs for at all"
    ],
    "correctIndex": 3,
    "explanation": "Scoping matchers keeps per-request overhead off routes that never need interception.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "configuration"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "What replaced the middleware.ts convention in current Next.js?",
    "options": [
      "A proxy.ts file exporting a proxy function",
      "A route handler in app/api",
      "A layout-level guard",
      "Build-time redirects only"
    ],
    "correctIndex": 0,
    "explanation": "Renaming clarifies that the file intercepts and proxies requests rather than acting like Express middleware.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "How can proxy pass information to downstream server code on the same request?",
    "options": [
      "Through localStorage",
      "By setting request headers on NextResponse.next",
      "Through the URL hash",
      "By mutating the incoming request object directly"
    ],
    "correctIndex": 1,
    "explanation": "Overwritten request headers are the sanctioned channel from proxy into pages and handlers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Why keep proxy logic lightweight?",
    "options": [
      "Because it runs in browsers",
      "To save TypeScript errors",
      "Because it runs on matched requests broadly, so heavy work multiplies latency",
      "Because routes cache its results"
    ],
    "correctIndex": 2,
    "explanation": "A slow gate taxes every visitor before any page benefit, so heavy work belongs in routes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Which header sources commonly drive proxy locale or region decisions?",
    "options": [
      "Only CSS classes",
      "Image alt text",
      "Database row ids",
      "Accept-Language and forwarded host or region headers"
    ],
    "correctIndex": 3,
    "explanation": "Request metadata available before routing is what proxy decisions are built from.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Why exclude _next/static and image paths in a typical matcher?",
    "options": [
      "Proxy overhead is pointless for assets that need no routing decision",
      "Static assets cannot be served then",
      "Matchers require exclusions to parse",
      "Images must bypass authentication headers"
    ],
    "correctIndex": 0,
    "explanation": "Negative lookaheads cut the gate from traffic that never needs gating.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "What can proxy do with the response beyond passing through?",
    "options": [
      "Only log requests",
      "Redirect, rewrite, set cookies and add response headers",
      "Render Client Components",
      "Export static pages"
    ],
    "correctIndex": 1,
    "explanation": "Returning crafted responses is the interception toolkit for auth, i18n and hardening.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers",
      "cookies"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "How does a proxy rewrite differ visually from its redirect?",
    "options": [
      "Nothing changes for the user either way",
      "Redirects hide the destination host",
      "Rewrite keeps the visible URL; redirect changes it",
      "Rewrites always fail in production"
    ],
    "correctIndex": 2,
    "explanation": "Choosing between them is choosing whether the address bar tells the truth about the destination.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Why scope matchers narrowly for database-backed session checks?",
    "options": [
      "Matchers improve query plans",
      "Databases require matcher syntax",
      "Unmatched routes lose their cookies",
      "Every matched request pays the check, so broad patterns tax unrelated routes"
    ],
    "correctIndex": 3,
    "explanation": "Session lookups are per-request costs that should only gate the areas needing protection.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "cookies"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "What does passing a function to a form’s action attribute enable in Next.js?",
    "options": [
      "A plain GET navigation with query params",
      "Client-only validation without a server call",
      "Automatic file storage",
      "A Server Action invocation receiving FormData on submit"
    ],
    "correctIndex": 3,
    "explanation": "Function actions turn native submissions into server action posts while keeping progressive enhancement.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Which FormData operations retrieve submitted fields by input name?",
    "options": [
      "get for one value, getAll for repeated names, and entries for iteration",
      "Only direct property access formData.title",
      "input.value on the server",
      "cookies() fragments"
    ],
    "correctIndex": 0,
    "explanation": "Name-keyed reads mirror the HTML form contract, including multi-value groups.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Why is server-side validation required even with polished client validation?",
    "options": [
      "Client validation is banned",
      "Direct requests can bypass the browser entirely, so the endpoint must re-check",
      "Servers validate faster",
      "Forms serialize validation state automatically"
    ],
    "correctIndex": 1,
    "explanation": "Any endpoint reachable by a browser is reachable by a script, making server checks the authoritative layer.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "What is the useActionState action signature?",
    "options": [
      "(formData) => result only",
      "() => void with side effects",
      "(prevState, formData) => newState",
      "(event) => props"
    ],
    "correctIndex": 2,
    "explanation": "Previous state threading lets consecutive submissions accumulate errors or drafts coherently.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Where must a component using useFormStatus sit to observe a form?",
    "options": [
      "Anywhere in the same page",
      "In the server layout above it",
      "In a route handler",
      "As a descendant client component inside that form"
    ],
    "correctIndex": 3,
    "explanation": "Form status is scoped by form nesting, which is why submit buttons are extracted as children.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Why prefer uncontrolled inputs with defaultValue in server-action forms?",
    "options": [
      "They avoid per-keystroke client re-renders and work before hydration",
      "Controlled inputs are unsupported",
      "They encrypt submitted values",
      "They make FormData unnecessary"
    ],
    "correctIndex": 0,
    "explanation": "Native form state is enough until submission, keeping typing cheap and no-JS flows intact.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "How should a hidden input carrying a record id be treated by the action?",
    "options": [
      "As fully trusted identity proof",
      "As user-supplied data to validate ownership against",
      "As a server-only value automatically",
      "As ignored metadata"
    ],
    "correctIndex": 1,
    "explanation": "Hidden fields are visible in markup and editable in transit, so ownership checks stay mandatory.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "What does formData.get return for a file input with a chosen file?",
    "options": [
      "A string path on the server disk",
      "undefined always",
      "A File object with name, type and bytes to validate and store",
      "A base64 cookie"
    ],
    "correctIndex": 2,
    "explanation": "File inputs surface as File entries the action must validate before persisting anywhere.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "What happens to name/value pairs from two submit buttons in one form?",
    "options": [
      "Only the first button is submitted always",
      "Both buttons always submit",
      "Button values require JavaScript",
      "Only the clicked button’s name and value are included"
    ],
    "correctIndex": 3,
    "explanation": "Submitter identity is part of native form encoding and distinguishes intents like save versus delete.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Why prefer a plain HTML form for a search box over a Server Action?",
    "options": [
      "A GET form navigates with a shareable query URL natively",
      "Actions cannot receive text",
      "Search must be client-only",
      "Actions cannot return results"
    ],
    "correctIndex": 0,
    "explanation": "Matching the form method to the job, navigation versus mutation, keeps URLs bookmarkable where it matters.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "navigating"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "How is the cookie store accessed in App Router server code?",
    "options": [
      "By awaiting cookies() from next/headers",
      "Synchronously from window.document",
      "Through useCookies in a server component",
      "As a route.ts export"
    ],
    "correctIndex": 0,
    "explanation": "The async headers API is the server-side doorway, returning a store over the request cookies.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "headers"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Where may cookies().set be called with effect?",
    "options": [
      "Directly during a Server Component render",
      "In Route Handlers and Server Actions that produce responses",
      "In Client Components",
      "In layout files only"
    ],
    "correctIndex": 1,
    "explanation": "Setting cookies needs response control, which rendering a server component does not have.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers",
      "server-actions"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "What does httpOnly: true change about a cookie?",
    "options": [
      "It encrypts the value",
      "It expires instantly",
      "JavaScript cannot read it via document.cookie",
      "It is sent only over HTTPS"
    ],
    "correctIndex": 2,
    "explanation": "HttpOnly is the XSS-mitigation flag for session cookies, hiding them from page scripts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "Which option scopes a cookie to secure transport?",
    "options": [
      "sameSite: \"lax\"",
      "httpOnly: true",
      "path: \"/shop\"",
      "secure: true"
    ],
    "correctIndex": 3,
    "explanation": "Secure restricts transmission to HTTPS, complementing rather than replacing HttpOnly.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "What does reading cookies() in a page do to static rendering?",
    "options": [
      "It opts the route into dynamic rendering",
      "Nothing",
      "It caches the value at build",
      "It converts the page to a client component"
    ],
    "correctIndex": 0,
    "explanation": "Request-dependent inputs cannot be prerendered for all visitors at once.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "caching"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "How is a cookie reliably removed for browsers?",
    "options": [
      "By deleting the server-side store entry only",
      "By expiring it with matching name, path and domain, e.g. maxAge 0",
      "By setting an empty client variable",
      "By clearing the Router Cache"
    ],
    "correctIndex": 1,
    "explanation": "Browsers key cookies by name plus path/domain, so expiration must address the same identity.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "What does sameSite help mitigate?",
    "options": [
      "Slow DNS",
      "Image compression costs",
      "Cross-site request forgery by limiting cross-site sending",
      "Hydration mismatches"
    ],
    "correctIndex": 2,
    "explanation": "Site scoping restricts when browsers attach the cookie to cross-site requests.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "How does proxy code read and write cookies?",
    "options": [
      "Through document.cookie only",
      "It cannot touch cookies",
      "Only at build time",
      "Through request and response cookie helpers on the Next objects"
    ],
    "correctIndex": 3,
    "explanation": "Proxy runs server-side with wrapped request/response objects exposing cookie access.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "middleware"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Why are large auth payloads a poor fit for a single cookie?",
    "options": [
      "Browsers cap cookie size around 4KB per cookie alongside count limits",
      "Cookies are unencrypted text",
      "Cookies expire per minute",
      "Servers reject JSON cookies"
    ],
    "correctIndex": 0,
    "explanation": "Size and count ceilings shape session design toward small tokens or server-side sessions.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "What does cookies().get return for an absent name?",
    "options": [
      "An empty object",
      "undefined",
      "A thrown error",
      "The string \"null\""
    ],
    "correctIndex": 1,
    "explanation": "Optional semantics make absence checks natural before reading .value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "How are incoming request headers read in an App Router Server Component?",
    "options": [
      "From document.head links",
      "By awaiting headers() from next/headers",
      "Through usePathname",
      "From the cookies store only"
    ],
    "correctIndex": 1,
    "explanation": "The async headers API exposes request metadata to server rendering code.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "Why can a Server Component not set response headers directly?",
    "options": [
      "Headers are banned on servers",
      "Only layouts may set headers",
      "Rendering returns content, not response control; use config, proxy or a handler response",
      "Response headers must be static files"
    ],
    "correctIndex": 2,
    "explanation": "The right layer for header mutation is where a response is constructed or intercepted.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "What does headers() in next.config.js configure?",
    "options": [
      "Request headers read by pages",
      "Client fetch headers",
      "Image response formats",
      "Response headers applied to matching paths"
    ],
    "correctIndex": 3,
    "explanation": "Config headers are declarative response shaping per URL pattern.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "What rendering effect does reading headers() have on a page?",
    "options": [
      "It opts the route into dynamic rendering",
      "None whatsoever",
      "It makes it a Client Component",
      "It statically optimizes the route"
    ],
    "correctIndex": 0,
    "explanation": "Per-request metadata cannot be represented by one build-time payload.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Why trust x-forwarded-* headers only behind a known proxy?",
    "options": [
      "They are encrypted end-to-end",
      "Clients can spoof them when no trusted proxy overwrites them",
      "They only exist in development",
      "Browsers strip them always"
    ],
    "correctIndex": 1,
    "explanation": "Forwarded metadata is meaningful only when the infrastructure is the one appending it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "deployment"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "How do Route Handlers access headers without next/headers?",
    "options": [
      "They cannot",
      "Via document.cookie",
      "Through request.headers on the web Request",
      "Only from config headers()"
    ],
    "correctIndex": 2,
    "explanation": "Handlers receive the raw request, so standard header reads apply directly.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "What kind of object does headers() return?",
    "options": [
      "A plain mutable object",
      "The response object",
      "A promise of cookies",
      "A read-only Headers-like object for incoming request headers"
    ],
    "correctIndex": 3,
    "explanation": "Read-only access protects the incoming request from accidental mutation during render.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Which response headers are commonly set centrally via config or proxy?",
    "options": [
      "Cache-Control and security headers such as X-Content-Type-Options",
      "Set-Cookie for every visitor identically",
      "Content-Length for streamed pages",
      "Location without a redirect"
    ],
    "correctIndex": 0,
    "explanation": "Central header policies avoid repeating caching and hardening per route handler.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration",
      "middleware"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "How does content negotiation use request headers?",
    "options": [
      "By inspecting image alt text",
      "By reading Accept-Language to choose locale content",
      "By hashing cookies",
      "By disabling static generation globally"
    ],
    "correctIndex": 1,
    "explanation": "Client capability headers let one endpoint serve variants appropriate to the request.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "What does h.get(name) return when the header is absent?",
    "options": [
      "An empty string",
      "The string \"undefined\"",
      "null",
      "A thrown error"
    ],
    "correctIndex": 2,
    "explanation": "Web Headers semantics return null for missing names, which callers should handle.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "How does metadata merge across nested segments?",
    "options": [
      "Only the root metadata survives",
      "Child metadata replaces every ancestor field wholesale",
      "Fields cascade, with nearer segments overriding or extending ancestors",
      "Merging is alphabetical by file name"
    ],
    "correctIndex": 2,
    "explanation": "Segment inheritance lets layouts set defaults while pages refine specific fields.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "What can generateMetadata receive besides route params?",
    "options": [
      "Browser local storage",
      "Client component state",
      "Only static strings",
      "The parent resolved metadata via its second argument"
    ],
    "correctIndex": 3,
    "explanation": "Access to parent metadata enables consistent titles built from ancestor context.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Why set metadataBase for a site using relative social image paths?",
    "options": [
      "So relative OG URLs resolve to absolute URLs crawlers require",
      "To compress images",
      "To enable static generation",
      "To add a sitemap automatically"
    ],
    "correctIndex": 0,
    "explanation": "Share scrapers need absolute URLs, and metadataBase supplies the origin for resolution.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Which metadata fields declare canonical and alternate-language URLs?",
    "options": [
      "openGraph.type and title",
      "alternates.canonical and alternates.languages",
      "icons.shortcut",
      "robots.index"
    ],
    "correctIndex": 1,
    "explanation": "The alternates block is the structured place for canonicalisation signals.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "How is viewport configuration exported in current App Router?",
    "options": [
      "Inside the metadata object as viewport string",
      "Through a CSS media query only",
      "As a separate viewport export for width and theme-color",
      "In _document head tags"
    ],
    "correctIndex": 2,
    "explanation": "Viewport concerns were split from metadata so each concern has a typed home.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "What does robots metadata control?",
    "options": [
      "Image optimizer directives",
      "Route handler caching",
      "Font display",
      "Search crawler indexing instructions such as index and follow"
    ],
    "correctIndex": 3,
    "explanation": "Robots fields translate to meta directives crawlers honour for a segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "How can multiple social images be generated for one segment?",
    "options": [
      "With generateImageMetadata returning several image descriptors for the convention file",
      "By repeating openGraph.images strings only",
      "By CSS backgrounds",
      "Through public folder naming"
    ],
    "correctIndex": 0,
    "explanation": "The image convention scales from one static asset to multiple generated variants.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "What happens when a page sets only title in metadata under a layout with a description?",
    "options": [
      "The whole layout metadata is discarded",
      "Title overrides while inherited description remains",
      "Both parent values always win",
      "The page becomes unindexed"
    ],
    "correctIndex": 1,
    "explanation": "Merge is field-wise, which is why layouts make durable defaults.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Where do favicon and icon declarations come from in the App Router?",
    "options": [
      "Only manual head links in _document",
      "CSS @font-face rules",
      "Icon metadata fields and file conventions such as favicon.ico or icon files",
      "Route handler responses"
    ],
    "correctIndex": 2,
    "explanation": "File conventions cover the common icons without hand-writing link tags.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "project-structure"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Why memoize data shared by a page and its generateMetadata?",
    "options": [
      "Metadata cannot fetch",
      "Pages and metadata run in different processes always",
      "Fetching twice improves freshness",
      "React cache() prevents duplicate queries between metadata and rendering"
    ],
    "correctIndex": 3,
    "explanation": "Both consumers run in one render, so a cached helper keeps them consistent and cheap.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "How does next/image avoid layout shift for local or dimensioned images?",
    "options": [
      "It injects CSS after load",
      "It delays rendering until fonts load",
      "It crops every image to squares",
      "Known width and height reserve the correct aspect box before pixels arrive"
    ],
    "correctIndex": 3,
    "explanation": "Reserved geometry is the CLS defence, which is why dimensions are required for ordinary mode.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "What does the fill prop require of the parent element?",
    "options": [
      "The parent must be positioned so the image can fill its box",
      "Nothing; the image positions itself",
      "The parent must be a Client Component",
      "The parent needs fixed pixel dimensions in JS"
    ],
    "correctIndex": 0,
    "explanation": "Absolute filling resolves against the nearest positioned ancestor, defining the rendered size.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Which images should receive priority?",
    "options": [
      "Every image on the page",
      "Above-the-fold hero or LCP images, preloaded instead of lazily loaded",
      "Only images below the footer",
      "Only remote images"
    ],
    "correctIndex": 1,
    "explanation": "Priority spends early bandwidth where first paint depends on it, and wastes it elsewhere.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "When is blurDataURL required for placeholder=\"blur\"?",
    "options": [
      "For statically imported images",
      "Never",
      "For remote images where the optimizer cannot derive a blur hash automatically",
      "Only with fill mode"
    ],
    "correctIndex": 2,
    "explanation": "Static imports can generate the placeholder at build, while arbitrary remote URLs need one supplied.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "What does the quality prop trade off?",
    "options": [
      "Image dimensions against layout",
      "Alt text against file format",
      "Priority against lazy loading",
      "Compression artifacts against payload size"
    ],
    "correctIndex": 3,
    "explanation": "Lower quality shrinks files for gradients-tolerant content at visible fidelity cost.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Which fields can a remotePatterns entry constrain?",
    "options": [
      "Protocol, hostname, port, pathname and search",
      "Only the hostname",
      "Only file size",
      "Only the alt text"
    ],
    "correctIndex": 0,
    "explanation": "Granular patterns let teams allow a CDN subtree without opening arbitrary remote URLs.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Why is SVG blocked by default in next/image?",
    "options": [
      "SVG is unsupported in browsers",
      "Scripts inside SVG create XSS risk, so it needs explicit opt-in with sanitisation",
      "SVGs cannot be resized",
      "Layouts cannot contain vectors"
    ],
    "correctIndex": 1,
    "explanation": "Serving user SVG through the optimizer is a security decision, not merely a format one.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "What alt value marks an image decorative for assistive technology?",
    "options": [
      "Omitting alt entirely",
      "alt=\"image\"",
      "alt=\"\" with the image conveying no information",
      "alt=\"hero\" duplicated in text"
    ],
    "correctIndex": 2,
    "explanation": "Empty alt tells screen readers to skip purely decorative media while meaningful images get descriptions.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "How does the browser choose among srcset candidates for next/image?",
    "options": [
      "It always downloads the largest",
      "The server picks one permanently",
      "Candidates are chosen by file name",
      "Sizes plus viewport width and DPR guide selection of an appropriate candidate"
    ],
    "correctIndex": 3,
    "explanation": "Responsive hints tie generated widths to rendered size, avoiding oversized downloads on phones.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "What does loading=\"lazy\" as the default accomplish for below-fold images?",
    "options": [
      "It defers offscreen images until approached, saving initial bandwidth",
      "It blocks all rendering until loaded",
      "It disables optimization",
      "It preloads them urgently"
    ],
    "correctIndex": 0,
    "explanation": "Viewport-aware laziness matches network spend to what visitors actually see.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "How does next/font change font delivery compared with a Google Fonts CSS link?",
    "options": [
      "It self-hosts optimized font files from the app’s own origin at build time",
      "It still requests fonts from Google at runtime",
      "It converts fonts to images",
      "It disables font caching"
    ],
    "correctIndex": 0,
    "explanation": "Self-hosting removes a third-party request and privacy dependency while enabling subset optimizations.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Why specify subsets and weights on a Google font loader?",
    "options": [
      "To change the font’s family name",
      "To restrict generated files to the glyphs and styles the site actually uses",
      "To enable client components",
      "To bypass TLS for font files"
    ],
    "correctIndex": 1,
    "explanation": "Payload follows declared needs, so unused subsets and weights are never shipped.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "What is the difference between className and variable on a next/font result?",
    "options": [
      "They are synonyms",
      "variable downloads extra files",
      "className applies font-family directly; variable exposes a CSS custom property for composition",
      "className only works in Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "Choosing variable lets CSS and utility themes consume the generated family token.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Which local font format is preferred for delivery weight and support?",
    "options": [
      "EOT",
      "Raw TrueType only",
      "SVG fonts",
      "WOFF2"
    ],
    "correctIndex": 3,
    "explanation": "WOFF2 compresses best across modern browsers, so local setups normally ship it.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "What does adjustFontFallback do with its metric-matched fallback?",
    "options": [
      "Sizes the fallback face to match the webfont, reducing swap shift",
      "Removes system fonts",
      "Slows font loading deliberately",
      "Disables preload"
    ],
    "correctIndex": 0,
    "explanation": "Matching fallback metrics is a targeted CLS reduction for the swap period.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "What happens with display: \"optional\" on a webfont?",
    "options": [
      "Text stays invisible until any timeout",
      "Browsers may use the fallback for that view if the font is not ready promptly",
      "The font downloads twice",
      "Layout always blocks"
    ],
    "correctIndex": 1,
    "explanation": "Optional strategies accept fallback rendering to protect stability and speed on slow networks.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "Where should font loader calls live in a module?",
    "options": [
      "Inside every component render",
      "Inside route handlers",
      "At module scope so one loader instance is shared",
      "In CSS files"
    ],
    "correctIndex": 2,
    "explanation": "Stable top-level initialization avoids recreating font objects per render.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "What does a variable font weight range buy a site?",
    "options": [
      "Separate files per weight",
      "Loss of bold synthesis",
      "Mandatory client components",
      "One file serving every weight in the declared axis range"
    ],
    "correctIndex": 3,
    "explanation": "Variable axes collapse many static files into one flexible asset.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Which pages download a font used only in one layout subtree?",
    "options": [
      "Only routes that include that font loader’s styles",
      "Every page in the application",
      "Only the home page",
      "No pages; fonts load from CDN caches"
    ],
    "correctIndex": 0,
    "explanation": "Font delivery follows the components that reference it, keeping unused routes lean.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Why does preload default suit primary text fonts?",
    "options": [
      "It blocks parsing until fonts arrive",
      "It fetches critical font files early so first paint uses real glyphs sooner",
      "It disables fallback fonts",
      "It stores fonts in cookies"
    ],
    "correctIndex": 1,
    "explanation": "Early fetch aligns the common text path, while secondary fonts may opt out.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "What does next/script add over a plain script tag in JSX?",
    "options": [
      "It executes scripts during SSR render",
      "It schedules third-party code with strategies and dedupes by id",
      "It removes the need for src URLs",
      "It runs scripts inside React state"
    ],
    "correctIndex": 1,
    "explanation": "Managed loading order and deduplication are the component’s core value for external scripts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "When does the default Script strategy load relative to hydration?",
    "options": [
      "Before first paint always",
      "Only when the tab closes",
      "After the page becomes interactive, once hydration begins",
      "During static generation"
    ],
    "correctIndex": 2,
    "explanation": "afterInteractive balances visibility and competition with the app’s own critical JavaScript.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "What is the lazyOnload strategy for?",
    "options": [
      "Critical inline theme code",
      "Scripts needed before hydration",
      "Server-only SDK calls",
      "Non-essential third-party scripts deferred until browser idle"
    ],
    "correctIndex": 3,
    "explanation": "Idle-time loading keeps marketing and analytics tags out of the critical path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Where may beforeInteractive scripts be placed in the App Router?",
    "options": [
      "In the root layout so they inject into the initial HTML head",
      "Any page component",
      "Inside route handlers",
      "Only in error boundaries"
    ],
    "correctIndex": 0,
    "explanation": "Pre-hydration injection must happen at document level, which only the root layout controls.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Why does an inline Script require an id?",
    "options": [
      "Ids style the script",
      "The framework keys and dedupes inline content by id",
      "Ids encrypt inline code",
      "Browsers require ids on all scripts"
    ],
    "correctIndex": 1,
    "explanation": "Without a stable identity the component cannot tell the same inline script from a new one.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "Where may onLoad callbacks be used on Script?",
    "options": [
      "In Server Components directly",
      "Only in Pages Router documents",
      "In Client Components that render the Script",
      "Nowhere; callbacks are unsupported"
    ],
    "correctIndex": 2,
    "explanation": "Load callbacks are browser event handlers, so their host component must be client-side.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "How does Script handle the same id rendered twice?",
    "options": [
      "It injects the script twice",
      "It throws a duplicate-key error always",
      "It merges script bodies",
      "It dedupes so the identified script loads once"
    ],
    "correctIndex": 3,
    "explanation": "Id-based deduplication protects analytics-style tags from accidental double execution.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Which strategy fits a tiny theme-init snippet that must run before paint?",
    "options": [
      "beforeInteractive inline in the root layout",
      "lazyOnload",
      "afterInteractive",
      "No Script component"
    ],
    "correctIndex": 0,
    "explanation": "Avoiding a flash of wrong theme is precisely the pre-interactive use case restricted to root layouts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "css"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "What does onReady on Script signal beyond onLoad?",
    "options": [
      "Server rendering finished",
      "The script has loaded on client navigations and is ready to interact with",
      "The build completed",
      "Hydration succeeded globally"
    ],
    "correctIndex": 1,
    "explanation": "onReady covers repeat visits where onLoad semantics alone would miss ready state.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Why move analytics to lazyOnload on content pages?",
    "options": [
      "To guarantee execution before paint",
      "Because analytics requires idle callbacks",
      "To keep non-critical tracking off the critical rendering path",
      "To run it on a worker always"
    ],
    "correctIndex": 2,
    "explanation": "Deferring non-essential third parties protects LCP and interactivity budgets.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Where are truly global styles conventionally imported in the App Router?",
    "options": [
      "In every page separately",
      "Only inside Client Components",
      "In the root layout so they apply application-wide",
      "In next.config.js"
    ],
    "correctIndex": 2,
    "explanation": "One root import establishes the shared baseline, avoiding duplicated global rules per route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "What scoping guarantee do CSS Modules provide?",
    "options": [
      "Class names stay globally unique by convention",
      "Styles are inlined into JSX",
      "Modules disable the cascade",
      "Generated class names are scoped to the importing file"
    ],
    "correctIndex": 3,
    "explanation": "Hashed local names prevent collisions between components that reuse short class labels.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "What package enables Sass styles in a Next.js project?",
    "options": [
      "Installing sass lets .scss files compile",
      "The built-in sass compiler needs no dependency",
      "Tailwind replaces Sass entirely",
      "PostCSS alone compiles SCSS"
    ],
    "correctIndex": 0,
    "explanation": "Sass support is opt-in via its compiler package, then files follow normal import rules.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "How does Tailwind integrate with the App Router best practice described in docs?",
    "options": [
      "By link tags to a CDN build",
      "Through a global stylesheet imported by the root layout containing Tailwind directives",
      "Only in Pages Router _document",
      "Via inline style objects"
    ],
    "correctIndex": 1,
    "explanation": "One global entry feeds utility generation for the whole application tree.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "How can light and dark themes be expressed with CSS variables in Next.js globals?",
    "options": [
      "Only via JavaScript state",
      "Variables require CSS Modules hashes",
      "Define tokens on :root and override under a dark media query or class",
      "Themes need separate globals per page"
    ],
    "correctIndex": 2,
    "explanation": "Custom properties make token-level theming available to every component without duplicating rules.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Can global CSS be imported from a nested layout or component in the App Router?",
    "options": [
      "Never; builds reject it",
      "Only with use client",
      "Only in Pages Router",
      "Yes, though imported globals still affect the whole rendered output from that bundle"
    ],
    "correctIndex": 3,
    "explanation": "Flexibility exists, with root placement preferred for clarity and predictable ordering.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "How is third-party component CSS usually included?",
    "options": [
      "Imported from the package in the root layout or relevant component",
      "Copied into public and linked manually",
      "Embedded as inline style objects",
      "Fetched by next/image"
    ],
    "correctIndex": 0,
    "explanation": "Bundle imports keep vendor CSS versioned with the npm dependency itself.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "What does PostCSS with autoprefixer contribute in a Next.js style pipeline?",
    "options": [
      "Route generation",
      "Vendor prefixing and transforms for authored CSS",
      "Font subsetting",
      "Server rendering"
    ],
    "correctIndex": 1,
    "explanation": "Pipeline transforms handle browser-prefix chores authors should not hand-maintain.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "configuration"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "In what order do imported stylesheets generally apply when specificity ties?",
    "options": [
      "Alphabetical by filename always",
      "Random per request",
      "Source order of imports in the bundle cascade",
      "CSS Modules always lose"
    ],
    "correctIndex": 2,
    "explanation": "Cascade order is a deliberate tool, which is why import placement matters for overrides.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "Why isolate section-specific globals in a route-group layout?",
    "options": [
      "Globals cannot be scoped otherwise at all",
      "Groups make CSS client-only",
      "Root globals forbid sections",
      "To limit a section’s resets and vendor styles to its subtree bundle"
    ],
    "correctIndex": 3,
    "explanation": "Placement controls which routes carry which global payloads in large applications.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "Why must error.tsx be a Client Component?",
    "options": [
      "Client code handles errors faster",
      "Server components cannot throw",
      "Error UI needs databases",
      "Error boundaries are a client React concept and the file receives interactive retry props"
    ],
    "correctIndex": 3,
    "explanation": "Boundary components live in the browser tree, so the convention file opts into client rendering.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Which errors does a segment’s own error.tsx catch?",
    "options": [
      "Errors from the page and nested segments below the layout",
      "Errors from its layout file",
      "Errors in the root layout",
      "Route handler errors"
    ],
    "correctIndex": 0,
    "explanation": "The boundary wraps segment content inside the layout, so the layout itself is outside its protection.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "What does the retry callback in error.tsx attempt?",
    "options": [
      "A full browser reload",
      "Re-rendering the failed segment, which may now succeed",
      "Redeploying the application",
      "Clearing all cookies"
    ],
    "correctIndex": 1,
    "explanation": "Resetting the boundary re-executes the segment, giving transient failures a recovery path.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "What extra responsibility does global-error.tsx carry?",
    "options": [
      "It may omit html and body",
      "It handles API errors",
      "It must render its own html and body because the root layout may be the failure",
      "It replaces not-found pages"
    ],
    "correctIndex": 2,
    "explanation": "Replacing the root layout means replacing the document skeleton too.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "How are redirect() and notFound() signals treated by error boundaries?",
    "options": [
      "As ordinary errors to display",
      "They become warning banners",
      "They blank the segment",
      "They pass through navigation handling and are not caught as failures"
    ],
    "correctIndex": 3,
    "explanation": "Control-flow signals are framework responses, not render failures, so boundaries must not swallow them.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "redirects-rewrites",
      "not-found"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "What does the error object contain in production for an unexpected throw?",
    "options": [
      "A digest identifier while sensitive details stay in server logs",
      "The full server stack trace to visitors",
      "Database credentials for debugging",
      "Nothing at all, errors lose identity"
    ],
    "correctIndex": 0,
    "explanation": "Production surfaces a digest rather than leaking internals to browsers.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "How do Route Handler failures relate to error.tsx?",
    "options": [
      "error.tsx renders their JSON",
      "Handlers return error responses themselves; page boundaries handle UI renders",
      "Handlers are wrapped by the nearest boundary",
      "Errors in handlers redirect to /500 pages"
    ],
    "correctIndex": 1,
    "explanation": "Different response kinds need different failure surfaces, UI boundaries versus HTTP responses.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "route-handlers"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "What is instrumentation’s onRequestError hook used for?",
    "options": [
      "Rendering error UI",
      "Catching client clicks",
      "Reporting server request errors to observability tooling",
      "Replacing error boundaries"
    ],
    "correctIndex": 2,
    "explanation": "Central request-error reporting complements per-segment UI with monitoring visibility.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "project-structure"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Why scope error boundaries per segment instead of one global catch?",
    "options": [
      "Global handlers are banned",
      "Segments are faster to parse",
      "Errors cannot cross layouts otherwise",
      "Local fallbacks keep unrelated sections usable when one segment fails"
    ],
    "correctIndex": 3,
    "explanation": "Granular boundaries contain blast radius, which is the user-facing payoff of nesting.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "What happens to sibling pages when one segment’s page throws and its boundary renders?",
    "options": [
      "Siblings stay usable because only the failed segment is replaced",
      "All routes fail",
      "Navigation locks until retry succeeds",
      "The layout unmounts globally"
    ],
    "correctIndex": 0,
    "explanation": "Boundary scoping is precisely the isolation promise for route-level failures.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "How does loading.tsx integrate with a segment layout?",
    "options": [
      "It wraps the page content inside the layout in a Suspense boundary",
      "It replaces the layout while loading",
      "It renders outside the root layout",
      "It becomes the page after loading finishes"
    ],
    "correctIndex": 0,
    "explanation": "Nesting inside the layout is what keeps shared chrome mounted during the wait.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts",
      "streaming"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "When is a loading fallback skipped because content is already available?",
    "options": [
      "Always on first visit",
      "When the route payload is cached or immediately ready, so no pending state occurs",
      "Only in production",
      "Only for client components"
    ],
    "correctIndex": 1,
    "explanation": "Fallbacks show during pending work; instant payloads leave nothing to bridge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "caching"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "Which loading file applies to a deep nested route with several ancestors defining one?",
    "options": [
      "Only the root one always",
      "All of them stacked",
      "The nearest segment’s loading file for that subtree",
      "The alphabetically first"
    ],
    "correctIndex": 2,
    "explanation": "Segment scoping picks the closest boundary, matching folder hierarchy semantics.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "routing"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "What happens to the URL during a soft navigation that triggers loading.tsx?",
    "options": [
      "It stays on the old page until ready",
      "It is cleared until load completes",
      "It changes only on hard refresh",
      "It updates immediately while the new segment shows its fallback"
    ],
    "correctIndex": 3,
    "explanation": "Instant loading states couple URL commitment with skeleton feedback for perceived speed.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "Why match skeleton dimensions to incoming content?",
    "options": [
      "To minimise layout shift when real content replaces the placeholder",
      "To save bandwidth",
      "To trigger prefetching",
      "To satisfy accessibility contrast"
    ],
    "correctIndex": 0,
    "explanation": "Stable geometry keeps the swap invisible in layout terms.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "performance"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "Does loading.tsx handle errors thrown by the page?",
    "options": [
      "Yes, it replaces error.tsx",
      "No, errors propagate to error boundaries separately",
      "Only network errors",
      "Only in development"
    ],
    "correctIndex": 1,
    "explanation": "Pending and failed are distinct states with distinct conventions.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "Can the loading state be part of a prefetched route payload?",
    "options": [
      "No, loading only happens after clicks",
      "Only for static exports",
      "Yes, instant loading states can arrive with prefetch for soft navigation",
      "Only in Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "Prefetching the fallback is what makes navigation feel immediate before data lands.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "linking"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "How does a manual Suspense boundary inside a page differ from loading.tsx?",
    "options": [
      "It is the opposite streaming mechanism",
      "It cannot render fallbacks",
      "It only works client-side",
      "It allows finer granularity than the whole segment"
    ],
    "correctIndex": 3,
    "explanation": "In-page boundaries scope waits to individual sections instead of the entire leaf segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "Do parallel slot loading files affect sibling slots?",
    "options": [
      "No, each slot streams behind its own boundary",
      "Yes, all slots wait together",
      "Only the children slot can load",
      "Slots share one loading file"
    ],
    "correctIndex": 0,
    "explanation": "Independence is the point of parallel regions, including their pending states.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "parallel-routes"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "What remains interactive while a segment’s loading.tsx is shown?",
    "options": [
      "Nothing on the page",
      "Shared layouts and navigation around the pending segment",
      "Only the browser back button",
      "The pending page itself"
    ],
    "correctIndex": 1,
    "explanation": "Persistent ancestors staying live is the practical benefit of boundary placement inside layouts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "Which not-found.tsx renders for an unmatched child under a segment that defines one?",
    "options": [
      "Only the root one ever",
      "The nearest not-found boundary up the segment tree",
      "The segment loading file",
      "No file; framework default always wins"
    ],
    "correctIndex": 1,
    "explanation": "Not-found boundaries bubble to the closest definition, just like error boundaries.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "What happens when no custom root not-found.tsx exists?",
    "options": [
      "A blank 404 response",
      "The home page substitutes",
      "The framework’s default 404 UI is served",
      "Requests hang"
    ],
    "correctIndex": 2,
    "explanation": "A respectable default exists, and custom files refine rather than enable the behaviour.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "How does notFound() affect rendering?",
    "options": [
      "It returns a null component",
      "It logs a warning and continues",
      "It redirects to home",
      "It throws a signal that renders the nearest not-found boundary with 404"
    ],
    "correctIndex": 3,
    "explanation": "Like redirect, notFound is control flow the framework converts into the not-found response.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "What HTTP status does a matched not-found render normally carry?",
    "options": [
      "404",
      "200",
      "500",
      "302"
    ],
    "correctIndex": 0,
    "explanation": "Missing resources are client errors, so the status matches semantics for crawlers and clients.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "How do layouts relate to a segment’s not-found.tsx rendering?",
    "options": [
      "Not-found replaces all layouts globally",
      "It renders inside ancestor layouts like other segment content",
      "Layouts are forbidden around 404s",
      "Only the root layout survives always"
    ],
    "correctIndex": 1,
    "explanation": "Nearest-boundary rendering preserves surrounding chrome unless the root/global variant replaces it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "Why must catch blocks rethrow notFound() signals?",
    "options": [
      "To improve logging",
      "TypeScript requires it",
      "Swallowing the signal would render a broken success page instead of the 404",
      "Signals expire after catches"
    ],
    "correctIndex": 2,
    "explanation": "Control-flow exceptions are the mechanism, so generic catches must let them through.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "How should a missing resource in a Route Handler be signalled?",
    "options": [
      "Call notFound() to render HTML",
      "Redirect to /404 page",
      "Throw to error.tsx",
      "Return a 404 Response with the API’s error body"
    ],
    "correctIndex": 3,
    "explanation": "Endpoints speak HTTP directly; HTML boundaries belong to page rendering.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "route-handlers"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "What is global-not-found used for when enabled experimentally?",
    "options": [
      "Handling requests that match no route at all, outside segment boundaries",
      "Replacing all segment not-found files",
      "Styling error pages",
      "Disabling default 404s"
    ],
    "correctIndex": 0,
    "explanation": "Truly unmatched requests may never enter an app segment, so a global file can own them.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "configuration"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "Why call notFound() after a database lookup misses instead of rendering empty UI?",
    "options": [
      "Empty UI is a React error",
      "It produces correct 404 semantics and the designed boundary UI",
      "Databases require it",
      "It triggers ISR regeneration"
    ],
    "correctIndex": 1,
    "explanation": "Status correctness for users and crawlers is the signal’s purpose.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "data-fetching"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "How does Pages Router 404 handling correspond to App Router not-found?",
    "options": [
      "Identical file name and placement",
      "Neither supports customisation",
      "Pages uses pages/404.tsx; App uses segment not-found.tsx boundaries",
      "App requires a 404.tsx page file"
    ],
    "correctIndex": 2,
    "explanation": "The convention renamed with the router model from a page file to a bubbling boundary.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "pages-router"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "Which tool does the Next.js testing guide recommend for end-to-end browser flows?",
    "options": [
      "Jest alone in jsdom",
      "Only snapshot tests",
      "Playwright driving a real browser against the app",
      "curl in a unit test"
    ],
    "correctIndex": 2,
    "explanation": "Real browsers exercise routing, hydration and network behaviour that jsdom approximates poorly.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "What environment suits unit and component tests for Next.js components?",
    "options": [
      "A production browser cluster",
      "Only Playwright devices",
      "A static file server",
      "Jest or Vitest with jsdom for DOM-dependent client code"
    ],
    "correctIndex": 3,
    "explanation": "Fast DOM-simulated tests cover component logic, leaving browser truth to E2E.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "Why run an integration test of a Route Handler in a Node environment?",
    "options": [
      "Node matches the server runtime such as fetch and headers APIs",
      "Handlers need browser DOM",
      "Vitest requires jsdom always",
      "Handlers render React"
    ],
    "correctIndex": 0,
    "explanation": "Matching the execution environment avoids mocking away the very APIs under test.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "route-handlers"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "What must be mocked to unit-test a component using next/navigation hooks?",
    "options": [
      "The browser history manually",
      "The next/navigation module hooks such as usePathname",
      "The server database",
      "Playwright devices"
    ],
    "correctIndex": 1,
    "explanation": "Hooks read router context absent in isolated renders, so tests stub the module.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "navigating"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "Why can async Server Components be awkward in plain component tests?",
    "options": [
      "They cannot render text",
      "Testing libraries ban async",
      "They execute server data code and framework context that jsdom lacks",
      "Playwright is required by React"
    ],
    "correctIndex": 2,
    "explanation": "Server components imply a Next runtime, pushing many cases toward integration or E2E tests.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "server-components"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "What does Playwright’s webServer config automate?",
    "options": [
      "Type checking",
      "Image optimization",
      "Database migrations exclusively",
      "Starting the app server before tests and reusing it locally"
    ],
    "correctIndex": 3,
    "explanation": "Lifecycle management keeps suites hermetic without manual server babysitting in CI.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "Why prefer build plus start over dev for E2E suites?",
    "options": [
      "Production mode matches deployed caching, rendering and strictness behaviour",
      "Dev servers cannot serve pages",
      "Playwright only supports production",
      "Dev mode disables JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Differences between dev and prod can hide or invent failures, so E2E should mirror deployment.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "How should test data be isolated between E2E cases?",
    "options": [
      "Share one mutable account across parallel tests",
      "Seed fresh fixtures or reset state per test or worker",
      "Use production data read-only",
      "Disable all assertions on data"
    ],
    "correctIndex": 1,
    "explanation": "Shared mutable state creates order-dependent flakes that erode trust in the suite.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "Where does accessibility auditing fit in a Next.js test strategy?",
    "options": [
      "Only manual review",
      "It cannot be automated at all",
      "Component tests and browser tests with tools such as axe assertions",
      "Only Lighthouse after deploy"
    ],
    "correctIndex": 2,
    "explanation": "Automated audits catch classes of violations early, complementing manual assistive review.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "performance"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "What does NODE_ENV=test change for variable loading in test suites?",
    "options": [
      "Production files win always",
      "NEXT_PUBLIC_ variables stop working",
      "Tests run in browsers",
      ".env.test files participate with test-specific priority"
    ],
    "correctIndex": 3,
    "explanation": "Environment-specific dotenv files give suites their own configuration layer.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "Which deployment target supports the full Next.js feature set?",
    "options": [
      "Any static file host",
      "Only a CDN edge cache",
      "Only browser storage",
      "A Node.js-capable server or platform running the production server"
    ],
    "correctIndex": 3,
    "explanation": "Server Actions, ISR and dynamic routes need a runtime, which static hosting cannot provide.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "What does output: \"standalone\" produce?",
    "options": [
      "A minimal traced server bundle with only needed files and a server.js entry",
      "A zip of the source tree",
      "Static HTML only",
      "A Docker image automatically"
    ],
    "correctIndex": 0,
    "explanation": "Tracing shrinks the runtime artifact to what the production server actually requires.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "next-config"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "Besides the standalone output, which folders often need copying into a container image?",
    "options": [
      "node_modules only",
      ".next/static and public for assets the traced server does not bundle",
      "src/app sources",
      "tests and fixtures"
    ],
    "correctIndex": 1,
    "explanation": "Standalone tracing covers server files, while static assets and public files travel separately.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "Where should production secrets live for a deployed Node server?",
    "options": [
      "Committed .env.production in the repo",
      "NEXT_PUBLIC_ variables",
      "Platform environment variables or a secret manager injected at runtime",
      "Inside public assets"
    ],
    "correctIndex": 2,
    "explanation": "Runtime injection keeps secrets out of artifacts and lets rotation happen without rebuilds.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "When is a custom server justified over next start?",
    "options": [
      "Always, for standard deployments",
      "Never under any circumstance",
      "Only for static exports",
      "When integrating existing HTTP servers or middleware stacks Next proxies cannot express"
    ],
    "correctIndex": 3,
    "explanation": "Custom servers trade framework conveniences for ecosystem integration in genuinely hybrid setups.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "Why do hashed _next/static assets suit immutable caching?",
    "options": [
      "Content-hashed filenames change whenever bytes change, so old URLs can cache forever safely",
      "Their URLs never change when content changes",
      "CDNs ignore them",
      "Browsers cannot cache JS"
    ],
    "correctIndex": 0,
    "explanation": "Immutability is safe precisely because a new build emits new URLs for changed chunks.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "caching",
      "performance"
    ]
  },
  {
    "id": 937,
    "type": "theoretical",
    "question": "How should an app served under /portal behind a proxy be configured?",
    "options": [
      "By renaming routes manually",
      "With basePath \"/portal\" so links and assets include the prefix",
      "By moving files into a portal folder",
      "Proxy strips prefixes automatically with no config"
    ],
    "correctIndex": 1,
    "explanation": "Framework-level path prefixing keeps generated URLs consistent behind the mounting proxy.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "What does a health endpoint give load balancers in a deployment?",
    "options": [
      "Faster builds",
      "Image optimization",
      "A cheap route to probe readiness without rendering heavy pages",
      "Automatic scaling guarantees"
    ],
    "correctIndex": 2,
    "explanation": "Lightweight probes separate process liveness from full page rendering cost.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "route-handlers"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "What does output: \"export\" trade away for the benefit of static hosting?",
    "options": [
      "Static generation itself",
      "TypeScript support",
      "Client components",
      "Server-only features such as Route Handlers, ISR regeneration and Server Actions"
    ],
    "correctIndex": 3,
    "explanation": "Choosing a file host is choosing to forfeit every request-time server capability.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "Why are production builds treated as immutable artifacts in deployments?",
    "options": [
      "So a known-good build can be redeployed or rolled back exactly",
      "To slow rollbacks",
      "Because .next must be edited live",
      "To avoid environment variables"
    ],
    "correctIndex": 0,
    "explanation": "Artifact immutability makes releases reproducible and rollbacks a pointer change, not a rebuild.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "How does Next.js split JavaScript delivery across routes?",
    "options": [
      "Automatic per-route code splitting ships only chunks a page needs",
      "One giant bundle serves every route",
      "All code is inlined into HTML",
      "Bundles are downloaded from CDNs by name"
    ],
    "correctIndex": 0,
    "explanation": "Route-based splitting keeps initial payloads proportional to the visited surface.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "What does next/dynamic accomplish for a heavy below-fold component?",
    "options": [
      "It server-renders it twice",
      "It lazily loads its chunk when needed instead of in the initial bundle",
      "It removes TypeScript from it",
      "It converts it to static HTML forever"
    ],
    "correctIndex": 1,
    "explanation": "Deferred chunks trade a later fetch for a leaner critical path.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "client-components"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "Why does moving a data-heavy widget to a Server Component improve client performance?",
    "options": [
      "Server code is faster to execute in browsers",
      "It disables hydration globally",
      "Its heavy dependencies never enter the client bundle",
      "It caches in localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Bundle exclusion is a direct download and parse win for interactive pages.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "What do LCP, INP and CLS measure respectively?",
    "options": [
      "Large paint kind, network packets, cache size",
      "Login conversion, installs, sessions",
      "Bundle count, routes, fonts",
      "Largest-content paint timing, interaction responsiveness, and layout-shift amount"
    ],
    "correctIndex": 3,
    "explanation": "The three vitals map to loading, responsiveness and visual stability user experiences.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "What does bundle analysis reveal that a glance at imports cannot?",
    "options": [
      "Which actual dependencies dominate shipped bytes after bundling",
      "Only file names count",
      "Server response times",
      "Cookie sizes"
    ],
    "correctIndex": 0,
    "explanation": "Measured chunk composition targets optimizations at real payload contributors.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "Why audit server fetch logs during performance work?",
    "options": [
      "Logs replace profiling",
      "They expose uncached calls and waterfalls slowing TTFB",
      "They only matter in development",
      "Fetches never affect vitals"
    ],
    "correctIndex": 1,
    "explanation": "Rendering latency is often network orchestration, visible in fetch-level evidence.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "data-fetching"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "What is the danger of marking every image priority?",
    "options": [
      "Images become unoptimized",
      "Alt text disappears",
      "Preload competition can starve the actual LCP resource and critical assets",
      "Routes become dynamic"
    ],
    "correctIndex": 2,
    "explanation": "Priority is a scarce early-bandwidth claim, not a blanket quality flag.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "Which built-in transforms reduce production payloads without extra plugins?",
    "options": [
      "Only CSS",
      "None exist",
      "Only manual gzip in handlers",
      "Minification, compression and image/font/script optimizations from the framework"
    ],
    "correctIndex": 3,
    "explanation": "Defaults already cover the common transforms, so effort belongs on exceptions they miss.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "How does optimizePackageImports help large icon or utility libraries?",
    "options": [
      "It rewrites barrel imports to direct paths for better tree-shaking",
      "It downloads fonts faster",
      "It disables bundling",
      "It caches routes"
    ],
    "correctIndex": 0,
    "explanation": "Barrel-file overhead disappears when imports resolve to the exact modules used.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "Why measure real-user vitals beyond lab Lighthouse runs?",
    "options": [
      "Lab tools are banned",
      "Field data captures device, network and cache diversity labs miss",
      "Metrics differ by font only",
      "Real users always match throttled profiles"
    ],
    "correctIndex": 1,
    "explanation": "Production telemetry validates whether lab wins survive real conditions.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "A CI job runs this exact sequence for a fresh clone. What must happen before the server can answer requests?\n\n```\nnpm ci\nnpm run build\nnpm run start\n```",
    "options": [
      "Nothing else; start also performs the build",
      "The build creates .next output that start then serves",
      "A create-next-app scaffold must run again",
      "The start script compiles TypeScript on demand"
    ],
    "correctIndex": 1,
    "explanation": "next start serves the production build, so it depends on output from the preceding next build step.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "A developer runs `npx create-next-app@latest billing --typescript` in an empty folder. What appears that a plain JavaScript scaffold would not create?",
    "options": [
      "A pages-only router with no app folder",
      "A database schema for billing",
      "A tsconfig.json and TypeScript-aware starter files",
      "Compiled production output in .next"
    ],
    "correctIndex": 2,
    "explanation": "The flag opts the template into TypeScript, so the project includes the config and typed entry files needed to compile .ts and .tsx modules.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "On a new laptop `npx next --version` prints a version, yet the project has no next dependency installed. What does the printed version tell the team?",
    "options": [
      "It proves the project dependencies are installed",
      "It is read from package.json",
      "It guarantees npm ci will pass",
      "It may come from a fetched package and says nothing about this project"
    ],
    "correctIndex": 3,
    "explanation": "npx can download and run a package on the fly, so its output does not verify that the project itself declares and installs next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "A project contains only `app/page.tsx` returning \"Storefront\" and no pages folder. After `npm run build`, which URL serves that heading in production?",
    "options": [
      "/",
      "/page",
      "/app",
      "No URL until a router file is added"
    ],
    "correctIndex": 0,
    "explanation": "The root page.tsx in the app directory defines the root segment, so it is served at the site root path.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "A developer starts `npm run dev`, sees port 3000 is already in use by an old preview, and Next.js offers a different port. What is true of the new session?",
    "options": [
      "It fails because only one dev server may ever exist",
      "It serves the same code on the newly chosen port",
      "It merges with the old preview process",
      "It silently forwards traffic to port 3000"
    ],
    "correctIndex": 1,
    "explanation": "Each dev process binds its own port and watches its own files, so the new instance is reachable at the port printed at startup.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "A plain Vite React project imports `Link` from \"next/link\" without installing Next.js. What happens when the dev server starts?",
    "options": [
      "Next.js components work in any React bundler",
      "Vite downloads Next.js automatically",
      "Module resolution fails because next/link is not installed",
      "The import is ignored and renders as a span"
    ],
    "correctIndex": 2,
    "explanation": "next/link ships inside the next package, so importing it requires that dependency rather than being a standalone React component.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "linking"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "Running `npx create-next-app@latest shop` inside a folder that already contains their own package.json prompts for confirmation. Why does the scaffolder pause?",
    "options": [
      "To ask which hosting provider to deploy to",
      "To choose a database driver",
      "Because telemetry must be enabled first",
      "Because overwriting existing project files could destroy work"
    ],
    "correctIndex": 3,
    "explanation": "The scaffolder checks for conflicts and asks before merging, preventing accidental loss of an existing project.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "A self-hosted container starts the app with `\"start\": \"next start\"` and the platform injects PORT=8080. How should the start script be adjusted to listen there?\n\n```\n{ \"scripts\": { \"start\": \"next start -p 8080\" } }\n```",
    "options": [
      "The -p flag sets the production server port to 8080",
      "next start ignores ports and always uses 3000",
      "The PORT variable must be written into next.config.js",
      "Changing the script is unnecessary because 8080 is default"
    ],
    "correctIndex": 0,
    "explanation": "The -p option binds the production server to the platform-assigned port so external traffic reaches the process.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "A teammate clones the repo and immediately runs `npm run start` without building. The server refuses to serve pages. What is the missing prerequisite?",
    "options": [
      "A .env.production file",
      "A successful `next build` producing the .next directory",
      "Running create-next-app again",
      "Installing a global next binary"
    ],
    "correctIndex": 1,
    "explanation": "next start expects compiled production output, which a fresh clone does not contain until next build runs.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "A scaffold command adds `--app` but the generated tree still contains a `pages` folder with only `api` routes. What does that layout mean?",
    "options": [
      "The scaffold failed",
      "Pages files always override the app router",
      "App Router pages are primary while pages/api keeps legacy API endpoints",
      "Both routers actively render the same home page"
    ],
    "correctIndex": 2,
    "explanation": "An app can host Pages Router API routes during migration while page rendering lives in the app directory, because the routers claim different kinds of files.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router",
      "api-routes"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "This tree exists: app/dashboard/page.tsx and app/dashboard/components/Chart.tsx. Which URL does Chart.tsx itself answer?\n\n```\napp/dashboard/components/Chart.tsx  \"export default function Chart() { return <p>Chart</p>; }\"\n```",
    "options": [
      "/dashboard/components",
      "/chart",
      "None; it has no page file and is only imported",
      "/dashboard/chart"
    ],
    "correctIndex": 2,
    "explanation": "Without a page in that folder the component is co-located code, reachable through import rather than through the URL bar.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "A developer adds app/_internal/page.tsx expecting it at /internal. What URL does the framework serve for it?",
    "options": [
      "/_internal",
      "/internal",
      "/internal/page",
      "None, because underscore folders are excluded from routing"
    ],
    "correctIndex": 3,
    "explanation": "The underscore prefix opts the folder out of routing, so the page file inside is never matched as a public route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Given src/app/page.tsx, src/components/Nav.tsx and src/lib/format.ts, which file creates the home route?",
    "options": [
      "src/app/page.tsx",
      "src/components/Nav.tsx",
      "src/lib/format.ts",
      "All three files together"
    ],
    "correctIndex": 0,
    "explanation": "Only the page file in the root app segment defines a route; the other modules are imported building blocks.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "A project has src/app/manifest.ts exporting a name and icons. What does visiting the site predictably include?",
    "options": [
      "A robots.txt blocking all crawlers",
      "A linked web app manifest generated from that convention file",
      "A service worker registration",
      "Nothing, because manifests must live in public"
    ],
    "correctIndex": 1,
    "explanation": "The manifest convention emits the manifest response and adds its link tag, so no manual public file or head entry is needed.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "app/blog/opengraph-image.tsx renders a card image. Which URL serves the generated social image for a blog page?",
    "options": [
      "/blog/opengraph-image.png always",
      "/opengraph-image",
      "A URL derived from the opengraph-image segment convention",
      "The segment page URL with ?og=1"
    ],
    "correctIndex": 2,
    "explanation": "The convention generates the image for its segment and meta tags reference it, so sharing resolves the generated asset.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "A src-directory project places proxy.ts inside src/app. Requests show no proxy logic running. What is wrong?",
    "options": [
      "proxy.ts must export a default component",
      "The proxy must also live in public",
      "Matchers are required before any proxy runs",
      "It must sit at the src root beside app, not inside a route segment"
    ],
    "correctIndex": 3,
    "explanation": "Discovery looks for the proxy at the project or src root, so a copy buried in a segment is ignored.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "middleware"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "This import is used in a page:\n\n```\n\nimport hero from \"../assets/hero.png\"\n\n```\n\nWhere does hero.png live compared with a public file?",
    "options": [
      "In the source tree, processed and imported as a module asset",
      "In public, served at /hero.png",
      "On a remote CDN configured in next.config.js",
      "Inside .next after the first request"
    ],
    "correctIndex": 0,
    "explanation": "Imported assets travel through the bundler, which can emit hashed files and infer dimensions instead of serving a fixed path.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "A root layout crash must still show fallback UI. Which added file location can catch it, given it renders its own html and body?\n\n```\napp/global-error.tsx\n```",
    "options": [
      "public/global-error.html",
      "app/global-error.tsx at the root segment",
      "app/dashboard/global-error.tsx",
      "src/global-error.tsx outside app"
    ],
    "correctIndex": 1,
    "explanation": "Only the global error file at the app root replaces the failing root layout, which is why it supplies its own document tags.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "error-handling"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "Which of these files creates a routable URL in this tree?\n\n```\napp/reports/route.ts\napp/reports/ExportButton.tsx\napp/reports/page.tsx\napp/reports/format.ts\n```",
    "options": [
      "ExportButton.tsx and format.ts",
      "route.ts only",
      "page.tsx and route.ts, but the segment conflict rules make the pair unusable together",
      "None of them"
    ],
    "correctIndex": 2,
    "explanation": "page and route are the route-creating conventions, and having both in one segment is invalid, while the component and helper are merely imported modules.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "A developer moves the app folder from the root into src (`src/app`) and deletes the old empty app folder. What changes for existing routes?",
    "options": [
      "Every URL gains a /src prefix",
      "All page files must be rewritten",
      "The public folder must move into src",
      "Nothing; the framework detects src/app as the same router root"
    ],
    "correctIndex": 3,
    "explanation": "Next.js checks both locations for the app directory, and the chosen root is still not a URL segment.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "For /account/settings, what wraps the page heading in order?\n\n```\napp/layout.tsx        renders <div>Root {children}</div>\napp/account/layout.tsx renders <div>Account {children}</div>\napp/account/settings/page.tsx renders <h1>Settings</h1>\n```",
    "options": [
      "Root inside Account inside Settings",
      "Account only, because nested layouts replace parents",
      "Settings only; layouts sit beside pages",
      "Settings inside Account inside Root"
    ],
    "correctIndex": 3,
    "explanation": "Layouts nest from root to leaf, so each parent wraps the rendered children of the segment below it.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "A counter lives in the leaf page component. The user increments it, then soft-navigates to a sibling page and back via the browser history. What value greets them on return?",
    "options": [
      "A fresh mount, because navigating away unmounts the page",
      "The incremented value, because pages keep state in history",
      "An error, because back navigation is disabled",
      "The value from the shared layout counter"
    ],
    "correctIndex": 0,
    "explanation": "Pages unmount when leaving their segment, unlike shared layouts, so leaf component state resets on navigation.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "navigating"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "Two top-level groups each define a root layout, one with a marketing header. A visit to /pricing shows the marketing shell. Which structure explains it?",
    "options": [
      "app/pricing/layout.tsx acts as a second root layout",
      "app/(site)/layout.tsx provides the root layout for the pricing segment",
      "The marketing layout is imported by the page",
      "Alphabetical order picked the header layout"
    ],
    "correctIndex": 1,
    "explanation": "Route groups partition the URL space, so the group containing pricing supplies its own root layout and shell.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "While navigating to a slow /reports page, the destination URL updates immediately and a skeleton from reports/loading.tsx appears. What stayed on screen?",
    "options": [
      "The entire old page froze with no navigation",
      "The old page was replaced by a blank document",
      "Shared layouts stayed interactive while the new segment streamed in",
      "Only the browser chrome updated"
    ],
    "correctIndex": 2,
    "explanation": "Instant loading states plus partial rendering keep shared UI mounted, so feedback is immediate even though the leaf segment is pending.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "app/billing/page.tsx throws during render and app/billing/error.tsx exists beside it. What does the visitor see, and what remains usable?",
    "options": [
      "The global not-found page; navigation stops working",
      "A blank page, because errors escape segments",
      "The marketing homepage",
      "The billing error UI in place of that segment, while outer layouts still render"
    ],
    "correctIndex": 3,
    "explanation": "An error boundary scoped to the segment replaces only that subtree, so surrounding layouts and unrelated routes remain available.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "error-handling"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "A request hits app/api/stock/route.ts exporting GET. Which behaviour distinguishes it from a page in the same folder style?",
    "options": [
      "It returns an HTTP response directly without layout wrapping",
      "It renders JSX into the root layout",
      "It must be imported by a Client Component",
      "It can only answer browser navigations"
    ],
    "correctIndex": 0,
    "explanation": "Route handlers bypass page rendering entirely, returning responses such as JSON straight to the caller.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-handlers"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "An async child Server Component inside app/profile/page.tsx awaits a slow query while the page header is static. With a Suspense boundary around the child, what is sent first?",
    "options": [
      "Nothing until the query finishes",
      "The header and fallback, then the profile when ready",
      "An error page for the whole route",
      "The child without its header"
    ],
    "correctIndex": 1,
    "explanation": "Streaming sends the shell immediately and swaps the suspended section later, which is why the boundary placement matters.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "streaming",
      "server-components"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "For /teams/alpha/members/7, which params does this page receive?\n\n```\napp/teams/[team]/members/[member]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.team}-{p.member}</p>;\n}\n```",
    "options": [
      "{ slug: \"alpha/members/7\" }",
      "{ team: \"members\", member: \"7\" }",
      "{ team: \"alpha\", member: \"7\" }",
      "{ id: \"7\" }"
    ],
    "correctIndex": 2,
    "explanation": "Each bracketed folder captures its own segment by name, so nested dynamic segments arrive as separate params properties.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "dynamic-routes"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "A soft navigation from /feed opens /feed/photo/9 as a modal via an intercepting folder, then the user hard-refreshes. What changes?",
    "options": [
      "The modal stays because the URL is unchanged",
      "The feed disappears and a 404 shows",
      "Routing falls back to the Pages Router",
      "The full photo page renders at /feed/photo/9 instead of the overlay"
    ],
    "correctIndex": 3,
    "explanation": "Interception depends on soft navigation context; a hard load resolves the canonical route directly.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "intercepting-routes"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "app/docs/layout.tsx is a Client Component using useState for a sidebar, wrapping app/docs/a/page.tsx. Navigating from /docs/a to /docs/b does what to the sidebar state?",
    "options": [
      "Preserves it, because the shared layout stays mounted",
      "Resets it, because layouts remount per child page",
      "Throws because client state is banned in layouts",
      "Copies it into the new page component"
    ],
    "correctIndex": 0,
    "explanation": "Shared layouts persist across child navigations, which is exactly why interactive chrome belongs there rather than in leaf pages.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "client-components",
      "layouts"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "For a visit to /posts/42, what does this component render on its first client pass?\n\n```\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const router = useRouter();\n  if (router.isFallback) return <p>Loading…</p>;\n  return <p>Post {router.query.slug}</p>;\n}\n```",
    "options": [
      "The fallback text while router.query is not yet populated for a fallback page",
      "Post 42 immediately in all cases",
      "A 404 page because query is empty",
      "undefined from the server every time"
    ],
    "correctIndex": 0,
    "explanation": "During fallback rendering the route params are intentionally absent, so checking isFallback gives the UI a defined loading branch.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "dynamic-routes",
      "loading-ui"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "getStaticPaths returns fallback: true and only pre-renders slug \"shoes\". A first request for /products/hats receives what?",
    "options": [
      "An immediate 404 because hats was not enumerated",
      "A fallback shell, then the generated page once props finish",
      "A redirect to /products/shoes",
      "The shoes page under the hats URL"
    ],
    "correctIndex": 1,
    "explanation": "fallback true serves the fallback state instantly and generates the missing page on demand for subsequent requests.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "This data method runs for slug \"gone\":\n\n```\nexport async function getStaticProps({ params }) {\n  const item = await db.find(params.slug);\n  if (!item) return { notFound: true };\n  return { props: { item } };\n}\n```\n\nWhat does /gone produce?",
    "options": [
      "A page with item undefined",
      "A redirect to the home page",
      "The custom 404 page with a 404 status",
      "A build error only"
    ],
    "correctIndex": 2,
    "explanation": "Returning notFound from the data method triggers the 404 convention instead of rendering the page with missing props.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "not-found"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "A getServerSideProps implementation returns a redirect to /login when no session cookie exists. What does an unauthenticated request receive?",
    "options": [
      "The page rendered with empty props",
      "A client-side Link navigation after hydration",
      "A 200 response with a warning banner",
      "A redirect response before any page HTML renders"
    ],
    "correctIndex": 3,
    "explanation": "Server data methods can short-circuit with a redirect destination, so protected pages never send their HTML to anonymous visitors.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "redirects-rewrites"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "In _app, the component spreads pageProps onto Component. Where did a title fetched by getStaticProps travel from?",
    "options": [
      "From the data method result, through pageProps, into the page component",
      "From a global window variable set by the router",
      "From the URL query string",
      "From CSS custom properties"
    ],
    "correctIndex": 0,
    "explanation": "Data methods return props that _app forwards, which is the plumbing that delivers server-fetched values to the rendered page.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "pages/api/users/[id].ts reads which value for GET /api/users/7?\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```",
    "options": [
      "undefined, because API routes have no params",
      "\"7\", from the dynamic segment merged into req.query",
      "The full path \"/api/users/7\"",
      "A number 7 parsed from the URL"
    ],
    "correctIndex": 1,
    "explanation": "In an API route, dynamic filename segments surface in req.query as strings alongside any real query parameters.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "api-routes"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "A Pages Router project adds pages/404.tsx with a link home. Which requests render it?",
    "options": [
      "Every page whose component throws",
      "Only API routes with wrong methods",
      "Only URLs matching no page route",
      "All navigations, including valid pages"
    ],
    "correctIndex": 2,
    "explanation": "The 404 page is reserved for unmatched paths, distinct from error handling for pages that do match.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "not-found"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "A component in the Pages Router subscribes to routeChangeStart to show a progress bar. When does the handler fire?",
    "options": [
      "Only after the new page finishes hydrating",
      "At build time for every static page",
      "Never; router events are App Router only",
      "When a client navigation begins, before the destination renders"
    ],
    "correctIndex": 3,
    "explanation": "Router events wrap the navigation lifecycle in the Pages Router, so loaders attach before destination content replaces the current page.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "navigating"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "This Link uses an object href in a Pages Router page. Which URL is produced?\n\n```\nimport Link from \"next/link\";\n<Link href={{ pathname: \"/blog/[slug]\", query: { slug: \"hello\" } }}>Read</Link>\n```",
    "options": [
      "/blog/hello",
      "/blog/[slug]?slug=hello",
      "/hello",
      "/blog?slug=hello"
    ],
    "correctIndex": 0,
    "explanation": "Query values fill bracketed segments in the pathname pattern, yielding the concrete blog URL.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "linking"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "getStaticPaths uses fallback: \"blocking\" for /guides/intro, which was not pre-rendered. What does the first visitor experience?",
    "options": [
      "The fallback loading UI, then a client swap",
      "Wait time while the page generates, then the finished page in the same response",
      "An instant 404 forever",
      "A redirect to the guides index"
    ],
    "correctIndex": 1,
    "explanation": "Blocking fallback holds the response until generation completes, trading first-visit latency for never showing a placeholder.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "While `next start` is running, a developer edits poweredByHeader to false and reloads. What must happen for the change to appear?",
    "options": [
      "Nothing; production reads config per request",
      "Restart the production server so it reloads configuration",
      "Rebuild every page component",
      "Clear the browser cache only"
    ],
    "correctIndex": 1,
    "explanation": "The running server loaded its config at startup, so only a restart picks up the new value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "This config function runs with BASE_PATH=/portal in the shell. Which base path does the server use?\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n```",
    "options": [
      "An empty base path, because env vars are unavailable",
      "process.env.BASE_PATH literally",
      "/portal, read from the server environment at load time",
      "/undefined"
    ],
    "correctIndex": 2,
    "explanation": "The async config runs in Node.js and reads the environment before returning options, so the server adopts /portal.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "A config file contains a trailing comma syntax error. `next build` stops. Where does the failure belong?",
    "options": [
      "In the browser bundle",
      "In the first client navigation only",
      "In image optimization",
      "At config load time, before compilation proceeds"
    ],
    "correctIndex": 3,
    "explanation": "Next.js evaluates the config module first, so parse errors abort the command immediately.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "With distDir set to \"build-output\", where does `next build` write its generated files?",
    "options": [
      "build-output instead of the default .next folder",
      ".next, unchanged",
      "public/build-output for serving",
      "dist by convention of the option name"
    ],
    "correctIndex": 0,
    "explanation": "distDir relocates build artifacts, and deployment scripts must look in the renamed folder afterwards.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "A project sets pageExtensions to [\"tsx\", \"mdx\"] and adds app/guide/page.mdx. What becomes routable?",
    "options": [
      "Nothing, because MDX is not a page",
      "The MDX file as the /guide page, since its extension is now recognised",
      "Only files with .tsx regardless of the setting",
      "A route at /guide/page.mdx"
    ],
    "correctIndex": 1,
    "explanation": "The router scans for configured extensions, so registering mdx turns the content file into a page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "compress: false is set behind a CDN that already gzips responses. What changes?",
    "options": [
      "JavaScript is no longer minified",
      "Images stop being optimized",
      "Next.js stops gzipping because the proxy owns compression",
      "Pages become dynamic"
    ],
    "correctIndex": 2,
    "explanation": "The option disables only Next.js response compression, avoiding double work when the edge already compresses.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "performance"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "headers() returns a Cache-Control entry for /api/version. A GET to that path receives what?",
    "options": [
      "A redirect to /api/version with the header",
      "Only the header and no body",
      "The header only in development mode",
      "The configured response header alongside the handler body"
    ],
    "correctIndex": 3,
    "explanation": "Config headers are attached to matching responses before they reach the client, complementing what the handler returns.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "headers"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "The config function checks\n\n```\nphase === PHASE_DEVELOPMENT_SERVER\n```\n\nand returns a rewrite to a local API. In production the same URL resolves differently because:",
    "options": [
      "The production phase returns no such rewrite, so normal routing applies",
      "Rewrites are ignored outside development",
      "The phase constant is always development",
      "Rewrites cannot read environment values"
    ],
    "correctIndex": 0,
    "explanation": "Branching on phase makes configuration environment-aware, so the dev-only rule simply is absent from production config.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "An experimental flag is enabled in next.config.js and the team upgrades Next.js. What is the safest expectation?",
    "options": [
      "Flag shapes never change across versions",
      "The flag may be renamed or removed, so its usage must be rechecked",
      "Experimental keys are frozen by the lockfile",
      "Upgrades automatically rewrite config files"
    ],
    "correctIndex": 1,
    "explanation": "Experimental options carry no stability promise, so upgrades can change them and the config must be audited.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "A response still shows X-Powered-By: Next.js after setting poweredByHeader: false in a fresh production build. What is the likely cause?",
    "options": [
      "The option only affects Pages Router",
      "The header is added by the browser",
      "An older server process is still running with the old config",
      "powerByHeader is misspelled in the option name the team used"
    ],
    "correctIndex": 2,
    "explanation": "Production servers cache configuration at startup, so a stale process keeps emitting the header until restarted.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "With images.formats limited to [\"image/webp\"], what may the optimizer return for a JPEG source?\n\n```\nmodule.exports = { images: { formats: [\"image/webp\"] } };\n```",
    "options": [
      "Only the original JPEG, unchanged",
      "An AVIF variant because it is smaller",
      "A WebP variant negotiated for the request",
      "A build error for unsupported format"
    ],
    "correctIndex": 2,
    "explanation": "The formats list gates what the optimizer can emit, so only WebP output is offered to supporting clients.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "deviceSizes is trimmed to [390, 768, 1200] but a layout displays a hero at 1600px wide. What is the cost?",
    "options": [
      "Images are never generated",
      "The hero becomes a client component",
      "Build fails on mismatched sizes",
      "The widest candidate may be upscaled or undersized for large screens"
    ],
    "correctIndex": 3,
    "explanation": "Responsive candidates come from the configured sizes, so removing large breakpoints starves wide layouts of a fitting variant.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "A pipeline sets eslint.ignoreDuringBuilds: true and a warning-heavy file deploys. What did the team trade away?",
    "options": [
      "Lint feedback at build time, moved to a separate CI step",
      "Type checking during build",
      "Static generation",
      "Image optimization"
    ],
    "correctIndex": 0,
    "explanation": "Ignoring ESLint in builds speeds deploys only if linting still runs elsewhere; otherwise problems ship unnoticed.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "```\nenv: { API_URL: \"https://config.example.com\" }\n```\n\nis set while .env.local defines the same key differently. Which value does bundled client code see?",
    "options": [
      "The .env.local value, because files always win",
      "The config env value inlined at build time",
      "Neither; env keys require NEXT_PUBLIC_ prefix",
      "A runtime lookup on each request"
    ],
    "correctIndex": 1,
    "explanation": "The env option substitutes values during compilation, so client bundles observe the config value baked in at build.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "environment-variables"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "reactStrictMode is true and a dev effect logs twice per mount. In production the same effect logs once. Why?",
    "options": [
      "Production caches effects",
      "The effect was deduplicated by React cache",
      "Double-invocation is a development-only Strict Mode behaviour",
      "Logging is disabled in production builds"
    ],
    "correctIndex": 2,
    "explanation": "Strict Mode repeats effects to expose cleanup bugs in development, while production mounts components normally.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "client-components"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "productionBrowserSourceMaps: true is deployed to end users. What extra payload do browsers receive?",
    "options": [
      "Larger HTML documents",
      "Additional image variants",
      "Duplicate CSS frameworks",
      "Source map files mapping minified bundles back to source"
    ],
    "correctIndex": 3,
    "explanation": "Browser maps ship alongside bundles so DevTools can reconstruct original code, increasing total download weight.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "performance"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "assetPrefix points at https://cdn.example.com/_next while basePath stays unset. Visiting /docs serves assets from where?",
    "options": [
      "https://cdn.example.com/_next/... because assets use the prefix",
      "/_next/... because basePath governs assets",
      "https://cdn.example.com/docs/...",
      "The public folder on the app server"
    ],
    "correctIndex": 0,
    "explanation": "assetPrefix relocates static build assets independently, so the CDN hosts chunks while the page URL remains /docs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "skipTrailingSlashRedirect: true is combined with trailingSlash: true behind a proxy. What is skipped?",
    "options": [
      "All redirects in the application",
      "The framework redirect that adds a trailing slash",
      "Static export generation",
      "Image URL trailing slashes"
    ],
    "correctIndex": 1,
    "explanation": "Disabling the automatic correction lets the proxy normalize slashes without a framework-generated redirect hop.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "onDemandEntries sets maxInactiveAge to a few seconds in dev. Revisiting an untouched route after a break causes what?",
    "options": [
      "A production rebuild",
      "A cache tag invalidation",
      "The dev server recompiles that page because its entry expired",
      "Static optimization is lost forever"
    ],
    "correctIndex": 2,
    "explanation": "Expired entries are disposed to free memory, so the next visit pays a recompilation cost in development only.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "logging.fetches.fullUrl is enabled while debugging a slow page. The terminal now shows what it hid before?",
    "options": [
      "SQL queries issued by the database pool",
      "Client-side fetch calls from the browser",
      "Only image optimizer requests",
      "Complete fetched URLs per render, including dynamic segments"
    ],
    "correctIndex": 3,
    "explanation": "Full-URL fetch logging exposes the actual server requests made during rendering, making missed caches visible.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "data-fetching"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "During `next dev`, API_URL=https://local.example.com is in .env.local and https://shared.example.com is in .env. Which value does server code read?",
    "options": [
      "https://shared.example.com",
      "An error about duplicate definitions",
      "Both values joined with a comma",
      "https://local.example.com, because .env.local has priority"
    ],
    "correctIndex": 3,
    "explanation": "Local files override shared ones, so development servers use the machine-specific value.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "A Client Component renders process.env.DATABASE_URL. The database URL is also set on the server. What appears in the page?",
    "options": [
      "undefined, because the name lacks the NEXT_PUBLIC_ prefix",
      "The database URL",
      "A build error naming the variable",
      "The value from .env.example"
    ],
    "correctIndex": 0,
    "explanation": "Only prefixed names are inlined for browsers, so the secret evaluates as undefined in client code.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "client-components"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "NEXT_PUBLIC_API_URL=https://v9.example.com is corrected in .env.local after deployment, with no rebuild. Which URL do existing browsers keep calling?",
    "options": [
      "https://v9.example.com immediately",
      "The previously inlined URL, until the app is rebuilt and redeployed",
      "No URL; the fetch throws",
      "The server value read per request"
    ],
    "correctIndex": 1,
    "explanation": "Prefixed values are baked into bundles at build time, so editing the file alone cannot change shipped code.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "A Route Handler reads process.env.PAYMENTS_KEY at request time. Ops rotates the key and restarts the container with the new value. Browser code is unaffected because:",
    "options": [
      "The key was never in the client bundle",
      "Restarting clears browser storage",
      "Route handlers run server-side and read the live process environment",
      "NEXT_PUBLIC_ is read at runtime"
    ],
    "correctIndex": 2,
    "explanation": "Server-only names are evaluated per process, so rotation plus restart updates handlers without touching client bundles.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "route-handlers"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "NODE_ENV=production and MODE is defined only in .env.development. A server component logs MODE as:",
    "options": [
      "The development value",
      "The .env value copied from development",
      "An empty production default",
      "undefined, because development files do not load in production"
    ],
    "correctIndex": 3,
    "explanation": "Environment-specific files load only for their matching NODE_ENV, so development-only values are absent in production.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "A teammate commits .env.local containing a payments secret. What should happen to that file and the secret?",
    "options": [
      "Remove it from version control and rotate the exposed secret",
      "Nothing; .env.local is safe in git",
      "Rename it to NEXT_PUBLIC_.env.local",
      "Move it into the public folder"
    ],
    "correctIndex": 0,
    "explanation": "Committed secrets are compromised permanently, so rotation is required alongside ignoring the file going forward.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "A startup module parses process.env with a schema and throws when API_URL is missing. The container crashes on boot with a clear message. What did validation buy the team?",
    "options": [
      "Faster page rendering",
      "A fail-fast error instead of requests failing later with undefined URLs",
      "Automatic secret generation",
      "Client bundle inlining"
    ],
    "correctIndex": 1,
    "explanation": "Booting with invalid configuration shifts failures to deploy time, where they are cheaper and easier to diagnose.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "NEXT_PUBLIC_REGION=eu is in .env.local and =us in .env.production.local. A production build inlines which region?",
    "options": [
      "eu, because local files always win",
      "Neither; prefixed vars cannot be overridden",
      "us, because production-specific files outrank generic local ones in production",
      "undefined, because production ignores files"
    ],
    "correctIndex": 2,
    "explanation": "Priority combines environment specificity with locality, so the production local file wins for a production build.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "A page fetches process.env.NEXT_PUBLIC_API_URL in a Server Component and passes it to a client fetch. Visitors later see requests fail after the variable was removed from .env.local but before a rebuild. Why?",
    "options": [
      "The server kept serving the old inlined client value",
      "The fetch reads .env.example instead",
      "Browsers cache fetch URLs indefinitely",
      "Removal only matters at the next build; the deployed bundle still contains the old string"
    ],
    "correctIndex": 3,
    "explanation": "Client-visible values are compile-time substitutions, so the shipped bundle retains the value from its build moment.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "A .env file is placed in public/ and referenced as /.env from browser code. What goes wrong first?",
    "options": [
      "It is served as a readable static file, leaking its contents",
      "The framework loads it as config with top priority",
      "Browsers refuse to fetch plain text files",
      "The variable becomes server-only automatically"
    ],
    "correctIndex": 0,
    "explanation": "Everything under public is downloadable, so secrets placed there are exposed even if the framework ignores them as config.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "project-structure"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "app/page.tsx assigns a string to a number variable and `next build` runs with default settings. What happens?\n\n```\nconst count: number = \"three\";\n```",
    "options": [
      "Type checking fails the build on the assignment",
      "The string is coerced and the build passes",
      "SWC silently removes the annotation and all checks",
      "Only the editor underline appears, never CI"
    ],
    "correctIndex": 0,
    "explanation": "Type validation is part of the build, so a plain mismatch stops deployment unless ignoreBuildErrors is set.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "An import `@/lib/format` fails to resolve while relative imports work. The tsconfig paths block was deleted. What fixes the alias?",
    "options": [
      "Adding a NEXT_PUBLIC_ variable",
      "Restoring a paths mapping such as \"@/*\": [\"./src/*\"]",
      "Moving the file into public",
      "Disabling strict mode"
    ],
    "correctIndex": 1,
    "explanation": "The compiler resolves @ through the paths table, so removing it breaks every aliased import at once.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "A page reads slug without awaiting params in a current version:\n\n```\nexport default function Page({ params }: { params: Promise<{ slug: string }> }) {\n  return <h1>{params.slug}</h1>;\n}\n```",
    "options": [
      "It works because Promise has a slug property",
      "Next.js awaits params automatically for synchronous pages",
      "TypeScript reports slug does not exist on Promise, and the value would be undefined",
      "The annotation is stripped, hiding the bug in production"
    ],
    "correctIndex": 2,
    "explanation": "Params arrive as a Promise in current versions, so the code must await before reading segment values.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "A Route Handler is annotated `(request: NextRequest)` and reads request.nextUrl.pathname. What type error disappears compared with a plain Request?",
    "options": [
      "pathname must be awaited like params",
      "nextUrl requires a Client Component",
      "Headers become unavailable",
      "nextUrl does not exist on the standard Request type"
    ],
    "correctIndex": 3,
    "explanation": "NextRequest adds the parsed nextUrl property, so accessing it type-checks without casts.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "route-handlers"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "A Server Action is typed `(id: string)` but the client passes a number 42. What protects users at compile time?",
    "options": [
      "The client call site errors because the argument does not match the declared type",
      "Nothing; types are erased before bundling",
      "The server coerces numbers to strings",
      "Serialisation converts it automatically"
    ],
    "correctIndex": 0,
    "explanation": "Shared types between caller and action catch mismatches in the editor and build before runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "server-actions"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "next-env.d.ts was deleted accidentally, then `npm run dev` starts cleanly. What most likely happened?",
    "options": [
      "Dev server ignored TypeScript entirely",
      "Next.js regenerated the declaration file during startup",
      "tsconfig.json was deleted as compensation",
      "SWC created a route for the file"
    ],
    "correctIndex": 1,
    "explanation": "Generated type references are recreated by the tooling, so a missing next-env.d.ts is self-healing.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "With strict enabled, this code fails type checking:\n\n```\nconst user: { name: string } | undefined = maybeUser();\nreturn <p>{user.name}</p>;\n```",
    "options": [
      "Because JSX cannot read object properties",
      "Because maybeUser is a Server Action",
      "Because user may be undefined, and strict null checks flag user.name",
      "Because the annotation uses a union"
    ],
    "correctIndex": 2,
    "explanation": "Strict null checking forces a guard for possibly-undefined values, catching a crash before runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "A legacy .js helper is checked with checkJs: true and JSDoc types. A wrong argument type in a .tsx caller now yields what?",
    "options": [
      "A runtime crash only",
      "Silent coercion to the JSDoc type",
      "A CSS warning",
      "A type error at the call site during build"
    ],
    "correctIndex": 3,
    "explanation": "Enabling checkJs subjects JavaScript to the same checker, so typed callers surface mismatches early.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "ignoreBuildErrors: true is set and the string-to-number assignment from earlier deploys. What is the production risk?",
    "options": [
      "Broken code can ship because the safety net was deliberately removed",
      "None, because SWC also validates types",
      "TypeScript rewrites the value at runtime",
      "Only editors stop underlining"
    ],
    "correctIndex": 0,
    "explanation": "Transpilation strips types without checking them, so ignoring errors trades a safety net for build speed.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "A metadata export is annotated with the Metadata type and a title number is supplied. What happens?",
    "options": [
      "Numbers are stringified for titles",
      "Type checking rejects the numeric title for a string field",
      "The title is dropped silently at runtime",
      "Next.js generates a Client Component"
    ],
    "correctIndex": 1,
    "explanation": "Typing metadata lets the checker enforce the expected shape before any page renders.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "metadata"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Both app/blog/about/page.tsx and app/blog/[slug]/page.tsx exist. Which page answers /blog/about?",
    "options": [
      "The [slug] page with slug \"about\"",
      "The static about page, because literal segments win",
      "Neither; the build rejects the pair",
      "Whichever was imported last by a layout"
    ],
    "correctIndex": 1,
    "explanation": "Exact static matches outrank dynamic captures, reserving parameterised pages for values without a dedicated folder.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "app/shop/shoes/page.tsx renders \"Shoes\" and app/shop/[category]/page.tsx renders the captured category. What does /shop/hats show?",
    "options": [
      "The Shoes page",
      "A 404, because hats has no folder",
      "The dynamic page with category \"hats\"",
      "A redirect to /shop/shoes"
    ],
    "correctIndex": 2,
    "explanation": "Unmatched literal values fall through to the dynamic sibling, which captures hats as its segment parameter.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Only app/reports/layout.tsx and app/reports/Summary.tsx exist, with no page. A request to /reports receives what?",
    "options": [
      "Summary rendered inside the layout",
      "The layout alone as a complete page",
      "A redirect to /",
      "A not-found response, because the segment has no terminal page"
    ],
    "correctIndex": 3,
    "explanation": "Layouts wrap pages rather than replacing them, so without a page file the route has no leaf UI and falls to not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "layouts"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "app/docs/_drafts/page.tsx sits beside app/docs/page.tsx. Which URLs does the drafts page answer?",
    "options": [
      "None; the underscore folder is private to routing",
      "/docs/_drafts",
      "/drafts",
      "Both /docs and /docs/_drafts"
    ],
    "correctIndex": 0,
    "explanation": "Underscore-prefixed folders are excluded from the route table even when they contain a page file.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "app/(store)/cart/page.tsx and app/checkout/page.tsx are visited. What are their URLs?",
    "options": [
      "/(store)/cart and /checkout",
      "/cart and /checkout",
      "/store/cart and /checkout",
      "/cart/store and /checkout"
    ],
    "correctIndex": 1,
    "explanation": "The parenthesised group contributes no path text, while ordinary folder names become segments.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "app/api/stock/route.ts exports GET returning JSON. A browser navigates to /api/stock expecting a page. What happens?",
    "options": [
      "The root layout wraps the JSON in HTML",
      "A compiler error prevents deployment",
      "The JSON response is displayed as the document",
      "Next.js renders an empty page shell"
    ],
    "correctIndex": 2,
    "explanation": "Route handlers answer directly with their response, so navigating there surfaces the raw JSON payload.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "app/a/b/c/page.tsx renders \"Deep\". Which request reaches it?",
    "options": [
      "/c",
      "/a/c",
      "/a/b",
      "/a/b/c"
    ],
    "correctIndex": 3,
    "explanation": "Each ordinary folder contributes a segment, so nested folders concatenate into the full deep path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "A segment ends up with both page.tsx and route.ts after a refactor. What does `next build` do?",
    "options": [
      "Fails with a conflict error for that segment",
      "Serves the page for browsers and JSON for fetch calls",
      "Merges both contracts automatically",
      "Picks route.ts because it sorts later"
    ],
    "correctIndex": 0,
    "explanation": "The framework rejects the ambiguity at build time instead of guessing which contract a request intended.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "app/files/[name]/page.tsx is requested at /files/report.pdf. What is params.name?",
    "options": [
      "\"report\"",
      "\"report.pdf\"",
      "[\"files\", \"report.pdf\"]",
      "undefined, because dots break segments"
    ],
    "correctIndex": 1,
    "explanation": "A single dynamic segment captures the entire piece between slashes, including any dot in the filename.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "app/@panel/page.tsx and app/page.tsx coexist under app/layout.tsx. Visiting / shows the panel?",
    "options": [
      "At /@panel",
      "Nowhere, because slots need route groups",
      "Inside the layout slot prop named panel, without changing the URL",
      "Only after a hard reload to /panel"
    ],
    "correctIndex": 2,
    "explanation": "At-sign folders fill layout slots rather than segments, so their content appears in place while the URL stays at the parent route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "parallel-routes"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "For /shop/cart, in what order do these render?\n\n```\napp/layout.tsx renders Root{children}\napp/shop/layout.tsx renders Shop{children}\napp/shop/cart/page.tsx renders Cart\n```",
    "options": [
      "Root inside Shop inside Cart",
      "Shop only; root layouts do not nest",
      "Cart inside Shop inside Root",
      "Cart inside Root, with Shop beside it"
    ],
    "correctIndex": 2,
    "explanation": "Ancestor layouts wrap descendant content, so the leaf page sits innermost.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "A team-id layout reads params to show the team name. For /teams/alpha/settings, what does it receive?\n\n```\nexport default async function Layout({ children, params }) {\n  const { id } = await params;\n  return <section>{id}{children}</section>;\n}\n```",
    "options": [
      "{ id: \"settings\" } from the leaf page",
      "No params; layouts never receive them",
      "The full URL string",
      "{ id: \"alpha\" } from its own dynamic segment"
    ],
    "correctIndex": 3,
    "explanation": "A dynamic layout captures its own segment value, so the team id is available to shared chrome.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "dynamic-routes"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "A counter lives in app/catalog/template.tsx. Navigating from /catalog/shoes to /catalog/hats does what to the count?",
    "options": [
      "Resets it because templates remount per child navigation",
      "Preserves it like a layout",
      "Moves it into the page component",
      "Throws because templates cannot hold state"
    ],
    "correctIndex": 0,
    "explanation": "Templates receive a fresh instance on each sibling navigation, unlike layouts which persist.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "The root layout returns only\n\n```\n<div>{children}</div>\n```\n\nwith no html or body. What does the build report?",
    "options": [
      "Nothing; the framework injects a document",
      "An error that the root layout must define html and body",
      "A warning that is safe to ignore in production",
      "Pages render as fragments without documents"
    ],
    "correctIndex": 1,
    "explanation": "The root layout replaces the document template, so missing document tags are a structural error.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "app/shell.tsx is a Client Component layout receiving children from a server page, and the child fetches database rows on the server. Where does the fetch run?",
    "options": [
      "In the browser, because the layout is client",
      "Nowhere; children of client layouts cannot fetch",
      "On the server in the child component, passed through as rendered children",
      "In a Route Handler created automatically"
    ],
    "correctIndex": 2,
    "explanation": "Server content passed as children executes server-side before the client layout wraps it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "While /orders/invoice loads, app/orders/loading.tsx shows a skeleton but the orders sidebar from its layout stays visible. Why?",
    "options": [
      "Loading files replace the whole document",
      "Sidebars are rendered by the browser cache",
      "Loading only applies to hard navigations",
      "The boundary sits inside the layout, so shared chrome remains"
    ],
    "correctIndex": 3,
    "explanation": "Segment fallbacks nest inside layouts, preserving ancestor UI while the leaf streams in.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "loading-ui"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "app/(marketing)/layout.tsx provides a header root layout and app/(app)/layout.tsx a sidebar root layout. Visiting /pricing, defined under (marketing), shows?",
    "options": [
      "The marketing header only",
      "Both headers stacked",
      "The sidebar, because app trees outrank groups",
      "No layout, because groups cannot hold roots"
    ],
    "correctIndex": 0,
    "explanation": "Each group supplies its own root layout, so pricing inherits only its group shell.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "route-groups"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "An async layout awaits the current user and renders their name above every settings page. Sibling pages avoid refetching because:",
    "options": [
      "Pages inherit layout variables magically",
      "The shared fetch happens once in the common ancestor layout",
      "Async pages cannot fetch at all",
      "The user is stored in the URL"
    ],
    "correctIndex": 1,
    "explanation": "Fetching in an ancestor makes the result available to the whole subtree through rendered output and shared helpers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "A layout for /docs/[section] renders a breadcrumb using the section param. Navigating from /docs/guides/intro to /docs/guides/advanced does what to that layout?",
    "options": [
      "Unmounted permanently after first navigation",
      "Receives section \"advanced\" because it is the leaf segment name",
      "Remounts with section still \"guides\" and updates only the page",
      "Throws, because layouts cannot read params"
    ],
    "correctIndex": 2,
    "explanation": "The layout stays mounted for children sharing the same section value, while the leaf page slot changes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "dynamic-routes",
      "navigating"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "app/dashboard/layout.tsx renders a nav plus {children}. A click from /dashboard/home to /dashboard/billing keeps the nav because:",
    "options": [
      "Layouts are cached in the browser verbatim",
      "The nav is copied into each page",
      "Next.js reloads the document but restores scroll",
      "The shared layout stays mounted during client navigation"
    ],
    "correctIndex": 3,
    "explanation": "Partial rendering preserves common ancestors, so navigation swaps only the differing child segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "For /authors/mina/books/42, what does this page receive?\n\n```\napp/authors/[author]/books/[bookId]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.author}:{p.bookId}</p>;\n}\n```",
    "options": [
      "{ slug: \"mina/books/42\" }",
      "{ author: \"books\", bookId: \"42\" }",
      "{ id: \"42\" }",
      "{ author: \"mina\", bookId: \"42\" }"
    ],
    "correctIndex": 3,
    "explanation": "Each bracketed folder contributes a named field, so both captured values are available distinctly.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "generateStaticParams returns\n\n```\n[{ slug: \"red\" }, { slug: \"blue\" }]\n```\n\nand dynamicParams is false. What does /colors/green produce?",
    "options": [
      "A 404, because green was not enumerated",
      "A page generated then cached",
      "The red page under the green URL",
      "A redirect to /colors/blue"
    ],
    "correctIndex": 0,
    "explanation": "With on-demand generation disabled, only build-time enumerated values exist.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "With default dynamicParams, /colors/green is requested for the first time and generates successfully. The second request is served how?",
    "options": [
      "Regenerated from scratch every time",
      "From the cached generated output",
      "As a 404 until redeploy",
      "By the nearest static sibling"
    ],
    "correctIndex": 1,
    "explanation": "On-demand generation caches its result, so later requests reuse the materialized page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "caching"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "A layout in app/teams/[team] renders the team name from params. For /teams/blue/members, the layout shows?",
    "options": [
      "\"members\"",
      "undefined",
      "\"blue\"",
      "The leaf page title"
    ],
    "correctIndex": 2,
    "explanation": "The layout captures its own segment value, which remains \"blue\" for all children below it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "layouts"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "generateMetadata awaits params and uppercases the slug. For /notes/hello-world, the emitted title is?",
    "options": [
      "\"hello-world\"",
      "\"Notes\"",
      "undefined",
      "\"HELLO-WORLD\""
    ],
    "correctIndex": 3,
    "explanation": "Metadata generation receives the same captured params, so transformations apply to the captured slug.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "metadata"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "A request arrives for /products/gaming%20laptop against app/products/[name]/page.tsx. What is params.name?",
    "options": [
      "\"gaming laptop\"",
      "\"gaming%20laptop\" literally",
      "[\"gaming\", \"laptop\"]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Routing decodes the segment before capture, so the page receives the human-readable value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "A page looks up params.id in the database, finds nothing, and calls notFound(). For /items/missing the visitor sees?",
    "options": [
      "An empty product page",
      "The nearest not-found UI with a 404 status",
      "A redirect to the items index",
      "The previously viewed item"
    ],
    "correctIndex": 1,
    "explanation": "Missing entities are a normal dynamic-route outcome handled by notFound() rather than rendering empty UI.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "not-found"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "generateStaticParams in a parent layout returns\n\n```\n[{ lang: \"en\" }, { lang: \"fr\" }]\n```\n\nfor app/[lang]/page.tsx. Which URLs pre-render?",
    "options": [
      "/lang/en and /lang/fr",
      "Only /en",
      "/en and /fr",
      "Every possible language"
    ],
    "correctIndex": 2,
    "explanation": "Parent-declared parameters enumerate the dynamic values for descendant pages at build time.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation",
      "layouts"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "app/shop/[category]/page.tsx exists but app/shop/page.tsx does not. Visiting /shop produces?",
    "options": [
      "The dynamic page with an empty category",
      "A redirect to the first category",
      "The last visited category from the session",
      "A not-found response, because the parent segment has no page"
    ],
    "correctIndex": 3,
    "explanation": "A single-segment dynamic child does not satisfy its parent path, so /shop has no terminal page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "routing"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "Two segments are captured and the page returns `${p.region}-${p.city}` for /geo/eu/paris. The rendered text is?",
    "options": [
      "\"eu-paris\"",
      "\"paris-eu\"",
      "\"geo-eu-paris\"",
      "\"undefined-undefined\""
    ],
    "correctIndex": 0,
    "explanation": "Named captures preserve folder order as distinct fields, so region is eu and city is paris.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "For /files/a/b/c.txt against app/files/[...parts]/page.tsx, what is params.parts?",
    "options": [
      "[\"a\", \"b\", \"c.txt\"]",
      "\"a/b/c.txt\"",
      "[\"files\", \"a\", \"b\", \"c.txt\"]",
      "\"c.txt\""
    ],
    "correctIndex": 0,
    "explanation": "A required catch-all collects every remaining segment into an array under the chosen name.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "app/wiki/[[...path]]/page.tsx renders \"Index\" when path is undefined. Visiting /wiki shows?",
    "options": [
      "A 404 because optional catch-alls skip the parent",
      "\"Index\", because the optional segment matches zero pieces",
      "The home page",
      "An error page for undefined params"
    ],
    "correctIndex": 1,
    "explanation": "Optional catch-alls match their parent path with undefined params, which the page branches on.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "For /wiki/react/hooks against app/wiki/[[...path]]/page.tsx, what does the page receive?",
    "options": [
      "path = \"react/hooks\"",
      "path = \"hooks\"",
      "path = [\"react\", \"hooks\"]",
      "path = undefined"
    ],
    "correctIndex": 2,
    "explanation": "Present segments arrive as an array even in the optional form; only the bare parent yields undefined.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "app/assets/[...name]/page.tsx is requested at /assets alone. What happens?",
    "options": [
      "It renders with an empty array",
      "It renders the assets index from the catch-all",
      "It redirects to /assets/name",
      "It does not match; the parent has no page"
    ],
    "correctIndex": 3,
    "explanation": "A required catch-all needs at least one trailing segment, so the bare parent falls through.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "generateStaticParams returns.\n\n```\n\n[{ parts: [\"a\", \"b\"] }, { parts: [\"a\"] }]\n\n```\n\nWhich paths pre-render?",
    "options": [
      "/x/a/b and /x/a for the files segment",
      "/x/a and /x/b",
      "Only /x/a/b",
      "Every two-piece path"
    ],
    "correctIndex": 0,
    "explanation": "Each returned array becomes one concrete trailing path when joined under the parent segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "static-generation"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "A handler at app/api/proxy/[...path]/route.ts reads params.path for /api/proxy/img/logo.png. What does it hold?",
    "options": [
      "\"img/logo.png\"",
      "[\"img\", \"logo.png\"]",
      "undefined",
      "[\"api\", \"proxy\"]"
    ],
    "correctIndex": 1,
    "explanation": "Route handlers receive the same catch-all array, enabling wildcard proxy endpoints.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "route-handlers"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "For /docs/getting%20started against app/docs/[...slug]/page.tsx, the joined slug renders?",
    "options": [
      "\"getting%20started\"",
      "\"docs/getting started\"",
      "\"getting started\"",
      "An error for encoded segments"
    ],
    "correctIndex": 2,
    "explanation": "Pieces are decoded before capture, so joining yields the readable topic path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "A developer renames [...slug] to [...topic] but leaves page code reading params.slug. For /guides/react, what renders?",
    "options": [
      "\"react\" under the old key",
      "A build error forcing the rename to be fixed",
      "Both keys with the same value",
      "undefined topic text, because the capture now lives under params.topic"
    ],
    "correctIndex": 3,
    "explanation": "The folder name is the param key, so renaming it moves the value and stale reads become undefined.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "typescript"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "app/blog/[[...slug]]/page.tsx and app/blog/page.tsx both exist. Visiting /blog is a problem because:",
    "options": [
      "Both pages claim the /blog URL ambiguously",
      "Catch-alls cannot have static siblings",
      "The blog folder needs a layout first",
      "Optional catch-alls require dynamicParams false"
    ],
    "correctIndex": 0,
    "explanation": "One URL needs one terminal page, so the overlapping claim must be resolved by removing one.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "routing"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "app/shop/[[...category]]/page.tsx joins params.category with \"/\" or shows \"All\". For /shop/shoes/red, it displays?",
    "options": [
      "\"All\"",
      "\"shoes/red\"",
      "\"shoes\"",
      "[\"shoes\", \"red\"] as raw text"
    ],
    "correctIndex": 1,
    "explanation": "Joining the captured array reconstructs the trailing path for display or lookup.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "app/(help)/faq/page.tsx renders \"FAQ\". Which URL serves it?",
    "options": [
      "/(help)/faq",
      "/faq",
      "/help/faq",
      "/faq/help"
    ],
    "correctIndex": 1,
    "explanation": "The parenthesised folder adds no path text, so only the faq segment appears in the URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "app/(a)/pricing/page.tsx and app/(b)/pricing/page.tsx both exist. Starting the app produces what?",
    "options": [
      "The a version wins",
      "Both render in sequence",
      "A conflict because /pricing would have two pages",
      "One is served only over HTTPS"
    ],
    "correctIndex": 2,
    "explanation": "Groups do not disambiguate identical URLs, so the duplicate terminal page is a build-time conflict.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Moving app/about/page.tsx into app/(company)/about/page.tsx without moving its layout changes the page how?",
    "options": [
      "URL becomes /company/about",
      "It becomes unroutable",
      "It becomes a parallel slot",
      "URL stays /about; group ancestors now wrap it"
    ],
    "correctIndex": 3,
    "explanation": "The group is URL-transparent but structural, so only layout inheritance can change.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "app/(shop)/[id]/page.tsx is visited at /42. What does the page receive?",
    "options": [
      "{ id: \"42\" }, with the group invisible",
      "{ group: \"shop\", id: \"42\" }",
      "Nothing, because groups block dynamics",
      "{ slug: \"shop/42\" }"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic segments inside groups behave normally; only the group name vanishes from the path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "dynamic-routes"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "app/(admin)/layout.tsx shows a sidebar and app/(admin)/users/page.tsx exists. Visiting /users displays?",
    "options": [
      "Nothing, because admin groups are private",
      "Sidebar wrapping the users page at /users",
      "The sidebar at /(admin)/users",
      "A redirect to /admin/users"
    ],
    "correctIndex": 1,
    "explanation": "Group layouts apply to descendants while the group name stays out of the address.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "A developer renames (_internal) to (internal) expecting privacy. Pages that were hidden now?",
    "options": [
      "Stay hidden because parentheses also opt out",
      "Become parallel slots",
      "Become routable at their inner paths",
      "Return 404 by design"
    ],
    "correctIndex": 2,
    "explanation": "Parentheses organize but do not exclude, unlike the underscore prefix which existed before the rename.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "project-structure"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "app/(public)/page.tsx renders the landing page and app/page.tsx is removed. Visiting / shows?",
    "options": [
      "A 404 because the root page moved",
      "The (public) layout alone",
      "A redirect to /public",
      "The group page, because groups can hold the root segment"
    ],
    "correctIndex": 3,
    "explanation": "A page directly inside a top-level group still defines the root URL, since the group adds no segment.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "app/docs/(guides)/install/page.tsx and app/docs/(reference)/api/page.tsx coexist. Their URLs are?",
    "options": [
      "/docs/install and /docs/api",
      "/docs/guides/install and /docs/reference/api",
      "Only one of them routes",
      "/install and /api"
    ],
    "correctIndex": 0,
    "explanation": "Nested groups are also transparent, so the docs prefix plus leaf segment forms each address.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "app/(one)/layout.tsx and app/(two)/layout.tsx are different root layouts. A page in (two) renders under?",
    "options": [
      "Both root layouts nested",
      "Only the (two) root layout",
      "The alphabetically first root",
      "No root layout; groups cannot be roots"
    ],
    "correctIndex": 1,
    "explanation": "Each group supplies its own root, and routing selects the shell for the group containing the page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "app/(help)/loading.tsx shows help-specific skeletons. Navigating to a help page displays the skeleton?",
    "options": [
      "For every route in the app",
      "Never; loading files cannot live in groups",
      "Only while that grouped segment loads",
      "Only on hard refreshes"
    ],
    "correctIndex": 2,
    "explanation": "Fallback conventions scope to their subtree, including when a group defines them.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "loading-ui"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "app/layout.tsx destructures { children, sidebar, footer }. Which prop receives app/@sidebar/page.tsx?",
    "options": [
      "children",
      "footer",
      "sidebar",
      "None unless imported"
    ],
    "correctIndex": 2,
    "explanation": "The folder name minus @ becomes the layout prop, so sidebar is filled by that slot subtree.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "app/@modal/default.tsx returns null and an intercepted photo opens on soft navigation. Closing the modal soft-navigates back to the feed. What fills @modal then?",
    "options": [
      "The photo dialog again",
      "A 404 page",
      "The children slot content",
      "null from default.tsx, leaving the feed page alone"
    ],
    "correctIndex": 3,
    "explanation": "With no matching modal subpage at the feed URL, the slot fallback renders nothing.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Hard-loading /feed/photo/4 with @modal/default.tsx returning an empty panel and a full photo page in children shows?",
    "options": [
      "The full photo page, with the modal slot using its fallback",
      "The modal dialog over a blank feed",
      "Both stacked twice",
      "A parallel-route conflict error"
    ],
    "correctIndex": 0,
    "explanation": "Direct loads cannot know a modal was intended, so children render the canonical page and the slot falls back.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "app/@analytics/loading.tsx exists while app/@team/page.tsx is slow. Navigating the dashboard does what?",
    "options": [
      "Blocks the whole page on analytics data",
      "Shows the analytics skeleton in its slot while team content streams separately",
      "Shows both loading files merged",
      "Fails because slots cannot load independently"
    ],
    "correctIndex": 1,
    "explanation": "Slot boundaries are independent, so each region streams or falls back on its own schedule.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "A layout receives a slot prop but never renders it. The slot page exists under @filters. What does the visitor see?",
    "options": [
      "The filters content above the page automatically",
      "A build error for the unused prop",
      "Nothing from that slot, because rendering is the layout’s choice",
      "The filters content in the URL bar"
    ],
    "correctIndex": 2,
    "explanation": "Slot props are composition points; omitting one simply drops that region from the result.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "app/@panel/settings/page.tsx exists beside app/page.tsx. Which URL reaches the settings panel?",
    "options": [
      "/@panel/settings",
      "/panel/settings",
      "None; panels only render with children changes",
      "/settings with the panel slot active in its layout"
    ],
    "correctIndex": 3,
    "explanation": "The parent route determines the URL while the layout route fills the panel slot for matching subpaths.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "app/@modal/(.)photo/[id]/page.tsx and app/feed/photo/[id]/page.tsx are paired. Soft-navigating from /feed to /feed/photo/7 shows?",
    "options": [
      "The feed page with the photo dialog in the modal slot",
      "Only the full photo page",
      "Two stacked feeds",
      "A 404 because routes conflict"
    ],
    "correctIndex": 0,
    "explanation": "Interception fills the slot on soft navigation while children keep the underlying feed.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "app/@sidebar/error.tsx exists. The sidebar page throws while the main page is fine. What renders?",
    "options": [
      "The whole app error page",
      "The sidebar error UI in its slot, main content intact",
      "A blank document",
      "The not-found page for /"
    ],
    "correctIndex": 1,
    "explanation": "Per-slot error boundaries contain failures to their region, matching independent navigation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "error-handling"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "A user types /@team into the address bar expecting the team slot page. The result is?",
    "options": [
      "The team slot rendered full-screen",
      "The layout with team forced into children",
      "A 404, because @team is not a URL segment",
      "A redirect to /team"
    ],
    "correctIndex": 2,
    "explanation": "Slot names never form path segments, so that address matches no route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "app/@chart/default.tsx renders \"No chart\" and the current dashboard URL has no chart subpage. The chart region shows?",
    "options": [
      "An unmatched-slot error",
      "The main page duplicated",
      "Nothing until a subpage is added by hand",
      "\"No chart\" from the fallback file"
    ],
    "correctIndex": 3,
    "explanation": "default.tsx is the designated filler for slots with no matching route at the current URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "app/feed/(.)photo/[id]/page.tsx intercepts which canonical route?",
    "options": [
      "/photo/[id]",
      "/feed/[id]",
      "/[id]",
      "/feed/photo/[id]"
    ],
    "correctIndex": 3,
    "explanation": "(.) targets the same level as feed, so the intercepted segment resolves under /feed.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "Inside app/feed/gallery, (..)photo/[id] targets which canonical route?",
    "options": [
      "/feed/photo/[id]",
      "/feed/gallery/photo/[id]",
      "/photo/[id]",
      "/gallery/photo/[id]"
    ],
    "correctIndex": 0,
    "explanation": "One climb from gallery lands at feed level before descending into photo.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Inside app/a/b/c, (..)(..)item/[id] intercepts which route?",
    "options": [
      "/a/b/c/item/[id]",
      "/a/item/[id]",
      "/item/[id]",
      "/b/item/[id]"
    ],
    "correctIndex": 1,
    "explanation": "Two climbs from c reach the a level, then item is appended.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "Inside app/deep/nested/view, (...)photo/[id] intercepts which route?",
    "options": [
      "/deep/nested/view/photo/[id]",
      "/deep/photo/[id]",
      "/photo/[id]",
      "/nested/photo/[id]"
    ],
    "correctIndex": 2,
    "explanation": "Three dots are absolute, targeting the root-level photo segment from any depth.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "A user soft-clicks from /feed to /feed/photo/3, then refreshes. After refresh they see?",
    "options": [
      "The modal still open over the feed",
      "The feed without any photo",
      "A 404 from the intercepting folder",
      "The full photo page at /feed/photo/3"
    ],
    "correctIndex": 3,
    "explanation": "Hard loads bypass interception and resolve the canonical photo page directly.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "Closing the photo modal returns to /feed. The feed scroll position is?",
    "options": [
      "Preserved, because the background page never unmounted",
      "Reset to the top",
      "Lost because the URL changed",
      "Restored from localStorage by the framework"
    ],
    "correctIndex": 0,
    "explanation": "The underlying children content stayed mounted behind the slot, so its UI state survives the overlay.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "app/@modal/(.)login/page.tsx sits under app. Clicking a login link from /pricing soft-navigates to?",
    "options": [
      "/pricing/login",
      "/login as a modal over pricing",
      "/(.)login",
      "Nowhere; interception needs a feed segment"
    ],
    "correctIndex": 1,
    "explanation": "Same-level interception from the root slot overlays login while pricing remains the background page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "A shareable link to /feed/photo/9 is opened in a new tab by a friend. They see?",
    "options": [
      "The modal over someone else’s feed",
      "The feed with a dialog forced open",
      "The standalone photo page",
      "A redirect to /feed"
    ],
    "correctIndex": 2,
    "explanation": "Cold loads have no background context to preserve, so the canonical page is the correct result.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "app/feed/modal/(..)photo/[id] was placed intending /feed/photo/[id]. The extra modal folder makes (..) climb to?",
    "options": [
      "/photo/[id] at the root",
      "/feed/modal/photo/[id]",
      "The layout file",
      "/feed/photo/[id]"
    ],
    "correctIndex": 3,
    "explanation": "Counting is relative to the containing folder, so from feed/modal one climb reaches feed before photo.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "The intercepted dialog contains a link to the canonical photo. Following it with a hard navigation intent via a plain anchor would?",
    "options": [
      "Load the full photo page because it is a document request",
      "Still be intercepted automatically",
      "409 conflict with the slot",
      "Remove the URL entirely"
    ],
    "correctIndex": 0,
    "explanation": "Interception is tied to soft client routing; document requests resolve the canonical route.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "A login form succeeds and renders.\n\n```\n\n<Link href=\"/dashboard\" replace>\n\n```\n\nThe user presses Back. What appears?",
    "options": [
      "The page before login, because replace overwrote the form entry",
      "The login page from history",
      "/dashboard again",
      "A blank history state"
    ],
    "correctIndex": 0,
    "explanation": "Replace swaps the current history entry, so Back skips the transient login screen.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "A product grid link uses object href.\n\n```\n\n{ pathname: \"/item/[id]\", query: { id: \"kb-9\", ref: \"sale\" } }\n\n```\n\nWhich URL is produced?",
    "options": [
      "/item/[id]?id=kb-9&ref=sale",
      "/item/kb-9?ref=sale",
      "/kb-9?ref=sale",
      "/item?id=kb-9"
    ],
    "correctIndex": 1,
    "explanation": "The id fills the bracketed segment while remaining query values become search parameters.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "In production, a footer link to a static /pricing page scrolls into view. What does Link do before any click?",
    "options": [
      "Waits for the click, then fetches everything",
      "Rejects navigation until hover",
      "Downloads the pricing assets in the background via prefetch",
      "Prefetches only after submission"
    ],
    "correctIndex": 2,
    "explanation": "Visible static links are prefetched in production so the subsequent navigation feels instant.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "performance"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "A server-rendered article list maps posts to Link components without any use client file. Clicking one still soft-navigates because:",
    "options": [
      "The whole page secretly became a client component",
      "Anchors always soft-navigate in React",
      "The browser caches the destination",
      "Link is provided as a client component by the framework"
    ],
    "correctIndex": 3,
    "explanation": "Importing a framework client component does not flip its server parent into the client bundle.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "server-components"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "A Link to /docs#install is clicked from the top of /docs. What does the browser do with the hash?",
    "options": [
      "Navigates to the install anchor on the same page",
      "Ignores the hash and reloads",
      "Prefetches the fragment as a separate page",
      "Strips the hash from the URL"
    ],
    "correctIndex": 0,
    "explanation": "Hash hrefs target in-page anchors, so the existing document scrolls instead of routing.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "A middle-click on a Link opens a new tab. Why does that work correctly?",
    "options": [
      "Link manually calls window.open",
      "The rendered element is a real anchor with an href the browser handles natively",
      "Middle-click is converted to router.push",
      "Prefetch opens the tab early"
    ],
    "correctIndex": 1,
    "explanation": "Real anchors preserve native browser gestures that a button-based fake link would break.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "A Link href is \"https://example.com/docs\". What navigation occurs on click?",
    "options": [
      "Client-side routing to an internal mirror",
      "A build-time rewrite to /docs",
      "A normal external document navigation",
      "Prefetch of the external site"
    ],
    "correctIndex": 2,
    "explanation": "Absolute external URLs are left to the browser instead of the internal router.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "A tab bar uses\n\n```\n<Link href=\"/tab/a\" scroll={false}>\n```\n\nto preserve inner scroll. Clicking it keeps?",
    "options": [
      "The previous page vertical position",
      "The footer pinned",
      "The browser zoom level",
      "Nothing; scroll opt-out disables the scroll-to-top step"
    ],
    "correctIndex": 3,
    "explanation": "scroll={false} opts out of the default top reset for interfaces managing their own scroll containers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Query values in an object href contain a space:\n\n```\n\n{ q: \"hello world\" }\n\n```\n\nThe produced URL contains?",
    "options": [
      "Hello%20world encoded safely by the router",
      "A literal space",
      "A plus-only path breaking the route",
      "A truncated query"
    ],
    "correctIndex": 0,
    "explanation": "Structured hrefs serialise and encode values, avoiding invalid URLs from raw interpolation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "A dynamic /reports link enters the viewport in production. Prefetch warms what before the click?",
    "options": [
      "The entire dynamic report data permanently",
      "The route shell up to its loading boundary, not stale final data",
      "Every linked report on the page",
      "Nothing, because dynamic routes never prefetch"
    ],
    "correctIndex": 1,
    "explanation": "Dynamic prefetch is partial by design, warming navigation chrome while keeping data fresh at click time.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "loading-ui"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "A filter button runs.\n\n```\n\nrouter.replace(`/catalog?sort=${value}`, { scroll: false })\n\n```\n\nWhat happens to the grid and scroll?",
    "options": [
      "Full reload to the top",
      "Soft navigation re-rendering with new searchParams while scroll stays put",
      "Only the address bar text changes, data stays stale",
      "A new history entry is stacked"
    ],
    "correctIndex": 1,
    "explanation": "Replace drives a client navigation without a history push or scroll reset, matching filter-style updates.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "On hover, a menu calls router.prefetch(\"/checkout\"). The later click benefits because:",
    "options": [
      "Checkout data is frozen forever",
      "Forms are auto-submitted",
      "The route was warmed in advance, reducing navigation latency",
      "The router cache is bypassed"
    ],
    "correctIndex": 2,
    "explanation": "Prefetching moves route work earlier, so the click resolves against an already-warm payload.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "After editing a profile in a client form, success calls router.refresh(). The header name updates but form state stays because:",
    "options": [
      "Refresh reloads the document",
      "The form was hidden from React",
      "Cookies were cleared",
      "Server payloads are re-requested while the client tree is preserved"
    ],
    "correctIndex": 3,
    "explanation": "Refresh invalidates router/server caches for current data without unmounting client components.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "A nav link compares usePathname() to \"/billing\" on the billing page. The comparison yields?",
    "options": [
      "true, because the current pathname is /billing",
      "\"/invoices\", the next route",
      "null during every client navigation",
      "An object with pathname fields"
    ],
    "correctIndex": 0,
    "explanation": "The hook returns the current path string, enabling straightforward active-state checks.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "For /search?q=react&page=2, a client component logs useSearchParams().get(\"q\"). It logs?",
    "options": [
      "\"page\"",
      "\"react\"",
      "\"2\"",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "The hook exposes the live query string as read-only params for client-side reads.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "A button calls router.back() after a successful checkout. The user lands on?",
    "options": [
      "The home page always",
      "A refreshed checkout page",
      "The previous history entry, as with a browser Back gesture",
      "The login screen"
    ],
    "correctIndex": 2,
    "explanation": "Programmatic back mirrors history traversal, reusing the prior entry and its scroll restoration.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "A statically prerendered page uses useSearchParams with no Suspense boundary around that client component. `next build` reports?",
    "options": [
      "Nothing; static pages opt out automatically",
      "A type error in the layout",
      "Only a performance warning",
      "A missing-suspense error for the client component using search params"
    ],
    "correctIndex": 3,
    "explanation": "Static generation cannot resolve live search params during prerender, so a boundary is required to stream that part.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "streaming"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "A progress bar needs route-change events like Pages Router. In the App Router the team instead uses?",
    "options": [
      "A transition/pending state watching navigation to the slow segment",
      "router.events.on(\"routeChangeStart\")",
      "window.onpopstate exclusively",
      "Link onClick timestamps"
    ],
    "correctIndex": 0,
    "explanation": "App Router models pending navigation with React transitions and loading boundaries rather than a singleton event emitter.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "loading-ui"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "Clicking push from /a to /b, then Back, returns scroll to?",
    "options": [
      "The top of /a always",
      "The position held when leaving /a",
      "The footer of /b",
      "A random offset from prefetch"
    ],
    "correctIndex": 1,
    "explanation": "History entries retain scroll positions, so back navigation restores where the user was.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "A server page tries useRouter from next/navigation in a file without use client. The build fails because:",
    "options": [
      "Routers cannot be used with links",
      "Server pages cannot read URLs at all",
      "Navigation hooks require a Client Component boundary",
      "next/navigation is Pages-only"
    ],
    "correctIndex": 2,
    "explanation": "Browser router state is client-only, so imperative navigation must live behind a use client boundary.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "With config { source: \"/blog/:slug\", destination: \"/posts/:slug\", permanent: true }, a GET to /blog/hello responds?",
    "options": [
      "200 with the blog content",
      "a rewrite keeping /blog/hello visible",
      "308 redirect to /posts/hello",
      "404 because :slug is literal"
    ],
    "correctIndex": 2,
    "explanation": "Permanent config redirects substitute captures and use a cacheable permanent status for the new URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "A Server Component calls permanentRedirect(\"/new-home\") for a moved landing page. The browser receives?",
    "options": [
      "307 to /new-home",
      "302 to /new-home",
      "200 rendering the old page",
      "308 to /new-home"
    ],
    "correctIndex": 3,
    "explanation": "The permanent variant signals a durable move with 308, preserving the request method semantics.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "A request to /api/data is rewritten to https://backend.internal/data. The address bar shows?",
    "options": [
      "/api/data, while content comes from the backend",
      "https://backend.internal/data",
      "/data",
      "A redirect chain warning"
    ],
    "correctIndex": 0,
    "explanation": "External rewrites proxy invisibly, so users keep the first-party URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "A real app/promo/page.tsx exists and an afterFiles rewrite maps /promo to /sale. GET /promo serves?",
    "options": [
      "The rewrite, overriding the filesystem",
      "The real promo page, because afterFiles run only when no file matches",
      "A redirect to /sale",
      "A 409 conflict"
    ],
    "correctIndex": 1,
    "explanation": "afterFiles is the phase for filling gaps, so existing pages take precedence.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "The same real page is targeted by a beforeFiles rewrite to /sale. GET /promo now serves?",
    "options": [
      "The real page",
      "A permanent redirect",
      "/sale content at the /promo URL",
      "The fallback page"
    ],
    "correctIndex": 2,
    "explanation": "beforeFiles runs ahead of filesystem checks, deliberately shadowing the real page.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "A Route Handler runs.\n\n```\n\nNextResponse.redirect(new URL(\"/home\", request.url))\n\n```\n\nFor a request at shop.example.com/old, Location is?",
    "options": [
      "Relative \"/home\"",
      "http://localhost:3000/home",
      "Undefined because handlers need absolute paths typed manually",
      "https://shop.example.com/home"
    ],
    "correctIndex": 3,
    "explanation": "Anchoring to request.url produces an absolute Location on the request origin.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "A Server Action saves an order then calls redirect(\"/orders/9\"). Refreshing the result page does what?",
    "options": [
      "Loads the order view without repeating the mutation",
      "Reposts the order form",
      "Returns to the form",
      "Duplicates the order"
    ],
    "correctIndex": 0,
    "explanation": "Redirect-after-post turns the follow-up into a safe GET, so refreshes are idempotent viewing.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-actions"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "An unauthenticated Server Component calls redirect(\"/login?next=/billing\"). The response is?",
    "options": [
      "A 200 login form inlined",
      "A temporary redirect carrying the next query",
      "A rewrite to /login",
      "The billing page with a warning"
    ],
    "correctIndex": 1,
    "explanation": "redirect() aborts rendering with a 307 to the supplied relative destination including its query.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Proxy redirects /en/* requests lacking a cookie to /en/login before routing. A matching request receives?",
    "options": [
      "The page render, then a client redirect",
      "A rewrite to the login page content",
      "An immediate redirect from proxy code",
      "A 404 from the router"
    ],
    "correctIndex": 2,
    "explanation": "Proxy executes before the route, so its redirect response short-circuits rendering.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "middleware"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "A config redirect uses permanent: false from /event to /event-2026. Browsers and caches treat it as?",
    "options": [
      "Permanent and immutable",
      "A rewrite that hides the destination",
      "Invalid because destinations must be permanent by default",
      "Temporary, so the mapping can later be changed safely"
    ],
    "correctIndex": 3,
    "explanation": "Non-permanent redirects are not cached as durable moves, preserving flexibility for campaigns.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "app/page.tsx (server) imports app/widget.tsx marked \"use client\" and passes { title: \"Hi\" }. Where does Widget run?",
    "options": [
      "Entirely on the server including its hooks",
      "Only during static generation",
      "Nowhere until the user clicks",
      "As a client leaf receiving serializable props"
    ],
    "correctIndex": 3,
    "explanation": "The directive creates a boundary, so Widget hydrates in the browser with the title prop serialized from the server.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "A server page tries to pass an open database connection object to a client badge. What happens?",
    "options": [
      "The boundary rejects non-serializable props; pass plain data instead",
      "It works because objects serialize fully",
      "The connection is recreated in the browser",
      "React warns but ships the socket code"
    ],
    "correctIndex": 0,
    "explanation": "Only serializable shapes cross the wire, so extract the needed fields on the server first.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "app/chart.tsx is \"use client\" and imports ./db to query rows directly. The build reports?",
    "options": [
      "Success; client code may query databases",
      "An error because db is server code pulled into the client graph",
      "Automatic conversion of db to an API route",
      "A warning only in development"
    ],
    "correctIndex": 1,
    "explanation": "Client modules cannot import server-only implementations, so fetching must move to a server parent or handler.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "A server layout renders <ClientShell>{serverArticle}</ClientShell>, where serverArticle is composed in the layout file. The article data fetch runs?",
    "options": [
      "In the browser inside ClientShell",
      "In a service worker",
      "On the server while composing children for the client wrapper",
      "After hydration via effect"
    ],
    "correctIndex": 2,
    "explanation": "Children passed from a server parent execute server-side before crossing as rendered content.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "app/page.tsx imports a heavy charting library only to transform rows on the server and passes plain arrays to a small client chart. Browser bundle impact is?",
    "options": [
      "The heavy library ships to every visitor",
      "Doubled by duplication",
      "Undefined until analyzed",
      "Minimal, because server-only imports stay off the client bundle"
    ],
    "correctIndex": 3,
    "explanation": "Keeping transformation server-side is the standard way to use heavy libraries without client cost.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "performance"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "A server page passes a Server Action function as a prop to a client form. Why is this allowed when ordinary functions are not?",
    "options": [
      "Server Actions are framework references the client can invoke over the network",
      "Functions serialize like strings",
      "The form becomes a server component",
      "Props are evaluated in the browser"
    ],
    "correctIndex": 0,
    "explanation": "Actions cross as invocable references, the designed exception to plain-data prop rules.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "server-actions"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "app/page.tsx (server) renders\n\n```\n<Sidebar>{title}</Sidebar>\n```\n\nwhere Sidebar is a server component importing ./menu-data. The menu fetch runs?",
    "options": [
      "In the browser after mount",
      "On the server as part of the server tree",
      "Only when the sidebar is clicked",
      "In the client router cache"
    ],
    "correctIndex": 1,
    "explanation": "Direct server composition keeps the whole subtree server-executed.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "A component calls window.addEventListener without a directive in a page file. In the App Router this page is a Server Component, so the build?",
    "options": [
      "Allows it because window is polyfilled",
      "Moves the component to the client automatically",
      "Fails because browser globals and hooks are unavailable on the server",
      "Only warns in production"
    ],
    "correctIndex": 2,
    "explanation": "Interactivity must be extracted into a Client Component instead of relying on automatic conversion.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "Importing server-only at the top of a data module and then importing that module from a client file produces?",
    "options": [
      "Silent success with the guard removed",
      "Automatic API route generation",
      "Encryption of the module contents",
      "A build error exposing the boundary violation"
    ],
    "correctIndex": 3,
    "explanation": "The guard exists precisely to fail loudly when server code leaks toward the browser.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "An async server page awaits db.products() and maps rows to <Price products={rows} />, rows being plain objects. The Price client component receives?",
    "options": [
      "Serialized product data it can render and interact with",
      "Live database cursors",
      "The server functions used to query",
      "Nothing until hydration fetches again"
    ],
    "correctIndex": 0,
    "explanation": "Plain result data is the intended payload crossing to interactive leaves.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "A large article page is server-rendered, but its like button needs useState. The smallest correct change is?",
    "options": [
      "Extract the button into its own client leaf file",
      "Add use client to the page file",
      "Convert the article body to client code",
      "Move fetching into the button"
    ],
    "correctIndex": 0,
    "explanation": "Pushing the boundary down to the interactive leaf keeps the article server-side and minimises shipped JS.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "app/shell.tsx (\"use client\") imports app/data-row.tsx which has no directive, and data-row imports a chart library. What ships to the browser?",
    "options": [
      "Only shell.tsx source",
      "Shell plus data-row and the chart library as the client graph",
      "Nothing, because data-row lacked a directive",
      "Only the chart library from CDN"
    ],
    "correctIndex": 1,
    "explanation": "Imports below a boundary join the client bundle transitively, directive or not.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "A server page passes\n\n```\nonClick={() => db.log()}\n```\n\nto a client button prop. The boundary reports?",
    "options": [
      "Success, functions serialize fine",
      "Automatic Server Action conversion",
      "An error: non-serializable prop crossing server to client",
      "A warning only when clicked"
    ],
    "correctIndex": 2,
    "explanation": "Closures cannot cross by value; use a Server Action reference or a plain serializable prop instead.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "A client accordion wraps server-rendered article content passed as children. Where was the article fetched?",
    "options": [
      "In the accordion after mount",
      "In a route handler auto-created for it",
      "Nowhere; children cannot carry fetched content",
      "On the server parent, then passed through the boundary as rendered children"
    ],
    "correctIndex": 3,
    "explanation": "Composition lets interactive chrome surround server content without importing server modules client-side.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "A \"use client\" theme toggle in the root layout keeps its dark-mode state while navigating between child pages because:",
    "options": [
      "The shared client layout remains mounted during soft navigation",
      "State is stored in cookies",
      "Each page re-reads localStorage on mount",
      "Layouts are static HTML"
    ],
    "correctIndex": 0,
    "explanation": "Mounted ancestors preserve client state across child route changes.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "layouts"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "A server component imports a client Tabs component and passes tabsdata as plain arrays. Tabs hydrates because its file begins with?",
    "options": [
      "\"use server\"",
      "\"use client\"",
      "No directive is ever needed for hydration",
      "\"use cache\""
    ],
    "correctIndex": 1,
    "explanation": "The directive on the Tabs module itself makes it the client boundary within the server page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "A client file imports node:fs to read a config at module scope. Production build outcome?",
    "options": [
      "Succeeds; Node APIs are polyfilled",
      "Converts fs to a fetch call",
      "Fails because Node built-ins are unavailable in the browser bundle",
      "Only fails in development"
    ],
    "correctIndex": 2,
    "explanation": "Client graph code runs in browsers where filesystem APIs do not exist, so the bundler rejects it.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "A client counter shows 5 in server-rendered HTML, then after hydration still shows 5 before any click. That is because:",
    "options": [
      "useState initialisers run only on the client after load",
      "The counter was converted to static HTML",
      "Hydration was skipped entirely",
      "Hydration replays initial state from the server render"
    ],
    "correctIndex": 3,
    "explanation": "Client components render once on the server for first paint, then hydrate with matching initial state.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "A Pages Router page uses useState with no directive anywhere. It works because:",
    "options": [
      "Pages Router pages are client components by default",
      "Directives are optional in App Router pages too",
      "useState was polyfilled by the router",
      "The file is actually a Server Component"
    ],
    "correctIndex": 0,
    "explanation": "The directive only exists to opt out of the App Router server default; Pages pages start client-side.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "pages-router"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "A client widget imports a server component file to render inside itself. The correct restructure is?",
    "options": [
      "Keep the import; boundaries are advisory",
      "Render the server component in a server parent and pass it as children",
      "Add use server to the widget",
      "Move the widget into public"
    ],
    "correctIndex": 1,
    "explanation": "Server content must be composed outside the client graph and handed in as already-rendered children.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "A page needs product and reviews, both independent:\n\n```\nconst [p, r] = await Promise.all([fetchProduct(id), fetchReviews(id)]);\n```\nHow do the requests run?",
    "options": [
      "Strictly one after the other",
      "In parallel, both started before awaiting",
      "Only if the component is client-side",
      "Reviews waits for the product render"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all starts independent work together, eliminating an avoidable waterfall.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "A page calls preload(id) without awaiting, renders a header, and the child awaits getItem(id) built with React cache(). Why preload?",
    "options": [
      "To refetch twice for consistency",
      "To disable memoization",
      "To start the request during header work so the child await resolves sooner",
      "To move the fetch to the browser"
    ],
    "correctIndex": 2,
    "explanation": "Preloading overlaps network latency with rendering, and cache() guarantees both sides share one result.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Two sibling server components fetch the same product URL with identical GET options in one render. How many network requests occur?",
    "options": [
      "Two, one per component",
      "Zero, because siblings share props",
      "One per browser tab",
      "One, due to request memoization"
    ],
    "correctIndex": 3,
    "explanation": "Identical GETs are memoised per render pass, collapsing duplicates into a single request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "A page must fetch the user, then that user’s orders using the user id. Awaiting user first is?",
    "options": [
      "Necessary because orders depend on the user result",
      "A bug that Promise.all fixes",
      "Required only in client components",
      "Avoidable by fetching orders with no filter"
    ],
    "correctIndex": 0,
    "explanation": "Dependent queries cannot start until their input exists, so the sequence is intrinsic, not accidental.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "A server fetch returns status 500 with a JSON error body, and the code never checks res.ok. The page likely renders?",
    "options": [
      "The error boundary automatically",
      "Error fields as if they were product data",
      "A blank page from React",
      "A redirect to /500"
    ],
    "correctIndex": 1,
    "explanation": "fetch resolves on HTTP errors, so unchecked code mistakes error payloads for successful data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "error-handling"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "A server page starts fetch(url) without await and passes the promise to a client component using use(). The client shows?",
    "options": [
      "undefined permanently",
      "The server source code",
      "A suspended fallback, then the resolved data",
      "A hydration error by design"
    ],
    "correctIndex": 2,
    "explanation": "Handing over the in-flight promise lets the client suspend on the same server-started request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components",
      "streaming"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "A dashboard client component uses SWR to poll notifications every 30 seconds, while marketing pages fetch on the server. The split is justified because:",
    "options": [
      "SWR is required by the framework",
      "Server fetching cannot read URLs",
      "Polling disables static generation everywhere",
      "Per-user live data suits client fetching; public content suits server rendering"
    ],
    "correctIndex": 3,
    "explanation": "Freshness and personalisation needs differ per surface, so the fetching side should differ too.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "A layout fetches the session user once with a cached helper and every settings page reads the same helper. Underlying queries per request?",
    "options": [
      "One, shared through cache()",
      "One per page plus one per layout",
      "Zero, because layouts cannot fetch",
      "Two, because memoization is per component"
    ],
    "correctIndex": 0,
    "explanation": "Wrapping the query in React cache() shares the result across the whole render tree.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching",
      "layouts"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "A slow recommendations component fetches inside itself under Suspense, while hero content above it is static. Visitors first see?",
    "options": [
      "Nothing until recommendations finish",
      "The hero immediately, falling back only around recommendations",
      "An error for the whole page",
      "The recommendations skeleton replacing the hero"
    ],
    "correctIndex": 1,
    "explanation": "Component-level fetching with a nearby boundary streams fast sections without waiting for slow ones.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "After a Server Action mutation, the page must show fresh server data. The action commonly calls revalidatePath because:",
    "options": [
      "Client fetching is banned after mutations",
      "Actions cannot return data",
      "Cached server reads need invalidation to reflect the write",
      "The router must be rebuilt"
    ],
    "correctIndex": 2,
    "explanation": "Writes must invalidate the reads that would otherwise serve stale cached content.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "Two components in one render fetch https://api.example.com/config with cache: \"force-cache\". On the second fetch in the same production request sequence, what happens?",
    "options": [
      "A second network request is issued",
      "The response is rejected for duplication",
      "The memoised/cached response is reused without another fetch",
      "The page becomes dynamic"
    ],
    "correctIndex": 2,
    "explanation": "Identical fetches collapse through memoization and the force-cache Data Cache entry established by the first.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "A \"use cache\" helper getMenu(locale) is called with \"en\" then \"fr\" in one deployment. How many underlying queries run at most?",
    "options": [
      "One total, first locale wins",
      "Unlimited, caching ignores arguments",
      "Zero after the first build",
      "One per distinct argument while fresh"
    ],
    "correctIndex": 3,
    "explanation": "Serialised arguments key separate entries, so each locale computes once and caches independently.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "A page renders Date.now() but also reads headers(). In production, why is every request fresh?",
    "options": [
      "headers() is a dynamic API, opting the route out of static caching",
      "Date.now disables caching",
      "Static routes are never cached",
      "The clock bypasses React cache"
    ],
    "correctIndex": 0,
    "explanation": "Per-request inputs force dynamic rendering, so no build-time payload can be reused for all visitors.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers",
      "static-generation"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "A static page prerendered at build shows the build timestamp to every visitor until revalidation. Which cache holds that rendering?",
    "options": [
      "Browser HTTP cache only",
      "The Full Route Cache storing the static payload",
      "Request memoization",
      "The image optimizer cache"
    ],
    "correctIndex": 1,
    "explanation": "Full Route Cache serves the identical prerendered result, which is why the build-time value persists.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "Entries tagged \"products\" are cached on three pages. revalidateTag(\"products\") runs. What refreshes next time?",
    "options": [
      "Only the calling page",
      "The entire server cache including sessions",
      "All entries sharing the products tag",
      "Nothing, tags need path calls too"
    ],
    "correctIndex": 2,
    "explanation": "Tag invalidation is group-based, expiring every matching entry across routes at once.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "Soft-navigating away and pressing Back returns instantly to a previously viewed page. Which layer enables that speed?",
    "options": [
      "Database query cache",
      "The image cache",
      "Service worker precaching",
      "The client Router Cache holding the visited route payload"
    ],
    "correctIndex": 3,
    "explanation": "Visited route payloads retained client-side make history traversal reuse the earlier tree.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "navigating"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "cacheLife(\"hours\") is applied to a stats helper. Compared with \"days\", its entries are expected to?",
    "options": [
      "Expire sooner, matching a shorter freshness profile",
      "Never expire",
      "Cache only in the browser",
      "Skip tag invalidation"
    ],
    "correctIndex": 0,
    "explanation": "Profiles encode different stale windows, so hourly data refreshes more frequently than daily data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "A \"use cache\" function returns the current user’s orders keyed only by function name. Two logged-in users risk?",
    "options": [
      "Twice the cache hits",
      "Seeing whichever user’s orders were cached first if identity is not in the key",
      "Automatic per-user partitioning by the framework",
      "A build error in production"
    ],
    "correctIndex": 1,
    "explanation": "Shared caching without identity-aware keys is a correctness and privacy hazard for per-user data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "```\nfetch(url, { cache: \"force-cache\" })\n```\n\nis called first at build for a config endpoint. A later production request reuses it because:",
    "options": [
      "Browsers cache server fetches",
      "React memoizes across processes",
      "The Data Cache persists the response across requests",
      "The URL is added to public assets"
    ],
    "correctIndex": 2,
    "explanation": "force-cache stores the response in the server Data Cache for reuse by subsequent renders.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "Within a single render, getUser() wrapped in React cache() is invoked by layout and page. Underlying user queries?",
    "options": [
      "One per component",
      "Zero, cache() fetches itself",
      "One per navigation forever",
      "One total for that request"
    ],
    "correctIndex": 3,
    "explanation": "React cache memoizes per request, so all consumers share the first computation.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "A Server Action updates a post then calls revalidatePath(\"/blog/[slug]\", \"page\"). Which pages regenerate on next visit?",
    "options": [
      "Only the literal /blog/[slug] URL",
      "The home page only",
      "Every route in the app",
      "All generated blog post pages matching the template"
    ],
    "correctIndex": 3,
    "explanation": "The dynamic template targets the whole family of generated post pages for regeneration.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "After revalidateTag(\"products\"), the next visitor to a product list sees?",
    "options": [
      "Regenerated product data fetched fresh",
      "Stale products until the deploy",
      "A 404 for tagged pages",
      "The tag name rendered as content"
    ],
    "correctIndex": 0,
    "explanation": "Invalidated tagged entries are regenerated on demand at the next request.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "A webhook POST /api/revalidate checks a secret header, then calls revalidatePath(\"/news\"). A request with a wrong secret receives?",
    "options": [
      "Successful invalidation anyway",
      "Rejection without invalidating, because verification failed",
      "A redirect to /news",
      "The news page content"
    ],
    "correctIndex": 1,
    "explanation": "Authenticated webhooks are the guardrail that keeps strangers from forcing cache churn.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "ISR page with revalidate 60 is requested at t=61, then again after background work completes. What do the two visitors see?",
    "options": [
      "Both see brand-new content blocking",
      "First sees 404, second sees content",
      "First sees stale content instantly, second sees regenerated content",
      "Both see the build-time version forever"
    ],
    "correctIndex": 2,
    "explanation": "Stale-while-revalidate serves the aged copy first and swaps in the regeneration for later requests.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "A product appears in a cached fetch tagged \"catalog\" and in a header also tagged \"catalog\". One revalidateTag(\"catalog\") refreshes?",
    "options": [
      "Only the fetch response, not rendered pages",
      "Only the header",
      "Nothing until timers expire",
      "Both surfaces sharing the tag on their next renders"
    ],
    "correctIndex": 3,
    "explanation": "Tag groups unite every dependent entry, regardless of which component fetched it.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "An action saves a settings change and revalidates the path, but the open tab still shows old values until:",
    "options": [
      "A refresh or navigation re-requests the route payload",
      "The tab is closed forever",
      "The server restarts",
      "CSS is recompiled"
    ],
    "correctIndex": 0,
    "explanation": "Invalidation affects future requests; mounted client trees need a refresh to pull the new payload.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "navigating"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "revalidatePath(\"/dashboard\", \"page\") runs after a billing action. The billing leaf page regenerates next visit, while about pages?",
    "options": [
      "Also regenerate",
      "Are unaffected, because invalidation was page-scoped",
      "Return 404",
      "Lose their layouts"
    ],
    "correctIndex": 1,
    "explanation": "Page scope limits the blast radius to the named route’s leaf.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "A fetch uses.\n\n```\n\nnext: { revalidate: 30, tags: [\"menu\"] }\n\n```\n\nThirty seconds pass with no tag invalidation. The next request?",
    "options": [
      "Must wait for redeploy",
      "Throws because tags expired",
      "Regenerates after serving or fetching fresh per the stale window",
      "Reads the tag as data"
    ],
    "correctIndex": 2,
    "explanation": "Time-based expiry and tags are independent triggers for the same entry’s regeneration.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "An editor changes content in an external CMS with no webhook. The ISR page eventually updates because:",
    "options": [
      "The CMS pushes to browsers",
      "Tags detect external edits automatically",
      "Static pages poll the CMS directly",
      "Its revalidation interval expires and regeneration refetches"
    ],
    "correctIndex": 3,
    "explanation": "Time-based revalidation is the safety net for changes the app did not originate.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "A mutation action updates the database, revalidates the list path, then redirects to it. The destination shows?",
    "options": [
      "Fresh data, because invalidation precedes the redirect render",
      "Pre-mutation cached data",
      "An error from the redirect-after-write",
      "The form again"
    ],
    "correctIndex": 0,
    "explanation": "Ordering invalidation before the follow-up GET guarantees the viewed page reflects the write.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "A build prerenders a marketing page with no dynamic APIs. In production the build output marks it static, meaning requests are served from?",
    "options": [
      "The pre-rendered payload without re-rendering",
      "A fresh server render per visitor",
      "The browser cache only",
      "A client-side replica"
    ],
    "correctIndex": 0,
    "explanation": "Static routes skip per-request rendering because their payload already exists from build time.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "output: \"export\" plus a default-optimised remote Image in a page. `next build`?",
    "options": [
      "Succeeds silently with optimised images",
      "Errors/reminds that the image optimizer needs unoptimized or a custom loader for exports",
      "Converts the image to a route handler",
      "Downloads the image into public automatically"
    ],
    "correctIndex": 1,
    "explanation": "Request-time optimization cannot run on a static host, so exports require opting out or supplying a loader.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "images"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "A page reads (await headers()).get(\"x-region\") to choose content. Its production type is?",
    "options": [
      "Fully static",
      "Client-only",
      "Dynamic, because the header varies per request",
      "Export-only"
    ],
    "correctIndex": 2,
    "explanation": "Per-request headers cannot be known at build, so such routes render dynamically.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "headers"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "A statically generated page contains a client counter. A visitor can click the counter because:",
    "options": [
      "Static pages ship no JavaScript",
      "The counter is re-rendered per click on the server",
      "Static generation includes a SPA fallback",
      "Client components hydrate on top of the pre-rendered HTML"
    ],
    "correctIndex": 3,
    "explanation": "Static refers to HTML production, not an absence of client interactivity.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "generateStaticParams enumerates locales \"en\" and \"fr\" for app/[lang]/page.tsx. After build, which responses are served from prerendered payloads?",
    "options": [
      "/en and /fr",
      "Only /en",
      "Any language the visitor prefers",
      "None until first request"
    ],
    "correctIndex": 0,
    "explanation": "Each enumerated combination produces a concrete pre-rendered page.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "After `next build` with output export, a static host is pointed at which folder?",
    "options": [
      ".next/server",
      "out/",
      "public/",
      "The project root"
    ],
    "correctIndex": 1,
    "explanation": "The export writes a self-contained static site to out/, ready for any static file host.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "A page branches on searchParams.q to show results. At build time its type becomes?",
    "options": [
      "Static for the empty query",
      "A client component automatically",
      "Dynamic, because q arrives per request",
      "An export-only route"
    ],
    "correctIndex": 2,
    "explanation": "Unbounded query values cannot be prerendered, so the route renders per request.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "navigating"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "```\nexport const dynamic = \"force-static\"\n```\n\nis added to a fetch-backed page. In production the fetch result is treated as?",
    "options": [
      "Refetched for every visitor",
      "Sent only to the browser",
      "Blocked by the router",
      "Cached as static build data"
    ],
    "correctIndex": 3,
    "explanation": "Force-static asserts the route’s payload is build-time data, heavily caching its fetches.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "A static shell shows the user’s name fetched client-side after load. The name was not in build output because:",
    "options": [
      "Per-user data must arrive client-side on a shared static page",
      "Builds cannot contain text",
      "Names are encrypted at build",
      "Static pages forbid personalization entirely"
    ],
    "correctIndex": 0,
    "explanation": "Shared prerenders exclude identity; client deltas personalise after delivery.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "A catalogue generateStaticParams returns 500 slugs and the build takes minutes generating pages. The cost driver is?",
    "options": [
      "Browser hydration speed",
      "Producing 500 concrete prerenders at build time",
      "CDN cache misses",
      "Client router cache size"
    ],
    "correctIndex": 1,
    "explanation": "Build time scales with enumerated routes because each one is rendered up front.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "A page exports revalidate = 45 and shows a build counter. Visits at t=0, t=20, t=46, and after regeneration show counters?",
    "options": [
      "0, 20, 46, 46 with blocking at 46",
      "0, 0, 0 stale-triggering, then the regenerated value",
      "0, 20, 46, 47 all fresh blocking",
      "0 until redeploy"
    ],
    "correctIndex": 1,
    "explanation": "Inside the window the cached copy serves; the first post-expiry request serves stale while regenerating for the next.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "revalidate = false is exported and the database changes. Visitors see new data only after?",
    "options": [
      "45 seconds automatically",
      "Their next click",
      "A redeploy or explicit on-demand invalidation",
      "Browser cache expiry"
    ],
    "correctIndex": 2,
    "explanation": "False disables timed regeneration, so freshness requires a rebuild or deliberate invalidation.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "revalidate = 0 on a weather page makes each visit?",
    "options": [
      "Serve build-time weather forever",
      "Regenerate in the background only",
      "Return the static export",
      "Render fresh server data per request"
    ],
    "correctIndex": 3,
    "explanation": "Zero turns off the ISR window, effectively requesting dynamic rendering.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "A new slug /posts/launch is requested after deploy with default dynamicParams. It is generated, then:",
    "options": [
      "Cached and subject to the route’s ISR expiry",
      "Deleted after one view",
      "Served only to the requester forever uncached",
      "Redirected to a static sibling"
    ],
    "correctIndex": 0,
    "explanation": "On-demand generation feeds the same ISR cache lifecycle as build-time pages.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "dynamic-routes"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "At t=10 inside a 600s window, a webhook calls revalidateTag for the page’s tag. The next request sees?",
    "options": [
      "Old content until t=600",
      "Freshly regenerated content, because on-demand bypasses the timer",
      "A 404 trigger page",
      "Only the webhook response"
    ],
    "correctIndex": 1,
    "explanation": "On-demand invalidation expedites regeneration regardless of where the timer stands.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "The same ISR config is deployed as output: \"export\" to a file host. Regeneration after expiry?",
    "options": [
      "Works from the static files",
      "Happens in each visitor’s browser",
      "Cannot run, because no server exists to regenerate",
      "Triggers a GitHub Actions build"
    ],
    "correctIndex": 2,
    "explanation": "ISR needs a runtime to re-render expired routes; static exports freeze at build output.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "Two visitors arrive just after expiry. What does the second typically receive if regeneration already finished?",
    "options": [
      "The same stale copy always",
      "A loading skeleton forever",
      "A redirect to home",
      "The regenerated page"
    ],
    "correctIndex": 3,
    "explanation": "Once background regeneration completes, the cache holds the fresh payload for subsequent requests.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "A catalogue page uses revalidate = 3600 and editors publish corrections hourly with a tag webhook. Typical freshness is?",
    "options": [
      "Hourly at worst, but webhook-tagged changes appear on the next request after invalidation",
      "Exactly one hour always",
      "Never, because tags override timers permanently",
      "Real-time per keystroke"
    ],
    "correctIndex": 0,
    "explanation": "Combining both triggers gives a bounded staleness window with instant known-change updates.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "A visitor at expiry receives stale content and immediately complains the fix is missing. The correct explanation is:",
    "options": [
      "ISR failed silently",
      "Their request triggered background regeneration; the following request gets the fix",
      "The page was never cached",
      "Timers run only at midnight"
    ],
    "correctIndex": 1,
    "explanation": "Stale-while-revalidate intentionally trades that one response’s freshness for zero added latency.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "A page exports revalidate = 120 but reads cookies to personalise a banner. The personalised part forces?",
    "options": [
      "Pure static serving for everyone",
      "Automatic output export",
      "Dynamic rendering for the personalised route",
      "Client-only routing"
    ],
    "correctIndex": 2,
    "explanation": "Per-request cookie input conflicts with one cached payload, so ISR alone cannot personalise it.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "cookies",
      "static-generation"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "A page has a static header and a slow async chart inside Suspense. The first flushed chunk contains?",
    "options": [
      "The finished chart only",
      "Nothing until the chart resolves",
      "The header and the chart fallback",
      "An error boundary message"
    ],
    "correctIndex": 2,
    "explanation": "The shell and fallback flush early; the chart chunk replaces the fallback when ready.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "app/reports/loading.tsx exists and /reports page awaits data. Soft-navigating from /home shows immediately?",
    "options": [
      "A blank browser window",
      "The home page frozen forever",
      "A full document reload spinner",
      "The reports skeleton inside the shared layout"
    ],
    "correctIndex": 3,
    "explanation": "Segment loading boundaries provide instant feedback while the destination streams.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "One giant Suspense wraps both a fast title and a slow table. The title’s first paint is delayed by?",
    "options": [
      "The slow table, because both share the fallback",
      "Nothing, boundaries are per component automatically",
      "The layout only",
      "Client hydration"
    ],
    "correctIndex": 0,
    "explanation": "Coarse boundaries couple siblings to the slowest member; splitting them restores independent streaming.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "A slow async layout awaits a menu fetch before returning children. Visitors see the shell only after?",
    "options": [
      "The page resolves, menus stream later by default",
      "The menu resolves, because descendants wait on the layout",
      "Hydration completes",
      "The router cache expires"
    ],
    "correctIndex": 1,
    "explanation": "Ancestor awaits gate the subtree; wrapping the slow menu itself in Suspense inside the layout fixes the stall.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "layouts"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "Two sibling sections each have Suspense; the left resolves in 100ms, the right in 2s. At 150ms the screen shows?",
    "options": [
      "Nothing at all",
      "Both fallbacks",
      "Left content plus the right fallback",
      "Right content only"
    ],
    "correctIndex": 2,
    "explanation": "Independent boundaries stream completions as they finish, not in lockstep.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "A streamed recommendations component throws and app/error.tsx wraps the segment. The user sees?",
    "options": [
      "The shell replaced by a browser error",
      "The fallback skeleton forever",
      "A redirect to /500 route handler",
      "The error UI for that region while the shell remains"
    ],
    "correctIndex": 3,
    "explanation": "Error boundaries participate in streaming, swapping just the failed subtree.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "A static shell is prerendered and a personalised greeting streams in a Suspense hole. This is the Partial Prerendering shape because:",
    "options": [
      "The shell caches while the dynamic hole resolves per request",
      "The whole page is static",
      "The greeting is client-only",
      "The shell is exported to files"
    ],
    "correctIndex": 0,
    "explanation": "Static shell plus streamed dynamic holes is the defining hybrid of partial prerendering.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "Total page data still takes 3s, but the header paints at 100ms via streaming. Which metric improves most directly?",
    "options": [
      "Total transfer size",
      "Time to first byte/first paint perception",
      "Database latency",
      "JavaScript bundle size"
    ],
    "correctIndex": 1,
    "explanation": "Streaming front-loads visible progress even when completion time is unchanged.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "loading.tsx is placed in app/feed but navigation targets /orders without one. The clicked link shows?",
    "options": [
      "The feed skeleton on orders",
      "A global error",
      "No segment skeleton, because orders defines none",
      "The feed page itself"
    ],
    "correctIndex": 2,
    "explanation": "Loading files scope to their own segment subtree only.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui",
      "routing"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "A fallback renders a server component skeleton with the same dimensions as the coming table. Its purpose beyond spinners is?",
    "options": [
      "To cache the table data",
      "To start the fetch twice",
      "To disable hydration",
      "To reserve layout space and reduce shift when content lands"
    ],
    "correctIndex": 3,
    "explanation": "Size-matched fallbacks keep layout stable while streamed content replaces the placeholder.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "An edge handler imports node:fs to read a template. In production it fails because:",
    "options": [
      "fs needs a Client Component",
      "Handlers cannot read files ever",
      "The import name forgot .js",
      "The Edge Runtime lacks Node filesystem APIs"
    ],
    "correctIndex": 3,
    "explanation": "Edge isolates expose Web standards, not Node’s filesystem, so file work belongs on the Node runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "A geo-redirect handler with runtime \"edge\" reads forwarded region headers and returns a redirect near the user. Why edge fits?",
    "options": [
      "The work is tiny, latency-sensitive and uses Web APIs only",
      "It needs a database socket",
      "It renders a full page per country",
      "It stores state in globals"
    ],
    "correctIndex": 0,
    "explanation": "Header reads and redirects are exactly the lightweight, proximity-sensitive work isolates excel at.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "An edge handler signs payloads with crypto.subtle.digest. This works because:",
    "options": [
      "Node crypto is polyfilled by Next.js",
      "Web Crypto is part of the Edge Runtime API surface",
      "Ciphers are disabled at the edge",
      "Handlers run ReactDOMServer"
    ],
    "correctIndex": 1,
    "explanation": "Standard Web Crypto replaces Node crypto for digest and signing tasks at the edge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "A minute-long report computation is moved to an edge handler and times out. The better home is?",
    "options": [
      "A Client Component",
      "A static export",
      "The Node.js runtime or a background job designed for long work",
      "Proxy middleware"
    ],
    "correctIndex": 2,
    "explanation": "Edge CPU budgets suit short work; sustained computation belongs on Node or queued workers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Module-level mutable counters in an edge handler give inconsistent totals across requests because:",
    "options": [
      "Counters are encrypted",
      "React strict mode resets them",
      "Fetch clears module state",
      "Isolates are ephemeral, so globals do not reliably persist"
    ],
    "correctIndex": 3,
    "explanation": "Never store authoritative state in edge globals; use an external store instead.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "A handler uses a TCP Postgres driver with runtime \"edge\". The deploy fails or errors because:",
    "options": [
      "Raw TCP sockets are not available in the Edge Runtime",
      "Postgres forbids edge regions",
      "Drivers require TypeScript",
      "Handlers cannot query databases anywhere"
    ],
    "correctIndex": 0,
    "explanation": "Socket-based drivers need Node networking; edge data access goes through HTTP-based clients or stays on Node.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "data-fetching"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Removing runtime = \"edge\" from a handler that reads local files makes it run on?",
    "options": [
      "The browser",
      "The default Node.js runtime, restoring Node APIs",
      "A static host",
      "The Pages Router worker"
    ],
    "correctIndex": 1,
    "explanation": "Node is the default runtime, so dropping the export moves execution back to full Node APIs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "An edge A/B handler buckets users by a cookie header and rewrites to a variant. Latency benefits come from:",
    "options": [
      "Rendering variants in the browser",
      "Caching variants in globals",
      "Deciding at the edge before origin work begins",
      "Disabling TLS termination"
    ],
    "correctIndex": 2,
    "explanation": "Request shaping near the user avoids an origin round trip for a header-sized decision.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "middleware"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "A native Node addon is imported by an edge route. The build/deployment problem is:",
    "options": [
      "Native addons need client hydration",
      "Addons only work in Pages Router",
      "The addon must be moved to public",
      "Native modules are unsupported in isolates"
    ],
    "correctIndex": 3,
    "explanation": "Isolates run sandboxed Web-standard code, excluding native Node binaries.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "An edge route returns Response.json({ region }) from request headers for a nearby CDN probe. Its advantage over Node is mostly?",
    "options": [
      "Lower cold-start and closer execution for a trivial response",
      "Stronger consistency guarantees",
      "Automatic database access",
      "Static generation of JSON"
    ],
    "correctIndex": 0,
    "explanation": "Trivial, latency-sensitive responses are where isolate startup wins matter most.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "headers"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "app/api/users/[id]/route.ts GET awaits params for /api/users/8 and returns { id }. The JSON body is?",
    "options": [
      "{ \"id\": \"8\" }",
      "{ \"id\": 8 }",
      "{}",
      "{ \"id\": \"users\" }"
    ],
    "correctIndex": 0,
    "explanation": "Captured segment values are strings, so the handler echoes id as \"8\".",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "Only GET is exported in app/items/route.ts. A DELETE request to /items receives?",
    "options": [
      "The GET handler’s response",
      "405 Method Not Allowed",
      "A page render error",
      "A redirect to /items"
    ],
    "correctIndex": 1,
    "explanation": "Unimplemented verbs do not inherit the GET export; the framework rejects them explicitly.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "A POST handler awaits request.json() for body {\"qty\":2} and returns total qty*10. The response body is?",
    "options": [
      "{ \"qty\": 2 }",
      "The raw request text",
      "{ \"total\": 20 }",
      "An empty 204"
    ],
    "correctIndex": 2,
    "explanation": "Handlers parse the incoming body and compute the outgoing JSON themselves.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "data-fetching"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "GET /api/search?q=shoes reaches a handler reading request.nextUrl.searchParams.get(\"q\"). It returns?",
    "options": [
      "\"search\"",
      "null",
      "The full URL object",
      "\"shoes\""
    ],
    "correctIndex": 3,
    "explanation": "NextRequest parses the query, so q reads shoes from the request URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "navigating"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "A handler builds.\n\n```\n\nNextResponse.json({ ok: true }, { status: 201 })\n\n```\n\nThe client receives?",
    "options": [
      "201 with the JSON body",
      "200 with the body",
      "204 with no body",
      "A redirect carrying the JSON"
    ],
    "correctIndex": 0,
    "explanation": "Init options set the status while the helper serializes the payload.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "A handler sets a cookie via response.cookies.set(\"session\", \"abc\"). Where is it delivered?",
    "options": [
      "In the JSON body",
      "As a Set-Cookie header on the response",
      "Into localStorage automatically",
      "Only on the next GET by the server"
    ],
    "correctIndex": 1,
    "explanation": "NextResponse cookie helpers emit proper Set-Cookie headers the browser stores.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "cookies"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "A GET handler returns Response.json({ version: 2 }) using no headers, cookies or request data. Production treats it as?",
    "options": [
      "Always dynamic per request",
      "Client-rendered",
      "Cacheable static by default",
      "An error needing force-static"
    ],
    "correctIndex": 2,
    "explanation": "Without dynamic APIs, GET handlers can be prerendered and cached like static routes.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "The same handler reads (await cookies()).get(\"cart\"). Its caching posture becomes?",
    "options": [
      "Still fully static",
      "Export-only",
      "Client cached forever",
      "Dynamic, because cookies vary per request"
    ],
    "correctIndex": 3,
    "explanation": "Dynamic APIs opt the handler out of static caching for that resource.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "cookies",
      "caching"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "A form POST handler awaits request.formData() and reads file fields. Why formData instead of json()?",
    "options": [
      "Multipart forms need the FormData parser to expose fields and files",
      "Both parse identically",
      "json() is banned in handlers",
      "FormData auto-saves uploads"
    ],
    "correctIndex": 0,
    "explanation": "Choosing the parser matching the submitted encoding is a handler responsibility.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "forms"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "app/api/stock/route.ts exists beside app/api/stock/page.tsx after a refactor. `next build`?",
    "options": [
      "Serves JSON to fetch and HTML to browsers",
      "Fails because page and route cannot share a segment",
      "Merges them into one contract",
      "Picks page.tsx silently"
    ],
    "correctIndex": 1,
    "explanation": "A segment must choose page rendering or endpoint responses; the conflict is a build error.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "pages/api/echo.ts branches on req.method === \"POST\" and returns req.body. A POST with JSON {\"a\":1} receives?",
    "options": [
      "A 404 because methods need separate files",
      "The parsed body echoed as JSON",
      "The raw stream object serialised",
      "A redirect to the same path"
    ],
    "correctIndex": 1,
    "explanation": "Default parsing turns JSON bodies into req.body objects before the handler runs.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "A handler allows only POST and otherwise calls res.status(405).end(). A GET request receives?",
    "options": [
      "The POST logic anyway",
      "200 because GET is default",
      "405 with an empty body",
      "A rendered error page"
    ],
    "correctIndex": 2,
    "explanation": "Manual method guards are how single-function handlers enforce their verb surface.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "pages/api/docs/[...slug].ts handles /api/docs/a/b. req.query.slug is?",
    "options": [
      "\"a/b\"",
      "\"b\"",
      "undefined",
      "[\"a\", \"b\"]"
    ],
    "correctIndex": 3,
    "explanation": "Catch-all API files collect the remainder into a query array under the folder name.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "catch-all-routes"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "A create handler runs.\n\n```\n\nres.status(201).json({ id: \"7\" })\n\n```\n\nThe client sees?",
    "options": [
      "201 Created with the JSON body",
      "200 with an id field",
      "A redirect to /api",
      "An empty response"
    ],
    "correctIndex": 0,
    "explanation": "The helper chain sets status and serialises the payload in one call.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "```\nconfig = { api: { bodyParser: false } }\n```\n\nis exported. Inside the handler, req.body is?",
    "options": [
      "Parsed JSON as usual",
      "Undefined; the raw stream must be read manually",
      "A FormData object",
      "The query string"
    ],
    "correctIndex": 1,
    "explanation": "Disabling the parser is for raw payload cases such as verifying webhook signatures.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "configuration"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "A handler sets res.setHeader(\"Set-Cookie\", \"theme=dark; Path=/\"). The browser stores theme because:",
    "options": [
      "React hydration reads res headers",
      "Cookies are derived from the JSON body",
      "The response carries a standard Set-Cookie header",
      "req.cookies is writable server state"
    ],
    "correctIndex": 2,
    "explanation": "Header-based cookie setting is the Pages API mechanism for login-style responses.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "cookies"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "For GET /api/items/42?verbose=true, req.query in pages/api/items/[id].ts contains?",
    "options": [
      "{ id: \"42\" } only",
      "{ verbose: \"true\" } only",
      "{}",
      "{ id: \"42\", verbose: \"true\" }"
    ],
    "correctIndex": 3,
    "explanation": "Segment values and real query parameters merge into one req.query object.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "A handler wraps logic in try/catch and on failure calls.\n\n```\n\nres.status(500).json({ error })\n\n```\n\nA database throw yields?",
    "options": [
      "A controlled 500 JSON response",
      "A crashed server process",
      "The nearest error.tsx boundary",
      "A hang with no response"
    ],
    "correctIndex": 0,
    "explanation": "API routes manage their own errors because no React boundary renders their output.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "error-handling"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "res.redirect(307, \"/new-home\") runs in a Pages API handler. The client receives?",
    "options": [
      "A rendered page at /new-home",
      "A 307 redirect response to that location",
      "JSON describing the redirect",
      "A rewrite keeping the URL"
    ],
    "correctIndex": 1,
    "explanation": "The res helper emits a real redirect response unlike in-page navigation calls.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "During migration, pages/api/ping.ts (req, res) becomes app/api/ping/route.ts. Its GET export must now?",
    "options": [
      "Keep res.status().json()",
      "Render JSX into a layout",
      "Return a Response such as Response.json({ pong: true })",
      "Export a default component"
    ],
    "correctIndex": 2,
    "explanation": "Route Handlers return web Responses from named method exports, replacing the res helper style.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Each row renders.\n\n```\n\n<form action={deletePost.bind(null, post.id)}>\n\n```\n\nClicking Delete on post 9 runs the action with?",
    "options": [
      "No id; the row is unknown to the server",
      "The whole post object from the browser",
      "Id 9 bound before the submitted form fields",
      "A query string id"
    ],
    "correctIndex": 2,
    "explanation": "Bound arguments travel with the action reference, identifying the target row server-side.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "An inline action inside a server page captures a productId prop and deletes that product. The client never sends productId because:",
    "options": [
      "It is read from cookies",
      "Forms inject props automatically",
      "URLs always contain ids",
      "The closure captured it on the server when defined"
    ],
    "correctIndex": 3,
    "explanation": "Inline server actions close over server scope, avoiding trust in client-supplied identifiers.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "useOptimistic shows a new todo instantly, then the action rejects it for a duplicate. The UI ends up?",
    "options": [
      "Reverting to the authoritative list without the optimistic item",
      "Stuck showing the phantom todo",
      "Duplicating the todo",
      "Redirecting to an error page"
    ],
    "correctIndex": 0,
    "explanation": "Optimistic state is provisional; the server result reconciles or rolls it back.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "An action validates input and returns { error: \"Title required\" } consumed by useActionState. The form displays?",
    "options": [
      "A thrown framework error page",
      "The returned error state beside the input",
      "Nothing, because actions cannot return state",
      "A silent success"
    ],
    "correctIndex": 1,
    "explanation": "Returning serializable validation state is the designed feedback channel for action forms.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "With JavaScript disabled, submitting a Server Action form still works because the browser performs?",
    "options": [
      "An RPC websocket call",
      "Nothing until scripts load",
      "A native form POST to the action endpoint",
      "A prefetched GET navigation"
    ],
    "correctIndex": 2,
    "explanation": "Progressive enhancement means the no-JS path is a plain HTTP submission.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "A save action updates the database, revalidates the list, then calls redirect(\"/posts\"). The user lands on?",
    "options": [
      "The form with values intact",
      "An error because redirect follows a write",
      "The same URL reposting the form",
      "The refreshed posts list after the mutation"
    ],
    "correctIndex": 3,
    "explanation": "Redirect-after-post is the canonical completion flow for action mutations.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "redirects-rewrites",
      "revalidation"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "An action checks currentUser() and throws when the resource belongs to someone else. A crafted direct invocation receives?",
    "options": [
      "The authorisation failure, because checks live in the endpoint",
      "The other user’s data anyway",
      "A client render of the form",
      "Automatic ownership transfer"
    ],
    "correctIndex": 0,
    "explanation": "Endpoint-level authorisation is the only boundary a direct caller cannot bypass.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "A client button wraps the action call in startTransition and reads isPending. During the server round trip the button?",
    "options": [
      "Freezes the whole UI thread",
      "Shows pending/disabled state while staying responsive",
      "Navigates away immediately",
      "Retries the action repeatedly"
    ],
    "correctIndex": 1,
    "explanation": "Pending state from transitions is how slow actions communicate without blocking interaction.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "An action module marked \"use server\" also exports const VERSION = 1. The build outcome?",
    "options": [
      "VERSION is shared with the client",
      "VERSION becomes an action argument",
      "An error: only async functions may be exported",
      "The directive is ignored for constants"
    ],
    "correctIndex": 2,
    "explanation": "Module-wide action files expose functions only; constants have no endpoint representation.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "typescript"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "A client component imports saveName from a \"use server\" file and calls it on click. Where does saveName execute?",
    "options": [
      "In the browser bundle",
      "In a service worker",
      "During static prerendering",
      "On the server via the action endpoint"
    ],
    "correctIndex": 3,
    "explanation": "Imported actions are remote references; execution stays server-side regardless of the caller.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "matcher is [\"/admin/:path*\"]. Which requests run the proxy?",
    "options": [
      "Only /admin exactly",
      "Every request except admin",
      "No requests; arrays disable matching",
      "/admin and everything beneath it"
    ],
    "correctIndex": 3,
    "explanation": "The :path* pattern covers the admin subtree while leaving other routes ungated.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Proxy reads a session cookie; absent on /dashboard it returns a redirect to /login?next=/dashboard. An anonymous visit gets?",
    "options": [
      "A redirect before dashboard renders",
      "The dashboard page with a warning",
      "A rewrite showing login content at /dashboard",
      "A 404 for missing cookies"
    ],
    "correctIndex": 0,
    "explanation": "Auth gating at the proxy short-circuits rendering with a redirect response.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "cookies",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "Proxy sets x-locale from Accept-Language via NextResponse.next request headers. A server page reads it with headers() and gets?",
    "options": [
      "The original browser Language header name changed arbitrarily",
      "The proxy-set x-locale value for this request",
      "undefined always, headers are read-only everywhere",
      "The locale from CSS"
    ],
    "correctIndex": 1,
    "explanation": "Overwritten request headers flow downstream, handing locale context to server components.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "matcher \"/((?!api|_next/static|_next/image|favicon.ico).*)\" — a request for /_next/static/chunk.js runs proxy?",
    "options": [
      "Yes, all requests run it",
      "Only in development",
      "No, the negative lookahead excludes static chunks",
      "Only for POST"
    ],
    "correctIndex": 2,
    "explanation": "The exclusion pattern keeps asset traffic away from request gating entirely.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Proxy rewrites /old-home internally to /home. The visitor’s address bar after loading shows?",
    "options": [
      "/home",
      "A blank URL",
      "The proxy file path",
      "/old-home while home content renders"
    ],
    "correctIndex": 3,
    "explanation": "Rewrites map destinations server-side without changing the visible URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Proxy adds X-Frame-Options via response.headers.set before NextResponse.next(). Every matched page receives?",
    "options": [
      "The security header on its response",
      "The header only in dev",
      "A cookie named X-Frame-Options",
      "Nothing, response headers are ignored"
    ],
    "correctIndex": 0,
    "explanation": "Response-header setting is how proxy hardens all matched responses centrally.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "Based on a theme cookie, proxy rewrites /page to /page-dark. Two visitors with different cookies see?",
    "options": [
      "Identical content always",
      "Different internal variants under the same visible URL",
      "A redirect loop",
      "Their cookies deleted"
    ],
    "correctIndex": 1,
    "explanation": "Cookie-driven rewrites personalise routing invisibly while metadata stays in headers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "cookies",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "A heavy database check runs in proxy without a matcher on a mostly static site. The cost lands on?",
    "options": [
      "Build time only",
      "Only logged-in routes",
      "Every matched request, including assets and pages that never needed it",
      "Image optimization"
    ],
    "correctIndex": 2,
    "explanation": "Unscoped interception multiplies per-request work; matchers exist to bound that blast radius.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Proxy returns NextResponse.next() unchanged for /about. Rendering proceeds because:",
    "options": [
      "The proxy rendered the page itself",
      "A redirect was issued internally",
      "The matcher excluded /about",
      "Passing through lets routing and rendering continue normally"
    ],
    "correctIndex": 3,
    "explanation": "next() is the explicit continue signal in the interception flow.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "Two matcher patterns are [\"/account/:path*\", \"/checkout/:path*\"]. A request to /pricing runs proxy?",
    "options": [
      "No, it matches neither pattern",
      "Yes, arrays always run everywhere",
      "Only on POST",
      "Only after login"
    ],
    "correctIndex": 0,
    "explanation": "Array matchers are a union of their patterns; unmatched paths skip the proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "Two checked checkboxes share name=\"tag\" with values \"a\" and \"b\". The action collects them via?",
    "options": [
      "formData.getAll(\"tag\") returning [\"a\", \"b\"]",
      "formData.get(\"tag\") returning both",
      "formData.tags array",
      "Cookies named tag"
    ],
    "correctIndex": 0,
    "explanation": "Repeated names form a multi-value entry that getAll materialises as an array.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "A file input named avatar submits photo.png. formData.get(\"avatar\") yields?",
    "options": [
      "The string \"photo.png\"",
      "A File object describing the upload",
      "A server filesystem path",
      "undefined until stored"
    ],
    "correctIndex": 1,
    "explanation": "File fields arrive as File entries carrying name, type and content for validation.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "A tampered hidden input changes id from 5 to 9 before submit. A safe delete action responds by?",
    "options": [
      "Deleting post 9 because the form said so",
      "Ignoring ids entirely",
      "Verifying the current user owns the target and rejecting otherwise",
      "Redirecting without checking"
    ],
    "correctIndex": 2,
    "explanation": "Hidden inputs are client-controlled, so ownership validation is part of the action.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "A Submit component using useFormStatus is rendered beside, not inside, the form. Its pending flag reads?",
    "options": [
      "True during submission from context sharing",
      "An error thrown by the hook",
      "The server action return value",
      "False, because status only flows to descendants"
    ],
    "correctIndex": 3,
    "explanation": "Form status is scoped to descendants; siblings above the form see the default idle state.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "A signup action signature is (prevState, formData) returning { error }. After a bad submit, useActionState exposes?",
    "options": [
      "The returned error object as current state",
      "The thrown error only",
      "The previous form DOM",
      "A fresh redirect"
    ],
    "correctIndex": 0,
    "explanation": "State threading turns returned validation results into renderable feedback.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Save and Delete buttons in one form carry name=\"intent\". Clicking Delete submits intent as?",
    "options": [
      "\"save\", the first button",
      "\"delete\", the clicked submitter’s value",
      "Both values",
      "Nothing, buttons need JS"
    ],
    "correctIndex": 1,
    "explanation": "Native submission includes only the activated submitter, distinguishing the two intents.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "An uncontrolled title input uses defaultValue=\"Draft\" and no onChange. Typing works and submission sends?",
    "options": [
      "Nothing until React state syncs",
      "The defaultValue forever",
      "The current DOM value as FormData",
      "A controlled-component warning"
    ],
    "correctIndex": 2,
    "explanation": "Uncontrolled inputs keep values in the DOM, which FormData reads at submit time.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "A search page uses <form action=\"/search\"> with method get and input name=\"q\". Submitting navigates to?",
    "options": [
      "A Server Action endpoint",
      "The same page without a URL change",
      "A POST body page",
      "/search?q=typed-value as a new URL"
    ],
    "correctIndex": 3,
    "explanation": "GET forms encode fields into the query string, producing a shareable results URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "navigating"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Iterating formData.entries() after submitting name=Ada and role=admin visits?",
    "options": [
      "Both name and role entries in submission order",
      "Only the name entry",
      "Headers first, then fields",
      "Nothing, entries are client-only"
    ],
    "correctIndex": 0,
    "explanation": "The entries iterator exposes every successful control’s name/value pair.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "A client Submit child inside the form disables itself from useFormStatus pending while the action runs. The server parent renders the form because:",
    "options": [
      "Pending requires server components",
      "The boundary child handles interactivity while the form structure stays server-composed",
      "Forms cannot contain client children",
      "useFormStatus works without nesting"
    ],
    "correctIndex": 1,
    "explanation": "Splitting the button into a client descendant pairs server form ownership with live pending UI.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "A Server Action runs.\n\n```\n\n(await cookies()).set(\"session\", \"tok\", { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" })\n\n```\n\nThe browser response carries?",
    "options": [
      "A localStorage entry",
      "A Set-Cookie with those flags protecting the session",
      "A query parameter",
      "Nothing, actions cannot set cookies"
    ],
    "correctIndex": 1,
    "explanation": "Actions produce responses, so hardened cookie flags travel back as Set-Cookie instructions.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "A page reads (await cookies()).get(\"theme\")?.value with no theme cookie sent. It renders?",
    "options": [
      "The string \"theme\"",
      "A build error",
      "undefined through optional chaining, handled by the UI",
      "The default cookie from public"
    ],
    "correctIndex": 2,
    "explanation": "Absent cookies read as undefined, so optional chaining yields a safe empty branch.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "A logout handler calls (await cookies()).delete(\"session\"). Browsers remove it when path and domain?",
    "options": [
      "Are ignored entirely",
      "Are replaced with /logout",
      "Cannot be known, so deletion fails",
      "Match the values used when it was set"
    ],
    "correctIndex": 3,
    "explanation": "Cookie identity includes path and domain, so deletion must target the same identity.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "A Server Component attempts (await cookies()).set(\"x\", \"1\") during render. The framework?",
    "options": [
      "Errors because server components cannot set cookies while rendering",
      "Sends the cookie with the streamed HTML",
      "Defers it to the client",
      "Stores it in the Router Cache"
    ],
    "correctIndex": 0,
    "explanation": "Response-mutating cookie writes belong in handlers or actions, not render functions.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Proxy reads request.cookies.get(\"locale\")?.value to pick a rewrite. The value came from?",
    "options": [
      "localStorage synced by React",
      "The Cookie header parsed by the wrapped request",
      "A build-time constant",
      "The response being constructed"
    ],
    "correctIndex": 1,
    "explanation": "Proxy inspects incoming cookies before routing to decide the request’s path.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "middleware"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "getAll() on the cookie store for a request with theme and cart returns?",
    "options": [
      "Only the first cookie",
      "An array of raw header strings",
      "Both cookie entries by name",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The store enumerates every parsed cookie rather than just singular lookups.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "A cookie is set with path \"/shop\". A request to /admin carries that cookie?",
    "options": [
      "Yes, paths are decorative",
      "Only for POST",
      "Only with secure: true removed",
      "No, browsers scope sending by the cookie path"
    ],
    "correctIndex": 3,
    "explanation": "Path scoping is enforced by the browser when deciding which URLs receive the cookie.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "A Route Handler reads theme via (await cookies()).get(\"theme\") to personalise JSON. That read opts the handler into?",
    "options": [
      "Dynamic per-request handling",
      "Static caching",
      "Output export",
      "Client rendering"
    ],
    "correctIndex": 0,
    "explanation": "Cookie-dependent responses vary per visitor and cannot be one cached payload.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "Setting maxAge: 0 in\n\n```\ncookies().set(\"promo\", \"\", { maxAge: 0, path: \"/\" })\n```\n\neffectively?",
    "options": [
      "Makes the cookie permanent",
      "Expires the promo cookie immediately",
      "Doubles its lifetime",
      "Marks it httpOnly"
    ],
    "correctIndex": 1,
    "explanation": "Zero max-age is the standard immediate-expiry instruction to browsers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "Client code tries document.cookie to read a session cookie set with httpOnly: true. It finds?",
    "options": [
      "The session value",
      "An encrypted token",
      "No readable entry for that cookie in document.cookie",
      "The server logs"
    ],
    "correctIndex": 2,
    "explanation": "HttpOnly deliberately hides cookies from JavaScript while browsers still send them to the server.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "client-components"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Config headers() sets X-Content-Type-Options: nosniff for source \"/:path*\". A page response carries it because:",
    "options": [
      "Pages must opt in per component",
      "Browsers add it by default",
      "Config headers apply to matching responses centrally",
      "The header only applies in dev"
    ],
    "correctIndex": 2,
    "explanation": "Declarative config attaches the header to every matching response without page code.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "A Server Component calls (await headers()).set(\"x-frame-options\", \"DENY\") to harden output. What happens?",
    "options": [
      "The response gains the header",
      "The header is queued for the next render",
      "It becomes a cookie",
      "It fails: the returned headers are read-only for incoming requests"
    ],
    "correctIndex": 3,
    "explanation": "Response hardening lives in config, proxy or handler responses, not render-time mutation.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "Behind a trusted proxy, a handler reads x-forwarded-for as \"203.0.113.7, 10.0.0.2\". The originating client is best identified as?",
    "options": [
      "203.0.113.7, the first entry appended by the trusted chain",
      "10.0.0.2, the last hop",
      "The Host header",
      "undefined behind proxies"
    ],
    "correctIndex": 0,
    "explanation": "Trusted proxies append hops, so the first address represents the original client.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "A handler logs (await headers()).get(\"USER-AGENT\") for a client sending User-Agent: Bot/1. Header name casing?",
    "options": [
      "Must match exactly or return null",
      "Is case-insensitive per Headers semantics",
      "Throws on uppercase names",
      "Only lowercase names exist"
    ],
    "correctIndex": 1,
    "explanation": "Header lookup normalises case, so conventional uppercase constants are safe.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "h.get(\"x-missing\") with no such request header returns and `?? \"anon\"` yields?",
    "options": [
      "\"\" then \"\"",
      "undefined then \"anon\" despite types",
      "null then \"anon\"",
      "An exception"
    ],
    "correctIndex": 2,
    "explanation": "Nullish fallback handles the documented null for absent headers.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "A route handler returns NextResponse.json(body) after response.headers.set(\"Cache-Control\", \"public, max-age=60\"). Clients receive?",
    "options": [
      "JSON without caching hints",
      "A redirect instead of JSON",
      "The header only on POST",
      "The JSON with the explicit Cache-Control header"
    ],
    "correctIndex": 3,
    "explanation": "Handler-constructed responses are where per-endpoint cache headers belong.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "A page branches on Accept-Language from headers() however the same URL previously was static. Now production renders it?",
    "options": [
      "Dynamic per request",
      "Static with the first visitor’s language",
      "Client-only always",
      "As an exported file"
    ],
    "correctIndex": 0,
    "explanation": "Language-dependent output varies per request, defeating one shared prerender.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Proxy sets request header x-user-role=admin for a trusted session. A page reading headers().get(\"x-user-role\") sees?",
    "options": [
      "The browser’s original role header",
      "admin, overwritten by proxy for downstream code",
      "null, because proxies cannot set headers",
      "Only the cookie value"
    ],
    "correctIndex": 1,
    "explanation": "Request-header overwriting is the sanctioned proxy-to-render channel.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "middleware"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Config headers apply Cache-Control only to source \"/api/:path*\". A page at /about receives that header?",
    "options": [
      "Yes, config headers are global",
      "Only in development",
      "No, the pattern scopes it to API responses",
      "Only after a redirect"
    ],
    "correctIndex": 2,
    "explanation": "Path patterns bound the policy to the intended response family.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "A Route Handler reads request.headers.get(\"content-type\") for \"application/json\" before parsing. Where did it come from?",
    "options": [
      "next/headers() store",
      "A cookie",
      "The response it will build",
      "The incoming web Request delivered to the handler"
    ],
    "correctIndex": 3,
    "explanation": "Handlers inspect the raw request directly, including its content type.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Layout metadata title is\n\n```\n{ default: \"Trail Shop\", template: \"%s · Trail Shop\" }\n```\n\nand a page sets title \"Boots\". The rendered <title> is?",
    "options": [
      "\"Trail Shop\"",
      "\"%s · Trail Shop\"",
      "\"Boots\"",
      "\"Boots · Trail Shop\""
    ],
    "correctIndex": 3,
    "explanation": "Child string titles flow through the ancestor template while defaults serve title-less pages.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "A page sets title: { absolute: \"Checkout\" } under that same template layout. The title becomes?",
    "options": [
      "\"Checkout\"",
      "\"Checkout · Trail Shop\"",
      "\"Trail Shop\"",
      "\"%s Checkout\""
    ],
    "correctIndex": 0,
    "explanation": "Absolute titles deliberately bypass ancestor templates for exact control.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "metadataBase is https://shop.example.com and openGraph.images is \"/og/boots.png\". Crawlers receive?",
    "options": [
      "\"/og/boots.png\"",
      "https://shop.example.com/og/boots.png",
      "Relative to the current page path",
      "Nothing, images need absolute literals"
    ],
    "correctIndex": 1,
    "explanation": "metadataBase resolves relative asset paths against the site origin.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "generateMetadata uses parent to read the layout title and appends the slug. Why pass parent?",
    "options": [
      "To mutate the layout component",
      "To fetch cookies",
      "To build the child title from resolved ancestor metadata",
      "To skip params"
    ],
    "correctIndex": 2,
    "explanation": "The parent argument delivers the already-resolved ancestor metadata for composition.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "A page exports.\n\n```\n\nmetadata = { robots: { index: false, follow: false } }\n\n```\n\nSearch engines are told to?",
    "options": [
      "Index it with nofollow links",
      "Cache it forever",
      "Render it statically",
      "Not index the page and not follow its links"
    ],
    "correctIndex": 3,
    "explanation": "Robots fields become crawler directives for that segment specifically.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "Layout sets description \"All gear\", a page sets only title \"Tents\". The emitted description is?",
    "options": [
      "\"All gear\" inherited from the layout",
      "Empty",
      "\"Tents\"",
      "The slug"
    ],
    "correctIndex": 0,
    "explanation": "Field-level merging keeps ancestor defaults the page did not override.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "alternates.canonical is \"/gear\" with metadataBase set. The canonical link resolves to?",
    "options": [
      "A relative href with no host",
      "The absolute canonical URL on the metadataBase origin",
      "The page title",
      "The nearest parent URL"
    ],
    "correctIndex": 1,
    "explanation": "Canonical alternates resolve against metadataBase like other relative metadata URLs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "A separate\n\n```\nexport const viewport = { themeColor: \"#111827\", width: \"device-width\" }\n```\n\nis added. Its theme-color belongs where?",
    "options": [
      "Inside metadata.title",
      "In a CSS variable only",
      "In the viewport meta generated by the viewport export",
      "In robots metadata"
    ],
    "correctIndex": 2,
    "explanation": "Viewport settings live in their own export in current App Router conventions.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "generateImageMetadata returns three ids for an opengraph-image segment. Social meta includes?",
    "options": [
      "Only the first image",
      "No images because generation is static-only",
      "Images from the public folder instead",
      "Three generated image variants for the segment"
    ],
    "correctIndex": 3,
    "explanation": "Multiple descriptors expand the convention into several social image assets.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "A page and its generateMetadata both call a React-cache()wrapped getPost(slug). Database queries run?",
    "options": [
      "Once per render, shared by both",
      "Twice, once per consumer",
      "Zero, metadata runs at build only",
      "Once per visitor forever"
    ],
    "correctIndex": 0,
    "explanation": "Memoised helpers align metadata and body on a single underlying fetch.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "A 1200x800 hero Image declares width={1200} height={800}. Before the file arrives, the space reserved matches?",
    "options": [
      "The 3:2 aspect ratio, preventing a shift",
      "A square placeholder",
      "The full viewport",
      "Nothing until dimensions are measured by JS"
    ],
    "correctIndex": 0,
    "explanation": "Known dimensions reserve the true aspect box, so late pixels do not push surrounding content.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "With fill, the parent is position:relative, width 100%, aspect-ratio 16/9. The image behaves as?",
    "options": [
      "Its natural pixel size, overflowing the box",
      "Covering the parent box while object-fit governs cropping",
      "A floated thumbnail",
      "hidden until hover"
    ],
    "correctIndex": 1,
    "explanation": "Fill pins the image to the positioned parent, whose aspect box now drives layout.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "remotePatterns allows https cdn.example.com pathname \"/media/**\". Which src is permitted?",
    "options": [
      "http://cdn.example.com/media/a.png",
      "https://cdn.example.com/private/a.png",
      "https://cdn.example.com/media/a.png",
      "https://other.example.com/media/a.png"
    ],
    "correctIndex": 2,
    "explanation": "Every pattern field must match, so only the https media path on that host qualifies.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "A remote hero uses placeholder=\"blur\" with no blurDataURL. Production reports?",
    "options": [
      "A generated blur automatically",
      "Silent removal of the prop",
      "A client-rendered skeleton instead",
      "An error that remote blur placeholders need blurDataURL"
    ],
    "correctIndex": 3,
    "explanation": "The optimizer cannot invent a blur sample for arbitrary remote files, so the prop requires data.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "A statically imported PNG is rendered without width or height props. That is allowed because:",
    "options": [
      "The import carries intrinsic dimensions known at build time",
      "Dimensions are optional everywhere",
      "fill mode is implied",
      "The browser measures after load"
    ],
    "correctIndex": 0,
    "explanation": "Static imports expose width and height from the asset itself, satisfying layout reservation without props.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "A thumbnail grid below the fold uses default loading. On initial load the browser tends to?",
    "options": [
      "Download every thumbnail eagerly",
      "Defer offscreen thumbnails until near the viewport",
      "Block first paint on all of them",
      "Use priority for each one"
    ],
    "correctIndex": 1,
    "explanation": "Lazy-by-default spends bandwidth on visible content first.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "An LCP hero sets quality={50} instead of the default. Expected effect versus default quality?",
    "options": [
      "Larger files, sharper edges",
      "No change to bytes",
      "Smaller payload with possible compression artifacts",
      "Conversion to SVG"
    ],
    "correctIndex": 2,
    "explanation": "Quality directly trades fidelity for transferred bytes in optimized variants.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "A user-uploaded SVG is passed to next/image remote src without enabling SVG support. The optimizer?",
    "options": [
      "Serves it sanitised automatically",
      "Converts it to PNG",
      "Renders it as a Client Component",
      "Rejects it because SVG serving is opt-in for security"
    ],
    "correctIndex": 3,
    "explanation": "Potential script content in SVG makes framework serving an explicit, cautious opt-in.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "A decorative divider image uses alt=\"\". Screen readers treat it as?",
    "options": [
      "Decorative and skipped",
      "An image named empty",
      "A broken image error",
      "A heading"
    ],
    "correctIndex": 0,
    "explanation": "Empty alt is the semantic signal for purely decorative images.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "sizes=\"(max-width: 768px) 100vw, 50vw\" is set on a two-column desktop card image. A phone favours candidates near?",
    "options": [
      "50vw of phone width",
      "100vw, the full-width mobile slot",
      "The largest candidate always",
      "A blurred placeholder only"
    ],
    "correctIndex": 1,
    "explanation": "The media condition matches the phone layout, telling the browser the image renders full width.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "Greek text renders in the system fallback despite a loaded Latin font. The loader declared subsets: [\"latin\"] only. The fix is?",
    "options": [
      "Disable adjustment",
      "Add the \"greek\" subset for those glyphs",
      "Increase display block time",
      "Move the font to public"
    ],
    "correctIndex": 1,
    "explanation": "Subsets gate which glyph ranges are generated; missing ranges necessarily fall back.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "A loader requests only weight \"400\" but headings use font-weight 700. Headings render with?",
    "options": [
      "Real 700 glyphs from the same file",
      "An error at build",
      "Synthesised or fallback bold, because no 700 face was generated",
      "Automatic variable-font expansion"
    ],
    "correctIndex": 2,
    "explanation": "Weights are generated only as declared, so undeclared weights cannot appear magically.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "localFont gets src entries for Regular.woff2 weight 400 and Bold.woff2 weight 700. CSS font-weight 700 resolves to?",
    "options": [
      "Regular stretched artificially only",
      "A Google Fonts download",
      "The system bold always",
      "The declared Bold local file"
    ],
    "correctIndex": 3,
    "explanation": "Multi-src descriptors map each weight to its file within one font family.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "className={inter.className} is applied to <body>. Text in children becomes?",
    "options": [
      "Inter throughout the subtree through inherited font-family",
      "Inter only for the body element itself",
      "Monospace from the loader default",
      "Unstyled until hydration"
    ],
    "correctIndex": 0,
    "explanation": "font-family inherits, so a body-level class styles the whole rendered tree.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "variable: \"--font-display\" is configured but no CSS uses var(--font-display). The visible effect is?",
    "options": [
      "The font applies everywhere automatically",
      "Only the custom property is defined; no element changes family until CSS consumes it",
      "A build error",
      "Tailwind detects it without config"
    ],
    "correctIndex": 1,
    "explanation": "Variables are tokens waiting for CSS to reference them on chosen elements.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "display: \"optional\" is used on a slow network hero font. First paint likely shows?",
    "options": [
      "Blank text until the font",
      "The font from a CDN instantly",
      "Fallback text, possibly never swapping in that view",
      "A layout error"
    ],
    "correctIndex": 2,
    "explanation": "Optional accepts fallback rendering instead of risking FOUT delays on poor connections.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "adjustFontFallback: false is set on a swapping font. Compared with the default, text swap shift is?",
    "options": [
      "Eliminated entirely",
      "Unaffected because metrics never matter",
      "Converted to FOIT",
      "Likely larger because fallback metrics are no longer matched"
    ],
    "correctIndex": 3,
    "explanation": "Metric adjustment exists to tame that shift, so disabling it returns to plain fallback sizing.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "The font loader is instantiated inside a component body on every render rather than module scope. The cost is?",
    "options": [
      "Unstable loader identity and missed sharing across renders",
      "Fonts are downloaded per render",
      "A different family name each time",
      "Server components become clients"
    ],
    "correctIndex": 0,
    "explanation": "Top-level loader creation is the documented stable pattern for shared font objects.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "preload: false is set on a rarely used display font. Primary text fonts are unaffected because:",
    "options": [
      "Preload is global",
      "Preload applies per loader, so only this font defers",
      "All fonts share one preload queue",
      "Display fonts cannot preload"
    ],
    "correctIndex": 1,
    "explanation": "Per-font preload control lets critical text stay early while decorative faces wait.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "A variable font is loaded with axes { wght: [\"100..900\"] }. font-weight 650 in CSS renders?",
    "options": [
      "The nearest static file only",
      "A build error for fractional weights",
      "An interpolated weight from the variable axis",
      "System bold"
    ],
    "correctIndex": 2,
    "explanation": "Variable axes interpolate smoothly across the declared range in one file.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "A theme script must set a class before first paint. It is placed as an inline beforeInteractive Script in the root layout. Why there?",
    "options": [
      "Any page would work equally",
      "Scripts in pages run at build",
      "Only root-layout beforeInteractive injection reaches the initial HTML early enough",
      "Inline scripts forbid ids"
    ],
    "correctIndex": 2,
    "explanation": "Pre-paint execution needs document-level placement that page-level scripts cannot provide.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "An analytics Script uses strategy=\"lazyOnload\". Visitors interact before it loads because:",
    "options": [
      "The script is broken",
      "Analytics runs only on servers",
      "lazyOnload blocks hydration",
      "It intentionally waits for browser idle after critical work"
    ],
    "correctIndex": 3,
    "explanation": "Idle deferral is the strategy’s purpose for non-critical third parties.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "A Server Component passes onLoad to Script and the build fails. The fix is to render that Script inside?",
    "options": [
      "A Client Component wrapper",
      "A route handler",
      "The public folder",
      "A metadata export"
    ],
    "correctIndex": 0,
    "explanation": "Load callbacks are client event handlers, so the hosting component needs the client boundary.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "An inline Script sets window.__analytics = true but omits id. Next.js reports?",
    "options": [
      "Silent success with a generated name",
      "An error that inline scripts require an id for identification",
      "Automatic conversion to JSON-LD",
      "A CSS warning"
    ],
    "correctIndex": 1,
    "explanation": "Inline content is keyed by id, and the framework enforces that identity.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "The same analytics Script id=\"analytics\" is rendered by two layout branches shown together. Execution count is?",
    "options": [
      "Two, one per branch",
      "Zero on soft navigation",
      "One, deduped by id",
      "One per browser tab forever"
    ],
    "correctIndex": 2,
    "explanation": "Stable ids let the component collapse duplicates into a single managed load.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "A chat widget that must be ready after hydration uses the default strategy. When does it load?",
    "options": [
      "Before HTML",
      "At browser idle days later",
      "Only on click",
      "After the page becomes interactive"
    ],
    "correctIndex": 3,
    "explanation": "afterInteractive is the default balance for widgets needed soon after load.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "A plain <script src> tag is dropped into JSX in a server page instead of next/script. The managed benefit lost is?",
    "options": [
      "Strategy scheduling, deduplication and load callbacks",
      "The script stops working entirely",
      "React rendering",
      "HTTPS delivery"
    ],
    "correctIndex": 0,
    "explanation": "Raw tags execute unmanaged, losing the scheduling guarantees the component exists to provide.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "onReady logs \"ready\" both on first load and after a client navigation back to the page. That matches onReady’s purpose because:",
    "options": [
      "It fires at build time too",
      "It signals readiness on mount across navigations",
      "It replaces strategy config",
      "It runs on the server"
    ],
    "correctIndex": 1,
    "explanation": "Ready callbacks cover the repeated-mount lifecycle that one-time load hooks miss.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "A beforeInteractive Script is mistakenly placed in a leaf page. The framework outcome is?",
    "options": [
      "It works like afterInteractive",
      "It moves to the head automatically from any component",
      "It errors because pre-interactive injection is root-layout-only",
      "It is converted to lazyOnload"
    ],
    "correctIndex": 2,
    "explanation": "Placement restrictions protect the early-injection contract from accidental misuse deep in the tree.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "A marketing tag with strategy=\"afterInteractive\" competes with hydration on a slow phone. Switching to lazyOnload mainly improves?",
    "options": [
      "Analytics accuracy to the millisecond",
      "Script execution order guarantees",
      "Server rendering speed",
      "Initial interactivity by deferring non-critical work to idle time"
    ],
    "correctIndex": 3,
    "explanation": "Deferring deferrable third parties is a direct INP and LCP budget trade.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "A component uses styles.card from card.module.css. The rendered class attribute contains?",
    "options": [
      "The literal string \"card\" globally",
      "Nothing, modules render style objects",
      "The filename card.module.css",
      "A generated scoped class name unique to that module"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules hash local names, so styles.card resolves to the generated scoped selector.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "The root layout stops importing globals.css after a refactor. Existing pages lose?",
    "options": [
      "The global resets and base styles everywhere",
      "Only server rendering",
      "Client hydration",
      "Font loading"
    ],
    "correctIndex": 0,
    "explanation": "Removing the single global entry point strips the shared baseline from all routes.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "A marketing group layout imports marketing.css with a section reset, while the app group does not. The reset applies to?",
    "options": [
      "Every route in the site",
      "Only marketing-group routes carrying that layout",
      "Only server components",
      "No routes; group CSS is ignored"
    ],
    "correctIndex": 1,
    "explanation": "Placement scopes global payloads to the subtree whose layout imports them.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1334,
    "type": "practical",
    "question": "A .scss file uses $brand-color defined in variables.scss imported at its top. After installing sass, the compiled CSS uses?",
    "options": [
      "The literal \"$brand-color\" text",
      "A runtime CSS variable automatically",
      "The resolved variable value in declarations",
      "Nothing, SCSS imports are ignored"
    ],
    "correctIndex": 2,
    "explanation": "Sass compilation substitutes variables before the browser ever sees the stylesheet.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": ":root defines --surface: white and a dark media query overrides it to #111. A component using var(--surface) in dark mode gets?",
    "options": [
      "white always",
      "An empty value because variables need modules",
      "The light value until reload",
      "#111 from the matching media override"
    ],
    "correctIndex": 3,
    "explanation": "Custom properties cascade by media conditions just like ordinary declarations.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "A carousel package CSS is imported once in the root layout. Pages using the carousel get?",
    "options": [
      "The vendor styles bundled with the global import",
      "No styles until a link tag is added",
      "Inline styles generated per slide",
      "A build error for vendor CSS"
    ],
    "correctIndex": 0,
    "explanation": "Package CSS imports are the standard way to bring third-party component styles.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "Two global files set body margin; reset.css is imported before theme.css in the root layout. With equal specificity, the winner is?",
    "options": [
      "reset.css always",
      "theme.css, later in source order",
      "Alphabetical order",
      "Whichever the browser fetched first"
    ],
    "correctIndex": 1,
    "explanation": "Tied specificity falls to cascade order, making import sequence the override mechanism.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "A Tailwind class dark:bg-black is used with class strategy configured. It applies when?",
    "options": [
      "The OS prefers dark, automatically",
      "JavaScript toggles a cookie",
      "A dark class is present on an ancestor per the configured strategy",
      "The page is statically generated"
    ],
    "correctIndex": 2,
    "explanation": "Variant strategy decides the trigger; class strategy keys off an ancestor class.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "Inside a CSS module,\n\n```\n:global(.no-scroll) { overflow: hidden; }\n```\n\ntargets?",
    "options": [
      "A scoped generated class",
      "Only elements with a data attribute",
      "Nothing; :global is invalid",
      "The global .no-scroll class from anywhere"
    ],
    "correctIndex": 3,
    "explanation": ":global is the explicit escape hatch from module scoping for shared hooks.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "Autoprefixer processes user-select: none in the pipeline. Older WebKit browsers receive?",
    "options": [
      "Prefixed variants such as -webkit-user-select alongside the standard property",
      "No declarations at all",
      "A JavaScript polyfill instead",
      "An error demanding manual prefixes"
    ],
    "correctIndex": 0,
    "explanation": "Prefix automation keeps authored modern CSS working across the supported browser matrix.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "configuration"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "app/settings/page.tsx throws; app/settings/error.tsx exists. Visiting /settings shows?",
    "options": [
      "The settings error UI while the root layout remains",
      "A blank document",
      "The global not-found page",
      "The /about page content"
    ],
    "correctIndex": 0,
    "explanation": "The segment boundary replaces only its page subtree, leaving surrounding chrome usable.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "app/billing/layout.tsx itself throws, with app/billing/error.tsx beside it. Which boundary can catch it?",
    "options": [
      "billing/error.tsx, same segment",
      "A boundary higher up such as the root segment’s error handling",
      "No boundary ever catches layouts",
      "The billing loading file"
    ],
    "correctIndex": 1,
    "explanation": "A segment boundary sits inside its layout, so layout failures need an ancestor boundary.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "The root layout throws during render and app/global-error.tsx exists. What still renders?",
    "options": [
      "Nothing at all",
      "The settings error fallback",
      "Global error UI with its own html and body",
      "A partially styled root layout"
    ],
    "correctIndex": 2,
    "explanation": "Global error replaces the failed root document, which is why file supplies the skeleton.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "A transient database outage fails a page; after recovery the user clicks the boundary’s retry. The segment?",
    "options": [
      "Reloads the whole document necessarily",
      "Redirects to login",
      "Stays broken until redeploy",
      "Attempts to re-render and can now succeed"
    ],
    "correctIndex": 3,
    "explanation": "Retry re-executes the failed segment rather than forcing a full document lifecycle.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "A page throws inside a Suspense-streamed child component. Visitors get?",
    "options": [
      "The already-sent shell plus the segment error replacement for that region",
      "A truncated page with no recovery",
      "A route-handler JSON error",
      "The browser error console only"
    ],
    "correctIndex": 0,
    "explanation": "Streamed boundaries swap failed regions in place after the shell has painted.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "streaming"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "A Route Handler throws while fetching and returns no catch. API callers receive?",
    "options": [
      "error.tsx HTML",
      "A 500 response handled at HTTP level, not by page boundaries",
      "The nearest layout",
      "A streamed fallback"
    ],
    "correctIndex": 1,
    "explanation": "Endpoints own their error responses because no UI tree renders their output.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "route-handlers"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "Production error UI displays a digest code from the error object. Where is the detailed stack?",
    "options": [
      "In the HTML source for debugging",
      "In a cookie",
      "In server logs correlated by that digest",
      "Sent to the next visitor"
    ],
    "correctIndex": 2,
    "explanation": "Digests support log correlation without exposing sensitive internals in the browser.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "A page calls redirect(\"/login\") inside a try block whose catch renders an error banner. Correct pattern requires the catch to?",
    "options": [
      "Convert redirects to banners",
      "Return the login JSX there",
      "Swallow all throws",
      "Rethrow navigation signals so redirect still happens"
    ],
    "correctIndex": 3,
    "explanation": "Navigation signals are control flow, and catching them generically would break redirects.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "A child page under app/shop throws while the shop layout header is healthy. With shop/error.tsx, visitors see?",
    "options": [
      "Shop header intact with the error UI in the content area",
      "The header gone with a global crash",
      "Only the footer",
      "A redirect to /shop"
    ],
    "correctIndex": 0,
    "explanation": "Boundaries nest inside layouts, preserving healthy ancestor chrome around the failure.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "instrumentation registers onRequestError logging digests with request context. Its role versus error.tsx is?",
    "options": [
      "It renders fallbacks",
      "It reports errors centrally while boundaries handle UI recovery",
      "It replaces server logging",
      "It runs in the browser"
    ],
    "correctIndex": 1,
    "explanation": "Observability and user-facing recovery are complementary layers of error handling.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "project-structure"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "app/invoices/loading.tsx renders a table skeleton and the invoice page awaits data. Clicking its nav link soft-navigates to?",
    "options": [
      "A frozen invoices-free screen",
      "The invoices URL with the skeleton inside the app layout",
      "A full reload spinner from the browser",
      "The previous page until data is ready"
    ],
    "correctIndex": 1,
    "explanation": "Instant loading states update the URL and show the segment skeleton while data streams.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "app/docs/loading.tsx and app/docs/guides/loading.tsx both exist. Navigating to /docs/guides/install falls back to?",
    "options": [
      "The docs skeleton always",
      "Both skeletons stacked",
      "The guides skeleton, nearest to the target segment",
      "No skeleton because nesting conflicts"
    ],
    "correctIndex": 2,
    "explanation": "The closest loading boundary wins for its subtree.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "routing"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "While /orders loads behind its skeleton, the sidebar nav from the orders layout remains clickable because:",
    "options": [
      "Skeletons are interactive pages",
      "The browser caches the sidebar",
      "Loading only delays images",
      "The layout sits outside the loading boundary and stays mounted"
    ],
    "correctIndex": 3,
    "explanation": "Boundary placement inside the layout preserves shared chrome during pending states.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "A fully static /about page is visited with app/loading.tsx present at root. The skeleton generally?",
    "options": [
      "Does not meaningfully appear because content is ready immediately",
      "Blocks the static page for seconds",
      "Replaces about permanently",
      "Only shows on error"
    ],
    "correctIndex": 0,
    "explanation": "Pending UI appears only when there is pending work to bridge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "static-generation"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "In a dashboard with @panel loading.tsx, navigating changes only the panel data. The main page shows?",
    "options": [
      "A global skeleton replacing everything",
      "A panel skeleton in its region while main stays",
      "The panel content duplicated into main",
      "An error boundary"
    ],
    "correctIndex": 1,
    "explanation": "Slot-scoped loading keeps pending regions independent.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "parallel-routes"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "A hard load of a slow /feed page returns streamed HTML. The first paint contains?",
    "options": [
      "Nothing until data completes",
      "The old home page cached",
      "Layout and feed skeleton from loading.tsx",
      "A browser-native spinner only"
    ],
    "correctIndex": 2,
    "explanation": "Initial documents stream the shell with segment fallbacks before data resolves.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "After the skeleton, the page fetch throws. Which UI takes over?",
    "options": [
      "The skeleton forever",
      "The layout alone with blank content",
      "A redirect to loading",
      "The nearest error boundary’s fallback"
    ],
    "correctIndex": 3,
    "explanation": "Pending and error states hand off between their respective boundaries.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "Revisiting /feed after its data is router-cached shows the skeleton?",
    "options": [
      "Generally not, because the payload is ready instantly",
      "For the full fetch duration each time",
      "Only on Tuesdays in dev",
      "As a permanent overlay"
    ],
    "correctIndex": 0,
    "explanation": "Cached route payloads remove the pending interval the skeleton exists to cover.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "caching",
      "navigating"
    ]
  },
  {
    "id": 1359,
    "type": "practical",
    "question": "A skeleton matches the incoming table’s row heights exactly. When data lands, layout shift is?",
    "options": [
      "Maximal",
      "Minimised because geometry was reserved",
      "Unchanged by skeleton design",
      "Determined by image sizes only"
    ],
    "correctIndex": 1,
    "explanation": "Size-matched placeholders are a deliberate CLS remedy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "performance"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "A page wraps only its slow chart in Suspense while the rest renders server-side at once. Compared with segment loading.tsx, the fallback scope is?",
    "options": [
      "The whole page segment",
      "The root layout",
      "Only the chart region",
      "The entire application"
    ],
    "correctIndex": 2,
    "explanation": "Manual in-page boundaries give finer streaming granularity than segment-level loading files.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "app/products/[id]/not-found.tsx exists and the page calls notFound() for a missing id. The visitor sees?",
    "options": [
      "A blank page",
      "The product page with empty fields",
      "The products not-found UI inside surrounding layouts",
      "A redirect to /products"
    ],
    "correctIndex": 2,
    "explanation": "The nearest not-found boundary renders for the failed product lookup.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "No segment not-found exists under app/teams, but a root app/not-found.tsx does. Visiting /teams/missing/extra shows?",
    "options": [
      "A framework default ignoring the root file",
      "The teams layout alone",
      "A 500 error",
      "The root not-found UI after bubbling up"
    ],
    "correctIndex": 3,
    "explanation": "Unmatched rendering bubbles to the nearest defined boundary, here the root.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "A page wraps its lookup in try/catch and renders <p>No error</p> for every catch. notFound() for a missing slug then yields?",
    "options": [
      "A 200 page hiding the missing resource because the signal was swallowed",
      "The proper 404 page",
      "A redirect loop",
      "A build error in production"
    ],
    "correctIndex": 0,
    "explanation": "Generic catches must rethrow navigation signals or the 404 never renders.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "A hard refresh lands on /does-not-exist/deep with only a root custom not-found. The response includes?",
    "options": [
      "Status 200 with home content",
      "Status 404 with the custom root UI in the root layout",
      "A redirect to /",
      "The nearest loading skeleton"
    ],
    "correctIndex": 1,
    "explanation": "Unmatched hard loads render the bubbled not-found boundary with a 404 status.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "globalNotFound is enabled and a random /nope matches nothing. Which file can fully own that response?",
    "options": [
      "app/products/not-found.tsx",
      "app/error.tsx",
      "app/global-not-found.tsx",
      "public/404.html only"
    ],
    "correctIndex": 2,
    "explanation": "Global not-found exists for requests outside every segment boundary.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "configuration"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "An API handler for a missing order returns.\n\n```\n\nNextResponse.json({ error: \"not found\" }, { status: 404 })\n\n```\n\nAPI clients see?",
    "options": [
      "An HTML not-found page",
      "A redirect to the order page",
      "The segment error boundary",
      "A JSON 404 appropriate to the endpoint contract"
    ],
    "correctIndex": 3,
    "explanation": "Handlers signal missing resources with HTTP responses, not page boundaries.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "route-handlers"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "app/docs/[slug]/page.tsx finds no doc and calls notFound(); app/docs/not-found.tsx renders a search box. The docs layout header remains because:",
    "options": [
      "Not-found renders inside ancestor layouts",
      "The boundary replaces the document",
      "Docs pages are client components",
      "Search boxes are global"
    ],
    "correctIndex": 0,
    "explanation": "Segment boundaries nest within their layouts, preserving shared chrome around the message.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "A Pages Router project customises missing URLs with pages/404.tsx. Which App Router analogue replaces it?",
    "options": [
      "app/404/page.tsx",
      "Segment not-found.tsx files",
      "public/404.html",
      "app/global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "The App Router renamed the convention to a bubbling boundary file.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "pages-router"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "The lookup succeeds for /products/7. notFound() is never called and the page renders product 7 with status?",
    "options": [
      "404 because dynamic",
      "500 from the lookup",
      "200 normally",
      "302 to not-found"
    ],
    "correctIndex": 2,
    "explanation": "Found resources render normally; only the explicit signal changes the outcome.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "A crawler requests /old-article after its page was deleted and notFound() runs. It receives?",
    "options": [
      "200 to avoid penalties",
      "500",
      "A soft redirect home",
      "404 signalling removal"
    ],
    "correctIndex": 3,
    "explanation": "Correct 404 status is the machine-readable signal that the resource is gone.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "Playwright config sets webServer command \"npm run build && npm run start\" with reuseExistingServer false in CI. Each CI run therefore?",
    "options": [
      "Reuses a stale laptop server",
      "Skips building because tests compile",
      "Runs the dev server instead",
      "Builds production output fresh and starts its own server"
    ],
    "correctIndex": 3,
    "explanation": "CI should not inherit mystery processes; a fresh production build matches deployment conditions.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "A Vitest component test does render(<Nav/>) then screen.getByRole(\"link\", { name: \"Billing\" }). It relies on?",
    "options": [
      "jsdom DOM queries matching accessibility roles",
      "A real router in a browser",
      "Playwright’s page fixture",
      "Server rendering on a port"
    ],
    "correctIndex": 0,
    "explanation": "Testing Library queries the simulated DOM by role, mirroring how users perceive controls.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "A client component calls usePathname from next/navigation. Its unit test stubs the module to return \"/billing\" so it can assert?",
    "options": [
      "A database row",
      "The billing link gets active styling",
      "Static generation mode",
      "Playwright traces"
    ],
    "correctIndex": 1,
    "explanation": "Mocking the hook supplies router context the isolated render cannot provide.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "navigating"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "An integration test fetches GET /api/health from a started test server and expects { ok: true }. The suite is exercising?",
    "options": [
      "A jsdom component",
      "A Playwright browser page",
      "The real Route Handler over HTTP in Node",
      "A snapshot of source code"
    ],
    "correctIndex": 2,
    "explanation": "HTTP-level tests verify handlers and serialization without browser overhead.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "route-handlers"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "Two E2E tests share one admin account and rename the same organisation. They intermittently fail in parallel. The fix is?",
    "options": [
      "Increase timeouts blindly",
      "Delete assertions",
      "Run only in dev mode",
      "Isolate fixtures per test or worker"
    ],
    "correctIndex": 3,
    "explanation": "Shared mutable fixtures are the classic parallel-flake source; isolation removes interference.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "A logged-in flow test reuses an authenticated browser context saved as storageState. It verifies?",
    "options": [
      "Pages behind login using the saved session state",
      "Static export contents",
      "Font subset generation",
      "Image optimizer output"
    ],
    "correctIndex": 0,
    "explanation": "Persisted auth state lets suites enter protected areas without repeating login steps.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "cookies"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "An axe assertion in Playwright flags a button with no accessible name on /cart. The failure is a?",
    "options": [
      "Type error",
      "Accessibility violation caught before users hit it",
      "Cache miss",
      "Routing conflict"
    ],
    "correctIndex": 1,
    "explanation": "Automated audits surface missing names and labels during the test run, not after release.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "performance"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "NODE_ENV=test loads API_URL from .env.test.local. A component test reading it gets?",
    "options": [
      "The production URL always",
      "undefined because tests skip env files",
      "The test-file value by environment priority",
      "A browser-injected value"
    ],
    "correctIndex": 2,
    "explanation": "Test-specific dotenv layers keep suites pointed at fixtures instead of real services.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "A test needs to verify an async Server Component page with database fetching and Suspense boundaries. The most realistic level is?",
    "options": [
      "Pure jsdom render with no server",
      "A snapshot of the source file",
      "A CSS lint only",
      "An integration or Playwright E2E test against the running app"
    ],
    "correctIndex": 3,
    "explanation": "Framework server execution and streaming are represented faithfully only by running the app.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "server-components",
      "streaming"
    ]
  },
  {
    "id": 1380,
    "type": "practical",
    "question": "A Server Action test mocks the action module in a client form test to return { error: \"Taken\" }. It asserts?",
    "options": [
      "The form renders the returned error state",
      "Database uniqueness rules",
      "HTTP status codes",
      "Static generation output"
    ],
    "correctIndex": 0,
    "explanation": "Mocking at the action boundary isolates form-state behaviour from persistence.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1381,
    "type": "practical",
    "question": "A Dockerfile copies .next/standalone and runs CMD [\"node\", \"server.js\"]. Which command does the container effectively execute?",
    "options": [
      "The standalone traced Node server entry",
      "next start",
      "next build",
      "npm install next"
    ],
    "correctIndex": 0,
    "explanation": "Standalone output is served directly by its generated server with node, no next CLI needed at runtime.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "next-config"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "The standalone container serves pages but /_next/static chunks 404. The missing deployment step is copying?",
    "options": [
      "src back into the image",
      ".next/static into the standalone tree",
      "tests into production",
      "package-lock.json"
    ],
    "correctIndex": 1,
    "explanation": "Traced output excludes static assets, which the image must place beside the server manually.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "Public images referenced at /logo.png also 404 in the standalone image. The fix mirrors the static step by copying?",
    "options": [
      "node_modules",
      "app/global-error.tsx",
      "public/ into the runtime tree",
      "next-env.d.ts"
    ],
    "correctIndex": 2,
    "explanation": "Public files are not part of traced server output and must be shipped explicitly.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "A platform assigns PORT=9000 and the start command is updated with -p 9000. Without it the server binds?",
    "options": [
      "9000 from the platform automatically",
      "Port 80 always",
      "No port, only unix sockets",
      "Default 3000 where platform traffic never arrives"
    ],
    "correctIndex": 3,
    "explanation": "next start defaults to 3000 unless told otherwise, so platform ports must be passed explicitly when needed.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "An exported out/ site is deployed to a static host, but a Route Handler /api/feed returns 404. Why?",
    "options": [
      "Static hosts have no server to execute route handlers",
      "Handlers need TypeScript",
      "The handler file was misnamed",
      "CDNs block JSON"
    ],
    "correctIndex": 0,
    "explanation": "Exports freeze HTML at build; request-time endpoints require a server runtime.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "route-handlers",
      "static-generation"
    ]
  },
  {
    "id": 1386,
    "type": "practical",
    "question": "NEXT_PUBLIC_API_URL must differ per deployment platform and is set as a platform variable before build. Changing it later for existing clients requires?",
    "options": [
      "Only a restart",
      "A rebuild and redeploy because values inline at build",
      "Clearing cookies",
      "A DNS change"
    ],
    "correctIndex": 1,
    "explanation": "Prefixed variables freeze into bundles at compile time, making redeploy part of the change.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "The app mounts under https://example.com/portal via a proxy and basePath is \"/portal\". Generated links point to?",
    "options": [
      "Bare paths that 404 outside the proxy root",
      "The proxy host root always",
      "/portal/... consistently",
      "Relative hashes"
    ],
    "correctIndex": 2,
    "explanation": "basePath makes the framework prefix every generated URL for subpath deployments.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "A load balancer polls GET /api/health returning { ok: true } from a tiny handler. Probes avoid?",
    "options": [
      "TLS entirely",
      "All networking",
      "Authentication headers",
      "Rendering expensive pages just to test liveness"
    ],
    "correctIndex": 3,
    "explanation": "A dedicated cheap endpoint separates readiness checks from page rendering cost.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "route-handlers"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "Hashed chunk /_next/static/chunk-abc123.js is cached immutably for a year. A later deploy changes that code, so clients fetch?",
    "options": [
      "A new hashed URL emitted by the new build",
      "The same URL with stale bytes forever",
      "Nothing, chunks are never cached",
      "The image optimizer instead"
    ],
    "correctIndex": 0,
    "explanation": "Content hashing makes long cache lifetimes safe across deployments.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "caching"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "A bad release is rolled back by pointing traffic to the previous deployment artifact. Safe rollback depends on?",
    "options": [
      "Rebuilding from memory",
      "Immutable build artifacts retained per release",
      "Editing .next in place",
      "Deleting environment variables"
    ],
    "correctIndex": 1,
    "explanation": "Retained immutable artifacts turn rollback into routing traffic back, not reconstruction.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "Bundle analyzer shows a 400KB chart library inside the home chunk though charts appear only after scrolling. The targeted fix is?",
    "options": [
      "Increase all cache times",
      "Lazy-load the chart with next/dynamic or code splitting",
      "Mark every image priority",
      "Disable minification"
    ],
    "correctIndex": 1,
    "explanation": "Deferring below-fold heavy widgets removes them from the critical initial payload.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "A map component uses window at module scope and is dynamically imported with ssr: false from a client page. Why ssr false here?",
    "options": [
      "To speed the server",
      "To cache it in public",
      "Because the component is client-only and cannot render on the server",
      "To skip TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Browser-only code must not execute during server rendering, so client-only dynamic loading fits.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "client-components"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "Every gallery image gains priority and LCP worsens. The cause is?",
    "options": [
      "Images became static",
      "Fonts subsets grew",
      "The router cache cleared",
      "Preloads compete and delay the true largest content"
    ],
    "correctIndex": 3,
    "explanation": "Blanket priority dilutes the early-network budget that the hero needed most.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "A heavy date library is imported wholesale from its barrel in a client leaf. optimizePackageImports or direct imports mainly improve?",
    "options": [
      "Tree-shaking so unused modules leave the bundle",
      "Server TTFB",
      "Image formats",
      "Cache tags"
    ],
    "correctIndex": 0,
    "explanation": "Exact imports let the bundler drop unused code from large barrel packages.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "useReportWebVitals logs CLS spikes on a page with late images. The structural fix most likely needed is?",
    "options": [
      "More priority images",
      "Reserved dimensions or aspect boxes for media",
      "Disabling vitals reporting",
      "Static export"
    ],
    "correctIndex": 1,
    "explanation": "Late-arriving media without reserved space is the classic shift source the metric exposes.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "Moving a statistics transform (not its interactive chart) into a Server Component shrinks the client chunk because:",
    "options": [
      "React caches transforms",
      "Charts render without data",
      "The transform library now stays server-only",
      "Bundles ignore imports"
    ],
    "correctIndex": 2,
    "explanation": "Keeping heavy processing server-side while shipping plain results is a standard bundle diet.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "ANALYZE=true npm run build with a bundle-analyzer wrapper produces?",
    "options": [
      "A faster production server",
      "Automatic code removal",
      "New static pages",
      "An interactive report of chunk composition for inspection"
    ],
    "correctIndex": 3,
    "explanation": "The analyzer visualises where bytes went so optimization targets evidence, not guesses.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "deployment"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "A phone downloads a 3000px hero for a 380px slot, hurting LCP. The missing piece is correct?",
    "options": [
      "sizes and responsive candidates matching rendered width",
      "priority on every image",
      "A custom server",
      "Disabling lazy loading everywhere"
    ],
    "correctIndex": 0,
    "explanation": "Candidate selection tied to display size is what prevents oversized hero downloads.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "Fetch logging shows three sequential uncached API calls per page render. The performance smells are?",
    "options": [
      "Too much parallelism",
      "A waterfall plus missed caching opportunities",
      "Fonts being subset",
      "Images being optimized"
    ],
    "correctIndex": 1,
    "explanation": "Logs turn vague slowness into identified orchestration and cache problems.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1400,
    "type": "practical",
    "question": "Field vitals worsen only on low-end Android while lab desktop scores stay green. Acting on lab data alone misses?",
    "options": [
      "Type errors",
      "Route names",
      "Real device and network diversity in production",
      "Font family names"
    ],
    "correctIndex": 2,
    "explanation": "Real-user telemetry is the corrective lens for conditions labs do not reproduce.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  }
];
