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
  }
];
