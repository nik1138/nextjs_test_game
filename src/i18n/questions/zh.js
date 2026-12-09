// Next.js questions (zh), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "什么是 Next.js？",
    "options": [
      "用于构建全栈 Web 应用的 React 框架",
      "用于为 React 组件设置样式的 CSS 工具库",
      "用于 JavaScript 单体仓库的包管理器",
      "用于 React 组件的测试框架"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 是一个 React 框架，为全栈 Web 应用提供路由、渲染、数据请求和构建工具。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "哪个命令能以推荐的默认配置搭建一个新的 Next.js 应用？",
    "options": [
      "npm init react",
      "npx create-next-app@latest",
      "npx next generate",
      "yarn add next init"
    ],
    "correctIndex": 1,
    "explanation": "create-next-app 会以当前推荐的配置（默认包括 App Router）搭建一个新的 Next.js 项目。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "在 App Router 中，哪个顶层目录包含路由文件？",
    "options": [
      "src/pages",
      "routes",
      "app",
      "views"
    ],
    "correctIndex": 2,
    "explanation": "app 目录存放 App Router 的路由片段及其特殊文件，如 page.js 和 layout.js。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "在 Next.js 项目中，哪个目录将图片等静态文件以根 URL 路径对外提供？",
    "options": [
      "static",
      "assets",
      "media",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "放入 public 的文件会从根 URL 路径提供，例如 public/logo.png 可通过 /logo.png 访问。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "哪个路由系统默认将组件渲染为 React Server Components？",
    "options": [
      "Pages Router",
      "都不是",
      "App Router",
      "两者同样如此"
    ],
    "correctIndex": 2,
    "explanation": "在 App Router 中，app 目录里的文件默认是 Server Components，除非文件选择客户端渲染。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "在 Pages Router 中，哪个目录将文件直接映射为 URL 路由？",
    "options": [
      "pages",
      "app",
      "src/routes",
      "static"
    ],
    "correctIndex": 0,
    "explanation": "pages 下每个文件都对应一个路由，例如 pages/about.tsx 对外提供于 /about。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Pages Router 中哪个特殊文件为每个页面包裹共享组件？",
    "options": [
      "pages/_document.tsx",
      "pages/layout.tsx",
      "app/layout.tsx",
      "pages/_app.tsx"
    ],
    "correctIndex": 3,
    "explanation": "pages/_app.tsx 定义了顶层 App 组件，它在 Pages Router 的页面切换之间保持不变。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Next.js 应用的主配置文件位于哪里？",
    "options": [
      "位于 app 目录内",
      "位于项目根目录",
      "位于 public 目录内",
      "位于 node_modules 内"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 从项目根目录读取 next.config.js 或 next.config.ts，以定制构建和运行时行为。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "next.config.js 中哪个选项让应用能挂载在 /docs 这类子路径下提供服务？",
    "options": [
      "basePath",
      "assetPrefix",
      "rewrites",
      "distDir"
    ],
    "correctIndex": 0,
    "explanation": "basePath 为所有 Next.js 路由和链接设置路径前缀，使页面在该前缀下提供服务。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "哪个前缀能让环境变量在浏览器代码中可用？",
    "options": [
      "PUBLIC_",
      "REACT_APP_",
      "NEXT_PUBLIC_",
      "VITE_"
    ],
    "correctIndex": 2,
    "explanation": "只有以 NEXT_PUBLIC_ 为前缀的变量，才会在构建时内联到客户端包中。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "哪个文件用于本地开发环境变量，且不应提交到版本控制？",
    "options": [
      ".env",
      ".env.example",
      "next.config.js",
      ".env.local"
    ],
    "correctIndex": 3,
    "explanation": ".env.local 专门用于本地密钥，在由 create-next-app 创建的项目中会被版本控制忽略。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "哪个文件在 Next.js 项目中启用 TypeScript 支持？",
    "options": [
      "package.json",
      "tsconfig.json",
      "next.config.js",
      ".babelrc"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 使用 tsconfig.json 启用 TypeScript；当检测到 TypeScript 文件时，它能自动创建该文件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "当项目未配置 TypeScript 时，Next.js 检测到 .tsx 文件会怎么做？",
    "options": [
      "提示安装 TypeScript 依赖并创建 tsconfig.json",
      "忽略该文件",
      "抛出没有指引的构建错误",
      "将文件重命名为 .jsx"
    ],
    "correctIndex": 0,
    "explanation": "首次运行时，Next.js 会引导你添加所需的 TypeScript 包和一个 tsconfig.json 文件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "next-intro"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "App Router 的 app 目录中的文件夹需要什么条件才能成为可公开访问的路由？",
    "options": [
      "一个 index.js 文件",
      "一个 config.json 文件",
      "一个 page.js 或 route.js 文件",
      "一个 component.js 文件"
    ],
    "correctIndex": 2,
    "explanation": "文件夹定义路由片段，但只有包含用于 UI 的 page.js 或用于 Route Handler 的 route.js 时才可路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "哪对特殊文件不能同时存在于 App Router 的同一个路由片段中？",
    "options": [
      "layout.js 和 loading.js",
      "error.js 和 not-found.js",
      "template.js 和 layout.js",
      "page.js 和 route.js"
    ],
    "correctIndex": 3,
    "explanation": "一个片段可以有 page.js 这个 UI 文件，也可以有 route.js 处理器，但不能两者兼有，因为它们会在同一个 URL 上冲突。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "哪个 App Router 文件定义整个路由片段及其子路由共享的布局？",
    "options": [
      "page.tsx",
      "layout.tsx",
      "template.tsx",
      "wrapper.tsx"
    ],
    "correctIndex": 1,
    "explanation": "layout.tsx 导出的组件会包裹所有嵌套片段，并在切换时保留状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "在共享同一布局的两个子路由之间切换时，该布局会发生什么？",
    "options": [
      "每次切换都会卸载并重新挂载",
      "它会被页面组件替换",
      "它保持挂载且不重新渲染",
      "它触发整页重新加载"
    ],
    "correctIndex": 2,
    "explanation": "共享布局在客户端切换期间会被保留，因此其状态和副作用在子路由变化后依然存在。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "在 App Router 中如何声明动态路由片段？",
    "options": [
      "使用名为 [id] 的文件夹",
      "使用名为 :id 的文件夹",
      "使用名为 id.js 的文件",
      "使用名为 {id} 的文件夹"
    ],
    "correctIndex": 0,
    "explanation": "将文件夹名用方括号括起来（例如 [id]）会创建一个动态片段，用于捕获 URL 中的值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "在当前 Next.js 版本中，App Router 页面如何接收动态片段的值？",
    "options": [
      "仅通过 searchParams 对象",
      "通过全局 window.location",
      "通过 headers() 函数",
      "通过 params prop，它是一个需要 await 的 Promise"
    ],
    "correctIndex": 3,
    "explanation": "动态片段的值以 params prop 的形式传入，它是一个 Promise，使用前必须 await。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "哪个文件夹名称匹配给定位置之后的每一个剩余路径片段？",
    "options": [
      "[[...slug]]",
      "[...slug]",
      "{slug}",
      "@slug"
    ],
    "correctIndex": 1,
    "explanation": "catch-all 片段在方括号内使用三个点，匹配一个或多个后续片段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "哪种命名约定让 catch-all 片段也能匹配没有额外片段的父路径？",
    "options": [
      "[...slug]",
      "[slug]?",
      "[[...slug]]",
      "[...slug]?"
    ],
    "correctIndex": 2,
    "explanation": "双重方括号会创建可选 catch-all 片段，因此也会匹配无参数的路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "将 App Router 文件夹命名为 (marketing) 有什么效果？",
    "options": [
      "创建一个不影响 URL 路径的路由组",
      "为每个 URL 添加 /marketing",
      "从文件系统中隐藏该文件夹",
      "将该文件夹标记为仅客户端路由"
    ],
    "correctIndex": 0,
    "explanation": "括号会创建路由组，用于组织结构和共享布局，而不会添加 URL 片段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "通常放在路由组中以跨其片段共享 UI 的文件是哪个？",
    "options": [
      "page.tsx",
      "middleware.ts",
      "instrumentation.ts",
      "layout.tsx"
    ],
    "correctIndex": 3,
    "explanation": "路由组内的 layout.tsx 为组内所有片段提供共享布局，同时保持 URL 不变。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "App Router 中如何命名并行路由插槽文件夹？",
    "options": [
      "以开头下划线命名，例如 _team",
      "以开头 @ 命名，例如 @team",
      "以开头美元符号命名，例如 $team",
      "以结尾问号命名，例如 team?"
    ],
    "correctIndex": 1,
    "explanation": "并行路由由以 @ 为前缀的文件夹定义，每个插槽都作为 prop 传给父布局。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "布局如何接收并行路由插槽的内容？",
    "options": [
      "仅通过上下文提供者",
      "通过 searchParams 对象",
      "通过以各插槽文件夹命名的 props",
      "通过全局存储"
    ],
    "correctIndex": 2,
    "explanation": "@team 和 @analytics 这类插槽文件夹会成为父布局组件上名为 team 和 analytics 的 props。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "哪种拦截路由约定针对同一路由层级的片段？",
    "options": [
      "(..)folder",
      "(...)folder",
      "[.]folder",
      "(.)folder"
    ],
    "correctIndex": 3,
    "explanation": "(.) 前缀拦截同一层级的片段，而 (..) 和 (...) 针对更高层级。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "哪种常见的用户体验由拦截路由实现？",
    "options": [
      "在 URL 变化时在当前页面上显示的模态框",
      "每次切换都整页重新加载",
      "服务器端重定向循环",
      "没有 JavaScript 的静态导出"
    ],
    "correctIndex": 0,
    "explanation": "拦截路由让链接能在当前布局内渲染内容（例如照片模态框），而直接访问则渲染完整页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "哪个 Next.js 组件启用路由之间的客户端切换？",
    "options": [
      "<a href>",
      "next/link 的 Link",
      "next/anchor 的 Anchor",
      "next/navigation 的 Navigate"
    ],
    "correctIndex": 1,
    "explanation": "Link 组件会预取路由并在客户端切换，无需整页重新加载文档。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Link 的哪个 prop 能在不向浏览器历史添加新条目的情况下切换？",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "设置 replace 会更新当前历史条目，而不是新增一条。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "App Router 客户端组件中哪个 hook 返回当前 URL 的 pathname？",
    "options": [
      "next/router 的 useRouter",
      "next/navigation 的 useLocation",
      "next/link 的 useSearchParams",
      "next/navigation 的 usePathname"
    ],
    "correctIndex": 3,
    "explanation": "next/navigation 的 usePathname 在 App Router 中给出当前 pathname；next/router 属于 Pages Router。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "App Router 客户端组件中哪个函数发起编程式客户端切换？",
    "options": [
      "next/navigation 的 router.push",
      "next/router 的 router.push",
      "next/link 的 redirect",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "next/navigation 的 useRouter 返回的 router，其 push 方法可在 App Router 中实现客户端切换。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "从 App Router 服务器代码进行服务器端重定向用哪个函数？",
    "options": [
      "next/config 的 permanentRedirect",
      "next/navigation 的 redirect",
      "next/navigation 的 NextResponse.rewrite",
      "next/navigation 的 useRouter"
    ],
    "correctIndex": 1,
    "explanation": "next/navigation 的 redirect 会将用户转到另一个 URL，可在 Server Components、Server Actions 和 Route Handlers 中调用。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Next.js 中 rewrite 与 redirect 的关键区别是什么？",
    "options": [
      "rewrite 会改变浏览器 URL，redirect 不会",
      "rewrite 只在客户端组件中起作用",
      "rewrite 在 URL 不变的情况下提供另一路由，redirect 会改变 URL",
      "redirect 只在构建时起作用"
    ],
    "correctIndex": 2,
    "explanation": "rewrite 在不改变地址栏的前提下将传入路径映射到另一目标，而 redirect 会将浏览器发送到新 URL。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "App Router 中 Server Components 在哪里执行？",
    "options": [
      "仅在浏览器中",
      "在服务器和浏览器中同等执行",
      "在服务工作线程内",
      "仅在服务器上"
    ],
    "correctIndex": 3,
    "explanation": "Server Components 在服务器上渲染，其代码不会包含在浏览器 JavaScript 包中。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Server Component 内不可用的是哪个 API？",
    "options": [
      "浏览器 window 对象",
      "带 await 的 fetch",
      "服务器上的环境变量",
      "params prop"
    ],
    "correctIndex": 0,
    "explanation": "Server Components 运行在浏览器之外，因此 window 等仅浏览器全局变量不可用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "哪个指令让文件及其导入的组件进入客户端渲染？",
    "options": [
      "use server",
      "use client",
      "client only",
      "use browser"
    ],
    "correctIndex": 1,
    "explanation": "use client 指令将该模块标记为 App Router 中的客户端组件边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "use client 指令必须放在文件的什么位置？",
    "options": [
      "所有导入之后",
      "组件函数内部",
      "顶部，任何导入之前",
      "单独的 JSON 配置文件里"
    ],
    "correctIndex": 2,
    "explanation": "该指令必须出现在模块最顶部，Next.js 才能将该文件视为客户端边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "在 App Router 中，哪些组件可以直接在服务器上请求数据，无需单独的 API 层？",
    "options": [
      "只有客户端组件",
      "只有 Pages Router 中的页面",
      "只有第三方脚本",
      "Server Components"
    ],
    "correctIndex": 3,
    "explanation": "Server Components 可以直接 await 数据源，渲染结果会流式发送到客户端。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "启用 Cache Components 后，App Router 中哪个指令会缓存异步函数的结果？",
    "options": [
      "use cache",
      "use server",
      "use memo",
      "cache now"
    ],
    "correctIndex": 0,
    "explanation": "use cache 指令会存储异步函数或组件的返回值，供后续请求复用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "哪个函数能按需使特定 URL 路径的缓存数据失效？",
    "options": [
      "cacheLife",
      "revalidatePath",
      "usePathname",
      "redirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidatePath 会清除某个路径的缓存数据，下次请求便会渲染新内容。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "增量静态再生成（ISR）让 Next.js 应用能够做什么？",
    "options": [
      "禁用所有缓存",
      "更快地编译 TypeScript",
      "在构建之后按选定间隔更新静态生成的页面",
      "仅从浏览器缓存提供页面"
    ],
    "correctIndex": 2,
    "explanation": "ISR 会在时间间隔后在后台重新生成单个静态页面，兼顾静态速度与新鲜数据。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "在 next.config.js 中将 output 设置为 export 会产生什么？",
    "options": [
      "仅一个 Node.js 服务器包",
      "单个 JavaScript 文件",
      "自动生成的 Docker 镜像",
      "完全静态、无需 Node.js 服务器即可托管的站点"
    ],
    "correctIndex": 3,
    "explanation": "静态导出会将 HTML 和资源写入 out 目录，应用可从任何静态主机提供服务。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "流式传输 App Router 页面时，React Suspense 让什么成为可能？",
    "options": [
      "内容较慢部分仍在加载时显示备用 UI",
      "自动数据库迁移",
      "仅客户端渲染",
      "禁用 JavaScript 包"
    ],
    "correctIndex": 0,
    "explanation": "Suspense 边界让页面外壳先到达，异步内容就绪后随流注入。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Route Handler 如何选择加入 Edge Runtime？",
    "options": [
      "添加 use client 指令",
      "导出 runtime 为 edge",
      "将文件放入 public",
      "在 next.config.js 中设置 basePath"
    ],
    "correctIndex": 1,
    "explanation": "导出路由片段配置常量 runtime 为 edge，会让处理函数在 Edge Runtime 中运行，而不是 Node.js 中运行。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "App Router 的 route.ts 文件中哪个导出处理 POST 请求？",
    "options": [
      "export async function GET",
      "export async function handlePost",
      "export async function POST",
      "export default function POST"
    ],
    "correctIndex": 2,
    "explanation": "Route Handlers 会按 HTTP 方法的大写名称导出一个函数，例如 POST。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Pages Router 中哪个目录包含 API 路由文件？",
    "options": [
      "app/api",
      "src/api",
      "public/api",
      "pages/api"
    ],
    "correctIndex": 3,
    "explanation": "pages/api 下的文件成为 API 端点，并在 /api URL 前缀下提供服务。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "哪个指令将一个函数或模块标记为 Server Action？",
    "options": [
      "use server",
      "use client",
      "use action",
      "use api"
    ],
    "correctIndex": 0,
    "explanation": "use server 指令标记在服务器上运行、可从客户端组件调用的函数。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "当前 Next.js 版本中 proxy.ts 文件约定的用途是什么？",
    "options": [
      "定义根布局",
      "在请求完成前运行服务器端逻辑",
      "存储环境变量",
      "生成 TypeScript 类型"
    ],
    "correctIndex": 1,
    "explanation": "proxy.ts 取代了已弃用的 middleware.ts 约定，可在路由渲染前重定向、重写或修改请求。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "App Router 页面中哪个函数生成动态元数据？",
    "options": [
      "getMetadata",
      "useMetadata",
      "generateMetadata",
      "metadataHandler"
    ],
    "correctIndex": 2,
    "explanation": "generateMetadata 会根据路由数据返回元数据对象，从而动态计算页面标题和描述。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "App Router 中哪个文件为未匹配的路由提供自定义 UI？",
    "options": [
      "error.tsx",
      "loading.tsx",
      "404.tsx",
      "not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "当没有路由匹配，或服务器组件调用 notFound() 时，not-found.tsx 会被渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "这个布局包裹哪些路由？\\napp/dashboard/layout.tsx\\nexport default function DashboardLayout({ children }) {\\n  return <section><nav>Dashboard</nav>{children}</section>;\\n}",
    "options": [
      "/dashboard 下的每条路由，包括嵌套片段",
      "仅 /dashboard 本身",
      "整个 app 目录中的每条路由",
      "仅 /dashboard 下的客户端组件"
    ],
    "correctIndex": 0,
    "explanation": "layout 文件适用于其片段及所有嵌套片段，因此导航栏会出现在 /dashboard 及其子路由中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "在 /settings/profile 与 /settings/billing 之间切换时计数器状态会怎样？\\napp/settings/layout.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Layout({ children }) {\\n  const [count, setCount] = useState(0);\\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\\n}",
    "options": [
      "每次切换状态都重置为零",
      "由于共享布局保持挂载，状态得以保留",
      "布局从组件树中移除",
      "Next.js 会因布局中使用 useState 而报错"
    ],
    "correctIndex": 1,
    "explanation": "共享布局在客户端切换期间保持挂载，因此 count 等组件状态在子路由变化后依然存在。",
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
    "question": "URL /blog/hello 会渲染什么？\\napp/blog/[slug]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "<h1>hello</h1>",
      "404 错误页面"
    ],
    "correctIndex": 2,
    "explanation": "[slug] 片段从 URL 捕获 hello，await params 后得到的 slug 值为 hello。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "这个路由文件匹配哪些 URL？\\napp/shop/[[...slug]]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\\n}",
    "options": [
      "仅 /shop/a",
      "仅 /shop/a/b",
      "无任何 URL，因为文件夹名称无效",
      "/shop 与 /shop/a/b 均可"
    ],
    "correctIndex": 3,
    "explanation": "可选 catch-all 片段匹配基础路径和任意数量的后续片段，因此 /shop 和 /shop/a/b 都能渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "下面的页面由哪个 URL 渲染？\\napp/(marketing)/about/page.tsx\\nexport default function About() {\\n  return <h1>About</h1>;\\n}",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "(marketing) 路由组在 URL 路径中省略，因此该页面在 /about 提供服务。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "布局应如何渲染 @team 插槽？\\napp/layout.tsx\\nexport default function Layout({ children, team, analytics }) {\\n  return <main>{children}{team}{analytics}</main>;\\n}\\nFolders: app/@team/page.tsx, app/@analytics/page.tsx",
    "options": [
      "通过传入布局的 team prop",
      "直接将 @team 导入为组件",
      "对每个插槽调用 useParams",
      "将 @team 加入 URL 路径"
    ],
    "correctIndex": 0,
    "explanation": "并行路由文件夹会成为去掉 @ 后命名的 props，因此 team 和 analytics 可在布局中渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "下面路由文件夹中的 (.) 前缀有什么作用？\\napp/feed/(.)photo/[id]/page.tsx\\nexport default function PhotoModal() {\\n  return <dialog open>Photo</dialog>;\\n}",
    "options": [
      "匹配当前层级上方一级的片段",
      "匹配 app 目录根部的片段",
      "匹配与文件夹同一层级的片段",
      "创建 catch-all 路由"
    ],
    "correctIndex": 2,
    "explanation": "(.) 约定拦截同一层级的路由，常用于在当前页面上显示模态框。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "此配置的效果是什么？\\nnext.config.js\\nmodule.exports = {\\n  basePath: \"/docs\"\\n};",
    "options": [
      "所有资源都从 CDN 上的 /docs 加载",
      "应用被导出为静态 HTML",
      "对 /docs 的请求被重定向到 /",
      "所有页面都在 /docs 下提供服务"
    ],
    "correctIndex": 3,
    "explanation": "basePath 会为每条 Next.js 路由和链接加上前缀，因此主页位于 /docs 而不是 /。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "configuration"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "这个 next.config.js 设置启用了什么？\\nnext.config.js\\nconst nextConfig = {\\n  reactStrictMode: true\\n};\\nexport default nextConfig;",
    "options": [
      "禁用服务器渲染",
      "启用 React Strict Mode 以在开发中暴露潜在问题",
      "设置部署基础路径",
      "开启 TypeScript 检查"
    ],
    "correctIndex": 1,
    "explanation": "reactStrictMode 会在开发中启用 Strict Mode，突出不安全的生命周期等潜在问题。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "此页面中哪个值可供浏览器代码使用？\\napp/page.tsx\\nexport default function Page() {\\n  const secret = process.env.API_KEY;\\n  const shown = process.env.NEXT_PUBLIC_ID;\\n  return <p>{shown}</p>;\\n}",
    "options": [
      "API_KEY 和 NEXT_PUBLIC_ID 两者都是",
      "只有 API_KEY",
      "只有 NEXT_PUBLIC_ID",
      "两者都不是"
    ],
    "correctIndex": 2,
    "explanation": "没有 NEXT_PUBLIC_ 前缀的变量仅供服务器使用，在浏览器包中会被替换为 undefined。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "server-components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Next.js 项目中此 tsconfig.json 设置提供了什么？\\n{\\n  \"compilerOptions\": {\\n    \"baseUrl\": \".\",\\n    \"paths\": { \"@/*\": [\"./*\"] }\\n  }\\n}",
    "options": [
      "更短的导入别名，例如 @/app/page",
      "自动生成 API 路由",
      "新的构建输出目录",
      "构建期间禁用类型检查"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 支持在 tsconfig.json 中定义的 TypeScript 路径别名，允许使用 @/lib/utils 这类导入。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "当这两个文件存在于同一片段时会发生什么？\\napp/page.tsx\\nexport default function Page() { return <h1>Home</h1>; }\\napp/route.ts\\nexport async function GET() { return Response.json({ ok: true }); }",
    "options": [
      "页面优先，route.ts 被忽略",
      "Route Handler 优先，页面被忽略",
      "Next.js 创建两条独立路由",
      "出现冲突错误，因为两者定义了同一路由"
    ],
    "correctIndex": 3,
    "explanation": "路由片段不能同时包含 page.js 和 route.js，因为它们会解析到同一 URL。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "这个 Pages Router 文件提供哪个 URL 服务？\\npages/about.tsx\\nexport default function About() {\\n  return <h1>About</h1>;\\n}",
    "options": [
      "/pages/about",
      "/about",
      "/about.tsx",
      "/app/about"
    ],
    "correctIndex": 1,
    "explanation": "在 Pages Router 中，pages 下每个文件都会映射到去掉扩展名的 URL 路径，因此此文件提供 /about。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "这个 Pages Router 文件的作用是什么？\\npages/_app.tsx\\nimport \"../styles/globals.css\";\\nexport default function App({ Component, pageProps }) {\\n  return <Component {...pageProps} />;\\n}",
    "options": [
      "定义单个 API 端点",
      "它是自定义 404 页面",
      "它包裹每个页面，并可导入全局 CSS",
      "它配置 Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "自定义 App 组件会初始化所有页面，是 Pages Router 中加载全局样式的正确位置。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "css"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "此 package.json 中的 dev 脚本做什么？\\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }",
    "options": [
      "启动带快速刷新功能的 Next.js 开发服务器",
      "运行单元测试",
      "仅创建生产构建",
      "安装依赖"
    ],
    "correctIndex": 0,
    "explanation": "next dev 会启动本地开发服务器，带热重载和开发诊断功能。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "hero.png 必须放在哪里才能在 /hero.png 访问？\\nProject root:\\napp/\\npages/\\npublic/\\nnext.config.js",
    "options": [
      "app/hero.png",
      "pages/hero.png",
      "next.config.js/hero.png",
      "public/hero.png"
    ],
    "correctIndex": 3,
    "explanation": "public 中的静态资源会从根 URL 路径提供，不带 /public 前缀。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "这个 App Router 文件提供哪个 URL 服务？\\napp/page.tsx\\nexport default function Home() {\\n  return <h1>Home</h1>;\\n}",
    "options": [
      "/app",
      "/",
      "/index",
      "/home"
    ],
    "correctIndex": 1,
    "explanation": "app 目录根部的 page.tsx 文件映射到根 URL 路径。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "这个组件在哪里执行？\\napp/page.tsx\\nexport default async function Page() {\\n  const res = await fetch(\"https://api.example.com/posts\");\\n  const posts = await res.json();\\n  return <p>{posts.length}</p>;\\n}",
    "options": [
      "仅在浏览器中",
      "在 Service Worker 内",
      "默认在服务器上",
      "在 Web Worker 内"
    ],
    "correctIndex": 2,
    "explanation": "没有 use client 指令时，App Router 页面是 Server Component，会在服务器上请求数据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "从此文件中移除 use client 会发生什么？\\napp/counter.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Counter() {\\n  const [n, setN] = useState(0);\\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\\n}",
    "options": [
      "该文件变为 Server Component，不允许使用 useState 这类 hooks",
      "组件继续在服务器上运行",
      "Next.js 自动重命名该文件",
      "只有按钮发送到客户端"
    ],
    "correctIndex": 0,
    "explanation": "移除该指令会让模块成为 Server Component，其中不能使用仅客户端 hooks。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "此 fetch 调用中 cache 选项的作用是什么？\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\\n  return res.json();\\n}",
    "options": [
      "永久缓存响应",
      "开发期间跳过请求",
      "将响应存入 localStorage",
      "每次请求时都重新请求最新数据"
    ],
    "correctIndex": 3,
    "explanation": "cache 设为 no-store 会让该请求不走缓存，每次请求都重新获取数据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "启用 Cache Components 后，此函数做什么？\\napp/lib/data.ts\\nimport { cacheLife } from \"next/cache\";\\nexport async function getUsers() {\\n  \"use cache\"\\n  cacheLife(\"hours\");\\n  return db.query(\"SELECT * FROM users\");\\n}",
    "options": [
      "每次渲染都运行查询",
      "禁用应用的所有缓存",
      "用 hours 配置缓存结果",
      "将函数转为 Server Action"
    ],
    "correctIndex": 2,
    "explanation": "use cache 指令缓存返回值，cacheLife 会为其指定 hours 生命周期配置。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "这个 Route Handler 做什么？\\napp/api/revalidate/route.ts\\nimport { revalidatePath } from \"next/cache\";\\nexport async function POST() {\\n  revalidatePath(\"/blog\");\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "使 /blog 在下一次请求时缓存失效",
      "删除 /blog 路由",
      "重定向到 /blog",
      "创建新的静态页面"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath 会将给定路径的缓存数据标记为过期，下一次请求便会渲染更新后的内容。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "此路由片段配置的作用是什么？\\napp/posts/page.tsx\\nexport const revalidate = 60;\\nexport default async function Page() {\\n  return <h1>Latest posts</h1>;\\n}",
    "options": [
      "每 60 秒重新加载浏览器",
      "禁用该页面的静态渲染",
      "将请求超时设为 60 秒",
      "允许该页面至少间隔 60 秒才重新生成一次"
    ],
    "correctIndex": 3,
    "explanation": "revalidate 导出启用基于时间的重新生成，间隔 60 秒后静态页面可刷新。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "此配置的结果是什么？\\nnext.config.js\\nmodule.exports = {\\n  output: \"export\"\\n};",
    "options": [
      "该应用需要 Node.js 服务器",
      "构建会将静态站点写入 out 目录",
      "所有路由都在 Edge Runtime 上运行",
      "TypeScript 检查被禁用"
    ],
    "correctIndex": 1,
    "explanation": "output 设为 export 后，next build 会生成无需 Node.js 服务器的静态 HTML 和资源。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "使用此页面时访问者最先看到什么？\\napp/page.tsx\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\\n}",
    "options": [
      "SlowList 流入期间显示的备用文本",
      "直到 SlowList 完成，都看不到任何内容",
      "因 Suspense 仅限服务器而报错",
      "完整列表渲染两次"
    ],
    "correctIndex": 0,
    "explanation": "Suspense 的备用内容包含在初始外壳中，慢内容流式传输完成时会被替换。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "这个 Route Handler 在哪里运行？\\napp/api/hello/route.ts\\nexport const runtime = \"edge\";\\nexport async function GET() {\\n  return Response.json({ edge: true });\\n}",
    "options": [
      "默认在 Node.js 运行时上",
      "在浏览器中",
      "仅在构建时",
      "在 Edge Runtime 上"
    ],
    "correctIndex": 3,
    "explanation": "runtime 路由片段配置设为 edge 后，处理函数在 Edge Runtime 中运行。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "GET /api/hello 返回什么？\\napp/api/hello/route.ts\\nexport async function GET() {\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "带 ok 的纯文本响应",
      "JSON 正文 { ok: true }",
      "404 响应",
      "HTML 页面"
    ],
    "correctIndex": 1,
    "explanation": "GET 导出处理该请求，Response.json 生成 JSON 响应正文。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "这个 Pages Router API 文件处理哪个 URL？\\npages/api/hello.ts\\nexport default function handler(req, res) {\\n  res.status(200).json({ name: \"Next.js\" });\\n}",
    "options": [
      "/api/hello.ts",
      "/hello",
      "/api/hello",
      "/pages/api/hello"
    ],
    "correctIndex": 2,
    "explanation": "pages/api 中的文件会去掉扩展名后在 /api 下公开，因此此处理函数提供 /api/hello。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "从表单调用时 submit 函数在哪里执行？\\napp/actions.ts\\n\"use server\"\\nexport async function submit(formData) {\\n  await save(formData);\\n}",
    "options": [
      "在浏览器中",
      "在 Service Worker 中",
      "仅构建时",
      "在服务器上"
    ],
    "correctIndex": 3,
    "explanation": "use server 指令将 submit 标记为 Server Action，从客户端调用时在服务器上运行。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "此文件对匹配的请求做什么？\\nproxy.ts\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  return NextResponse.redirect(new URL(\"/home\", request.url));\\n}\\nexport const config = { matcher: \"/about/:path*\" };",
    "options": [
      "直接渲染 /about 页面",
      "在渲染前将匹配的请求重定向到 /home",
      "内部将 /home 重写为 /about",
      "为所有请求设置 cookie"
    ],
    "correctIndex": 1,
    "explanation": "proxy 函数在路由渲染前运行，并为 matcher 匹配的路径返回重定向响应。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "提交此表单时会发生什么？\\napp/page.tsx\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData);\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "表单数据由服务器上的 Server Action 处理",
      "浏览器整页重新加载到 /",
      "表单提交到 /api/create 的 Route Handler",
      "什么都不发生，因为 action 需要 URL 字符串"
    ],
    "correctIndex": 0,
    "explanation": "将 Server Action 传给表单的 action prop 后，无需手动创建 API 端点即可将表单数据提交到服务器。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "在 App Router 组件中读取 cookie 需要什么？\\nimport { cookies } from \"next/headers\";\\nexport default async function Page() {\\n  const token = (await cookies()).get(\"token\")?.value;\\n  return <p>{token}</p>;\\n}",
    "options": [
      "cookies() 只能在客户端组件中调用",
      "Cookie 通过 window.document.cookie 获取",
      "cookies() 是异步的，必须 await",
      "cookies() 需要 Route Handler 参数"
    ],
    "correctIndex": 2,
    "explanation": "当前 Next.js 版本中，next/headers 的 cookies 返回 Promise，读取值前必须 await。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "这段代码返回什么？\\nimport { headers } from \"next/headers\";\\nexport default async function Page() {\\n  const h = await headers();\\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\\n}",
    "options": [
      "构建时的静态常量",
      "当前请求对应的请求头值",
      "该页面的响应头",
      "服务器渲染期间的空对象"
    ],
    "correctIndex": 1,
    "explanation": "next/headers 的 headers 公开传入的请求头，调用 get 前必须 await。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "generateMetadata 对 /blog/hello 产生什么？\\napp/blog/[slug]/page.tsx\\nexport async function generateMetadata({ params }) {\\n  const { slug } = await params;\\n  return { title: slug };\\n}",
    "options": [
      "title 设为 [slug] 的 meta 标签",
      "重定向到 /blog",
      "next.config.js 中定义的静态标题",
      "title 设为 hello 的 meta 标签"
    ],
    "correctIndex": 3,
    "explanation": "generateMetadata 会 await params，并根据捕获的 slug 值返回标题。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "这里为什么提供 width 和 height？\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\\n}",
    "options": [
      "预留空间以避免布局偏移",
      "为图片设置 CSS 类",
      "启用客户端切换",
      "仅远程图片需要"
    ],
    "correctIndex": 0,
    "explanation": "next/image 利用固有尺寸预留空间，防止图片加载期间出现布局偏移。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "此字体设置的益处是什么？\\nimport { Inter } from \"next/font/google\";\\nconst inter = Inter({ subsets: [\"latin\"] });\\nexport default function Layout({ children }) {\\n  return <body className={inter.className}>{children}</body>;\\n}",
    "options": [
      "字体仅在运行时从 CDN 加载",
      "禁用应用的所有 CSS",
      "字体在构建时自托管，避免布局偏移",
      "为字体文件创建新路由"
    ],
    "correctIndex": 2,
    "explanation": "next/font 在构建时下载并自托管字体文件，消除外部请求并减少布局偏移。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "此外部脚本何时加载？\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\\n}",
    "options": [
      "页面变为可交互之后",
      "任何 HTML 发送之前",
      "仅用户点击按钮时",
      "构建阶段"
    ],
    "correctIndex": 0,
    "explanation": "afterInteractive 策略在水合后、页面可交互时加载脚本。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "根布局中的此导入做什么？\\napp/layout.tsx\\nimport \"./globals.css\";\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "仅将样式表应用于根页面",
      "创建 CSS Module",
      "在全应用范围内应用全局样式",
      "禁用内置 CSS 支持"
    ],
    "correctIndex": 2,
    "explanation": "在根布局中导入普通 CSS 文件，会将这些样式全局应用于 app 目录下的所有路由。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "此文件的用途是什么？\\napp/error.tsx\\n\"use client\"\\nexport default function Error({ reset }) {\\n  return <button onClick={reset}>Try again</button>;\\n}",
    "options": [
      "定义自定义 404 页面",
      "仅在构建期间运行",
      "它是 POST 错误的 Route Handler",
      "它捕获路由片段中的错误并渲染备用 UI"
    ],
    "correctIndex": 3,
    "explanation": "error.tsx 为其片段创建错误边界，reset 会在出错后尝试重新渲染该片段。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "下面的 UI 何时显示？\\napp/loading.tsx\\nexport default function Loading() {\\n  return <p>Loading data...</p>;\\n}",
    "options": [
      "仅请求失败时",
      "路由片段加载期间，作为 Suspense 备用内容",
      "仅构建期间",
      "每次客户端点击时"
    ],
    "correctIndex": 1,
    "explanation": "loading.tsx 用 Suspense 边界包裹该片段，并在内容准备期间显示其 UI。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "此调用做什么？\\napp/posts/[id]/page.tsx\\nimport { notFound } from \"next/navigation\";\\nexport default function Page() {\\n  notFound();\\n}",
    "options": [
      "重定向到主页",
      "抛出 500 错误",
      "以 404 状态渲染最近的 not-found.tsx",
      "以 200 状态渲染空页面"
    ],
    "correctIndex": 2,
    "explanation": "notFound() 会触发该片段的 not-found UI，并对直接请求发送 404 响应。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "点击此按钮时会发生什么？\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function Button() {\\n  const router = useRouter();\\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\\n}",
    "options": [
      "开始客户端切换到 /dashboard",
      "发生整页重新加载",
      "应用报错，因为 useRouter 需要 Pages Router",
      "URL 改变但不渲染新路由"
    ],
    "correctIndex": 0,
    "explanation": "next/navigation 的 useRouter 为 App Router 客户端组件提供用于客户端切换的 push。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "此处的 replace prop 改变了什么？\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/about\" replace>About</Link>;\\n}",
    "options": [
      "禁用该链接的预取",
      "替换当前历史条目，而不是新增一条",
      "强制整页重新加载",
      "让链接在新标签页打开"
    ],
    "correctIndex": 1,
    "explanation": "使用 replace 时，切换会更新当前浏览器历史条目，因此按返回键不会回到上一个页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "使用此配置请求 /old 会怎样？\\nnext.config.js\\nmodule.exports = {\\n  async redirects() {\\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\\n  }\\n};",
    "options": [
      "显示 /new 内容但 URL 保持 /old",
      "发出临时 307 重定向",
      "请求返回 404",
      "永久 308 重定向将浏览器送往 /new"
    ],
    "correctIndex": 3,
    "explanation": "permanent 设为 true 会发出 HTTP 308 重定向，而 rewrite 会保持原 URL 不变。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "此页面导出做什么？\\napp/page.tsx\\nexport const dynamic = \"force-dynamic\";\\nexport default function Page() {\\n  return <p>{Date.now()}</p>;\\n}",
    "options": [
      "仅在构建时缓存页面",
      "让该路由退出静态渲染，在每次请求时渲染",
      "禁用该页面的所有 JavaScript",
      "强制重定向到动态路由"
    ],
    "correctIndex": 1,
    "explanation": "force-dynamic 路由片段配置强制按需渲染，而不是使用预渲染结果。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "app-router",
      "caching"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "start 脚本需要什么并做什么？\\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }",
    "options": [
      "每次请求都重新构建应用",
      "仅启动开发服务器",
      "提供 .next 中已存在的生产构建",
      "自动部署到云主机"
    ],
    "correctIndex": 2,
    "explanation": "next start 会启动生产服务器，提供之前 next build 的输出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "此配置的效果是什么？\\nnext.config.js\\nmodule.exports = {\\n  poweredByHeader: false\\n};",
    "options": [
      "禁用所有 HTTP 头",
      "关闭服务器端渲染",
      "更改构建输出目录",
      "移除 X-Powered-By 响应头"
    ],
    "correctIndex": 3,
    "explanation": "poweredByHeader 设为 false 后，Next.js 不再在响应中发送 X-Powered-By 头。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "为什么这里 default.tsx 有用？\\napp/@modal/default.tsx\\nexport default function Default() {\\n  return null;\\n}\\nSlot folder: app/@modal/(.)photo/[id]/page.tsx",
    "options": [
      "定义所有路由的根布局",
      "在硬切换时为插槽提供备用内容",
      "全局拦截每个请求",
      "创建 catch-all API 路由"
    ],
    "correctIndex": 1,
    "explanation": "并行路由插槽需要 default.tsx 备用内容，因为整页加载时 Next.js 无法恢复当前活动插槽的状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "使用这样两个路由组的主要原因是什么？\\napp/(shop)/layout.tsx\\napp/(admin)/layout.tsx\\napp/(shop)/products/page.tsx\\napp/(admin)/dashboard/page.tsx",
    "options": [
      "第二个组被路由系统忽略",
      "其中一个的 URL 变为 /(shop)/products",
      "两个组都创建不同布局，同时保持干净的 URL",
      "它能并行渲染这两个页面"
    ],
    "correctIndex": 2,
    "explanation": "路由组让不同区段拥有独立布局，而不在 URL 中添加组名。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "此文件在构建时生成哪些路径？\\napp/blog/[slug]/page.tsx\\nexport async function generateStaticParams() {\\n  return [{ slug: \"a\" }, { slug: \"b\" }];\\n}\\nexport default function Page() { return <p>Post</p>; }",
    "options": [
      "构建时仅生成 /blog/a 和 /blog/b",
      "构建时生成所有可能的 slug",
      "直到请求时才生成路径",
      "仅 /blog/index"
    ],
    "correctIndex": 0,
    "explanation": "generateStaticParams 列出 Next.js 在构建时为动态片段预渲染的参数值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "next/link 在 Next.js 应用中提供哪项切换益处？",
    "options": [
      "每次点击都强制整页重新加载文档",
      "在客户端预取并切换到路由",
      "仅在 Route Handlers 内起作用",
      "将每个链接都转为服务器重定向"
    ],
    "correctIndex": 1,
    "explanation": "Link 组件启用客户端切换，并可预取链接的路由，这避免了普通路由变化时的整页重新加载。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "用户在 App Router 中点击 Link 组件时会发生什么？",
    "options": [
      "Next.js 无需重新加载整个文档便切换到该路由",
      "浏览器向该路由提交 POST 请求",
      "该路由仅在构建时渲染",
      "URL 改变但渲染的页面不变"
    ],
    "correctIndex": 0,
    "explanation": "Link 在 App Router 中执行客户端切换，新路由会被获取并渲染，同时复用现有文档。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Link 的哪个 prop 会替换当前浏览器历史条目，而不是新增一条？",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "replace prop 会更新当前历史条目，随后按返回键会回到被替换条目之前的页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "App Router 中哪个 hook 在客户端组件中返回当前 URL 的 pathname？",
    "options": [
      "next/router 的 useRouter",
      "next/link 的 useParams",
      "next/link 的 useSearchParams",
      "next/navigation 的 usePathname"
    ],
    "correctIndex": 3,
    "explanation": "next/navigation 的 usePathname 在 App Router 客户端组件中公开当前 pathname，next/router 属于 Pages Router。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "App Router 客户端组件中哪个 API 发起编程式客户端切换？",
    "options": [
      "next/navigation 中 useRouter 的 router.push",
      "next/router 中 useRouter 的 router.push",
      "next/link 的 redirect",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "next/navigation 的 useRouter 返回带 push 的 App Router 路由器，该方法会发起到新路径的客户端切换。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "在 App Router 服务器代码（如 Server Component）中，哪个函数执行重定向？",
    "options": [
      "next/config 的 permanentRedirect",
      "next/navigation 的 redirect",
      "next/navigation 的 NextResponse.rewrite",
      "next/navigation 的 useRouter"
    ],
    "correctIndex": 1,
    "explanation": "next/navigation 的 redirect 可在 Server Components、Server Actions 和 Route Handlers 中调用，在 Server Component 中它会发送重定向响应而不是渲染页面。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "rewrite 与 redirect 在 Next.js 里的核心差别是什么？",
    "options": [
      "rewrite 会改变浏览器 URL，redirect 不会",
      "rewrite 只在客户端组件中起作用",
      "rewrite 在 URL 不变的情况下提供另一路由，redirect 会改变 URL",
      "redirect 只在构建时起作用"
    ],
    "correctIndex": 2,
    "explanation": "rewrite 将传入路径映射到另一目标，同时保持地址栏不变；redirect 则将浏览器发送到不同 URL。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Next.js 服务器代码中 permanentRedirect 发送哪个 HTTP 状态？",
    "options": [
      "200 OK",
      "302 Found",
      "307 临时重定向",
      "308 永久重定向"
    ],
    "correctIndex": 3,
    "explanation": "permanentRedirect 发送 HTTP 308 响应，redirect 函数在 Server Components 和 Route Handlers 中发送 307。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Server Components 在 App Router 中在哪里执行？",
    "options": [
      "仅在服务器上",
      "在服务器和浏览器中同等执行",
      "在服务工作线程内",
      "仅在浏览器中"
    ],
    "correctIndex": 0,
    "explanation": "Server Components 在服务器上渲染，其仅服务器代码不会包含在浏览器包中，渲染输出会发送到客户端。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Server Components 原生支持哪种数据请求模式？",
    "options": [
      "仅通过单独的 API 路由请求",
      "服务器渲染期间直接 await 数据源",
      "渲染期间从 localStorage 读取数据",
      "水合前调用浏览器全局变量"
    ],
    "correctIndex": 1,
    "explanation": "Server Components 可在服务器上直接 await 数据源，这让许多读取无需单独的 API 层。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Server Component 内部不可用的是哪个 API？",
    "options": [
      "带 await 的 fetch",
      "params prop",
      "服务器端环境变量",
      "浏览器 window 对象"
    ],
    "correctIndex": 2,
    "explanation": "window 对象仅浏览器可用，服务器渲染时不可用，Server Components 可使用服务器端 API 和已 await 的数据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "App Router 中哪个指令创建客户端组件边界？",
    "options": [
      "use server",
      "use memo",
      "use browser",
      "use client"
    ],
    "correctIndex": 3,
    "explanation": "use client 指令将模块标记为客户端组件边界，从该模块导入的文件也属于该客户端边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Next.js 模块中 use client 指令必须出现在哪里？",
    "options": [
      "顶部，导入之前",
      "所有导入之后",
      "导出的组件内部",
      "next.config.js 里"
    ],
    "correctIndex": 0,
    "explanation": "该指令必须在文件顶部、导入之前，这样 Next.js 才能识别该模块为客户端边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Server Component 向 Client Component 传 props 时有什么约束？",
    "options": [
      "Props 必须是 React 元素",
      "Props 必须能在服务器与客户端边界间序列化",
      "Props 必须从 cookies() 读取",
      "Props 必须从 route.ts 导出"
    ],
    "correctIndex": 1,
    "explanation": "Server Components 传给 Client Components 的 props 必须可序列化，函数和许多类实例无法跨越该边界。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "页面请求期间 Next.js 最初如何处理 Client Component？",
    "options": [
      "从不在服务器上渲染它",
      "将其转为 Route Handler",
      "可预渲染为 HTML，然后在浏览器中水合",
      "跳过它直到点击链接"
    ],
    "correctIndex": 2,
    "explanation": "Client Components 可在服务器预渲染生成初始 HTML，浏览器随后将其水合，使客户端交互功能生效。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "哪个 fetch 选项让请求退出 Next.js Data Cache？",
    "options": [
      "cache: \"force-cache\"",
      "next: { revalidate: 60 }",
      "next: { tags: [\"posts\"] }",
      "cache: \"no-store\""
    ],
    "correctIndex": 3,
    "explanation": "cache 设为 no-store 会跳过 Data Cache 并在请求时获取，force-cache 则选择使用缓存。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "哪个 fetch 选项明确将响应存入 Next.js Data Cache？",
    "options": [
      "cache: \"force-cache\"",
      "cache: \"no-store\"",
      "dynamic: \"force-dynamic\"",
      "runtime: \"edge\""
    ],
    "correctIndex": 0,
    "explanation": "force-cache 告诉 Next.js 缓存 fetch 响应，这是明确选择缓存 fetch 数据的方式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "App Router 中 fetch 的 next: { revalidate: 60 } 做什么？",
    "options": [
      "禁用服务器上的所有渲染",
      "缓存响应并允许在 60 秒间隔后刷新",
      "60 秒后创建重定向",
      "强制使用 Edge Runtime"
    ],
    "correctIndex": 1,
    "explanation": "revalidate fetch 选项启用基于时间的缓存，缓存响应在指定间隔后可刷新。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "哪个函数按需使特定路径的缓存数据失效？",
    "options": [
      "cacheLife",
      "usePathname",
      "revalidatePath",
      "redirect"
    ],
    "correctIndex": 2,
    "explanation": "revalidatePath 会失效与某路径关联的缓存数据，下一次请求可为该路径渲染新内容。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "哪个函数使带缓存标签的数据失效？",
    "options": [
      "cacheTag",
      "revalidateTag",
      "generateStaticParams",
      "permanentRedirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidateTag 将带标签的缓存条目标记为过期，它是 cacheTag 的按需对应函数。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "从页面或布局导出 revalidate 有什么作用？",
    "options": [
      "为路由设置基于时间的重新生成间隔",
      "设置请求超时",
      "强制客户端重定向",
      "全局禁用所有缓存"
    ],
    "correctIndex": 0,
    "explanation": "路由片段的 revalidate 导出配置了增量静态再生成，间隔到期后静态路由可重新生成。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Next.js 中的静态生成是什么？",
    "options": [
      "在 Edge Runtime 上渲染每个请求",
      "在请求到来前将路由预渲染为 HTML",
      "将所有数据存入浏览器 localStorage",
      "将 Route Handlers 转为 Client Components"
    ],
    "correctIndex": 1,
    "explanation": "静态生成在请求到来前预渲染路由输出，生成的 HTML 可从缓存或静态主机快速提供。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "next.config.js 中的 output: \"export\" 产生什么？",
    "options": [
      "仅一个 Node.js 服务器包",
      "没有 HTML 的单个 JavaScript 包",
      "out 目录中的静态站点",
      "自动生成的 Docker 镜像"
    ],
    "correctIndex": 2,
    "explanation": "静态导出会将 HTML 和资源写入 out 目录，结果无需 Node.js 服务器即可托管。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "哪个 Next.js API 读取会让路由选择动态渲染？",
    "options": [
      "仅 generateStaticParams",
      "Link 预取",
      "普通 CSS 导入",
      "渲染期间读取 cookies() 或 headers()"
    ],
    "correctIndex": 3,
    "explanation": "读取 cookies() 或 headers() 等请求专属 API 需要在请求时渲染，这让路由退出完全静态的结果。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "server-components"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "路由片段中 dynamic = \"force-dynamic\" 做什么？",
    "options": [
      "强制每次请求都渲染路由",
      "永久缓存路由",
      "创建永久重定向",
      "禁用所有 Route Handlers"
    ],
    "correctIndex": 0,
    "explanation": "force-dynamic 让路由退出静态渲染，Next.js 按需为每个请求渲染它。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "app-router"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Suspense 如何在 App Router 中支持流式传输？",
    "options": [
      "为慢组件禁用 JavaScript",
      "让备用 UI 在较慢内容流式传入时出现",
      "将页面转为 API 路由",
      "在运行时构建每条路由"
    ],
    "correctIndex": 1,
    "explanation": "Suspense 边界让页面外壳先到达，较慢内容就绪时会在流中被替换进来。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "loading.tsx 文件为其路由片段创建什么？",
    "options": [
      "自定义 404 处理器",
      "GET 的 Route Handler",
      "带加载 UI 的 Suspense 边界",
      "静态导出配置文件"
    ],
    "correctIndex": 2,
    "explanation": "loading.tsx 用 Suspense 边界包裹该片段，其 UI 会在片段内容准备期间显示。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Route Handler 要启用 Edge Runtime 该怎么做？",
    "options": [
      "在 route.ts 中添加 use client",
      "导出 runtime = \"edge\"",
      "将文件放在 public 下",
      "在 next.config.js 中设置 basePath"
    ],
    "correctIndex": 3,
    "explanation": "将路由片段配置导出 runtime 设为 edge 后，Route Handler 会在 Edge Runtime 上运行，默认则使用 Node.js 运行时。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "在 Next.js Edge Runtime 中运行的代码有什么限制？",
    "options": [
      "fs 等仅 Node.js API 不可用",
      "不能返回 JSON 响应",
      "不能读取请求 URL",
      "仅在 next build 期间运行"
    ],
    "correctIndex": 0,
    "explanation": "Edge Runtime 不公开完整的 Node.js API，fs 等仅 Node 模块不能在其中使用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "App Router route.ts 文件中哪个导出处理 GET 请求？",
    "options": [
      "export async function handleGet",
      "export async function GET",
      "export default function GET",
      "export const get = true"
    ],
    "correctIndex": 1,
    "explanation": "Route Handlers 导出以大写 HTTP 方法命名的函数，GET 处理该路由片段的 GET 请求。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Next.js Route Handler 中通常返回哪种响应形式？",
    "options": [
      "不带 Response 的普通对象",
      "JSX 元素",
      "Response.json(data)",
      "从 next/link 导入的 redirect"
    ],
    "correctIndex": 2,
    "explanation": "Route Handlers 返回 Web Response 对象，Response.json 是创建 JSON 响应的简洁方式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "App Router 中哪种文件约定定义 Route Handler？",
    "options": [
      "带导出处理函数的 page.tsx",
      "带 GET 导出的 layout.tsx",
      "app 内的 api.js",
      "route.ts 或 route.js"
    ],
    "correctIndex": 3,
    "explanation": "route.ts 或 route.js 文件定义其片段的 Route Handler，它替代了该 URL 的页面 UI，而不是渲染页面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "page.tsx 与 route.ts 同时存在于同一 App Router 片段时会发生什么？",
    "options": [
      "Next.js 报告冲突，因为两者定义同一路由",
      "页面总是静默胜出",
      "Route Handler 总是静默胜出",
      "Next.js 为同一 URL 创建两个版本"
    ],
    "correctIndex": 0,
    "explanation": "片段只能包含页面文件或 Route Handler 来对应同一 URL，两者兼有会造成路由冲突。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Pages Router 中 API 路由文件放在哪里？",
    "options": [
      "app/api",
      "pages/api",
      "public/api",
      "src/routes/api"
    ],
    "correctIndex": 1,
    "explanation": "pages/api 下的文件是 Pages Router 中的 API 端点，在 /api URL 前缀下提供服务。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Pages Router API 路由处理函数使用哪种签名？",
    "options": [
      "(request) => Response.json(data)",
      "(params) => JSX",
      "(req, res) => void",
      "({ children }) => JSX"
    ],
    "correctIndex": 2,
    "explanation": "Pages Router API 路由默认导出一个接收 req 和 res 的函数，处理函数通过 res 写出响应。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "pages/api 中的文件用哪个 URL 前缀？",
    "options": [
      "/public",
      "/app",
      "/server",
      "/api"
    ],
    "correctIndex": 3,
    "explanation": "pages/api/hello.ts 文件在 /api/hello 提供服务，pages/api 目录贡献了 /api 前缀。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "哪个指令将模块标记为包含 Server Actions？",
    "options": [
      "use server",
      "use client",
      "use cache",
      "use route"
    ],
    "correctIndex": 0,
    "explanation": "use server 指令标记可从客户端调用的服务器端函数，导出的 Server Actions 必须是异步函数。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "App Router 客户端组件如何调用 Server Action？",
    "options": [
      "从 next/server 导入 fetch",
      "导入该服务器动作，并在事件处理函数或表单中调用它",
      "编写 pages/api 处理函数",
      "给组件添加 runtime = \"edge\""
    ],
    "correctIndex": 1,
    "explanation": "从 use server 模块导出的 Server Action 可导入客户端组件，调用它会在服务器上运行该函数。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "App Router 中如何将 Server Action 附到表单？",
    "options": [
      "通过表单元素的 onClick 处理函数",
      "通过 next.config.js 重定向",
      "通过表单的 action prop",
      "通过名为 action.ts 的 Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "将 Server Action 传给表单的 action prop 会把表单提交到该服务器函数，许多变更无需自定义 API 端点。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "表单调用 Server Action 时使用哪个 HTTP 方法？",
    "options": [
      "GET",
      "HEAD",
      "PUT",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "Server Action 提交使用 POST 请求，动作本身仍在服务器上运行。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Server Action 变更后常用哪个再验证调用？",
    "options": [
      "受影响路径的 revalidatePath",
      "客户端中的 usePathname",
      "动作中的 generateStaticParams",
      "带 replace 的 next/link"
    ],
    "correctIndex": 0,
    "explanation": "数据变更后，Server Action 可为受影响路由调用 revalidatePath，下一次请求便会使用新的缓存数据。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "对使用 Server Actions 的表单而言，渐进增强意味着什么？",
    "options": [
      "客户端 JavaScript 加载前，表单仍可提交到 Server Action",
      "动作被转为 GET 请求",
      "表单只能在启用 JavaScript 时工作",
      "动作仅在 next build 期间运行"
    ],
    "correctIndex": 1,
    "explanation": "Server Actions 与表单 action 配合时支持渐进增强，客户端水合完成前表单也可提交。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "如果 use server 模块导出非异步函数，会发生什么错误？",
    "options": [
      "Next.js 静默将其转为客户端组件",
      "它自动变为 Route Handler",
      "Next.js 拒绝它，因为 Server Action 导出必须是异步的",
      "它用默认 cacheLife 配置缓存"
    ],
    "correctIndex": 2,
    "explanation": "Server Action 导出必须是异步函数，use server 模块导出非异步函数是无效的。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Next.js 异步函数中 use cache 指令做什么？",
    "options": [
      "禁用所有服务器渲染",
      "将函数转为 Route Handler",
      "强制客户端重定向",
      "缓存函数结果供复用"
    ],
    "correctIndex": 3,
    "explanation": "启用 Cache Components 后，use cache 存储异步函数或组件的结果，后续请求可复用该缓存结果。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "cacheLife 在缓存的 Next.js 函数中提供什么？",
    "options": [
      "命名缓存生命周期配置，如 hours 或 days",
      "浏览器历史替换标志",
      "Route Handler 方法导出",
      "静态导出输出目录"
    ],
    "correctIndex": 0,
    "explanation": "cacheLife 为缓存工作指定生命周期配置，hours 和 days 等配置描述缓存数据可复用多久。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "缓存的 Next.js 数据中 cacheTag 的用途是什么？",
    "options": [
      "将运行时改为 edge",
      "给缓存数据打标签，以便 revalidateTag 使其失效",
      "创建动态路由片段",
      "预取 Link 目标"
    ],
    "correctIndex": 1,
    "explanation": "cacheTag 为缓存数据添加一个或多个标签，用匹配标签调用 revalidateTag 可按需使该数据失效。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "通过增量静态再生成，Next.js 应用能够做什么？",
    "options": [
      "禁用所有缓存",
      "更快地编译 TypeScript",
      "构建后按选定间隔更新静态生成的页面",
      "仅从浏览器缓存提供页面"
    ],
    "correctIndex": 2,
    "explanation": "ISR 会在配置的间隔后在后台重新生成单个静态页面，它结合了静态交付与周期性新鲜的数据。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "generateStaticParams 为动态片段提供什么？",
    "options": [
      "构建时预渲染的参数值列表",
      "每条未知路由的重定向",
      "客户端路由器实例",
      "fetch 响应的缓存标签"
    ],
    "correctIndex": 3,
    "explanation": "generateStaticParams 返回 Next.js 为动态路由预渲染的参数组合，常与静态生成一起使用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "对静态生成的动态路由，dynamicParams = false 意味着什么？",
    "options": [
      "未知参数值返回 404",
      "所有可能参数值都在构建时渲染",
      "路由切换到 Edge Runtime",
      "路由变为 Server Action"
    ],
    "correctIndex": 0,
    "explanation": "dynamicParams 设为 false 后，只允许 generateStaticParams 返回的路径，其他参数值会渲染 not-found UI。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Next.js 中静态渲染与动态渲染的区别是什么？",
    "options": [
      "静态渲染仅在客户端组件中运行，动态渲染仅在服务器组件中运行",
      "静态渲染在请求前生成输出，动态渲染在请求时运行",
      "静态渲染需要 Route Handlers，动态渲染需要 API 路由",
      "静态渲染禁用缓存，动态渲染启用缓存"
    ],
    "correctIndex": 1,
    "explanation": "静态渲染在请求前生成路由输出，通常在构建时或再验证期间；动态渲染为每次请求计算输出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "prefetch={false} 在此处改变了什么？\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\\n}",
    "options": [
      "该链接不再导航",
      "该路由不被预取，但点击仍会导航",
      "浏览器在点击时会整页重新加载",
      "该路由返回 404"
    ],
    "correctIndex": 1,
    "explanation": "将 prefetch 设置为 false 会禁用该 Link 的预取。点击该链接时仍会进行客户端导航。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "点击该按钮时会发生什么？\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function Go() {\\n  const router = useRouter();\\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\\n}",
    "options": [
      "开始客户端导航到 /dashboard",
      "向 /dashboard 发送一个 POST 请求",
      "页面从服务器重新加载",
      "在表单之外什么也不会发生"
    ],
    "correctIndex": 0,
    "explanation": "next/navigation 中的 useRouter 提供了用于 App Router 客户端导航的 push。点击后会导航到 /dashboard，而不会整页重新加载文档。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "这个点击处理函数对历史记录有什么影响？\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function LoginButton() {\\n  const router = useRouter();\\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\\n}",
    "options": [
      "在新标签页中打开 /login",
      "预取 /login 但不导航",
      "用 /login 替换当前历史记录条目",
      "完全清除浏览器历史记录"
    ],
    "correctIndex": 2,
    "explanation": "router.replace 在导航的同时替换当前历史记录条目。前一页不会作为单独的“后退”条目被添加。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "访问 /team/alpha 时，pathname 包含什么？\\n\"use client\"\\nimport { usePathname } from \"next/navigation\";\\nexport default function Crumb() {\\n  return <p>{usePathname()}</p>;\\n}",
    "options": [
      "/team",
      "alpha",
      "相对于布局的相对路径",
      "/team/alpha"
    ],
    "correctIndex": 3,
    "explanation": "usePathname 返回当前 URL 的 pathname。对于 /team/alpha，它返回完整路径 /team/alpha。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "对于未登录用户，这个 Server Component 会产生什么响应？\\napp/dashboard/page.tsx\\nimport { redirect } from \"next/navigation\";\\nexport default function Page() {\\n  if (!isLoggedIn()) redirect(\"/login\");\\n  return <h1>Dashboard</h1>;\\n}",
    "options": [
      "307 重定向到 /login 的响应",
      "包含 Dashboard 的 HTML 页面",
      "正文为空的 200 响应",
      "URL 中仍保持 /dashboard 的重写"
    ],
    "correctIndex": 0,
    "explanation": "next/navigation 中的 redirect 会停止渲染并发送临时重定向响应。在 Server Component 中状态码为 307。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-components"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "这个服务端调用会产生哪个状态码？\\nimport { permanentRedirect } from \"next/navigation\";\\nexport default function Page() {\\n  permanentRedirect(\"/new-home\");\\n}",
    "options": [
      "200 OK",
      "308 Permanent Redirect",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 1,
    "explanation": "permanentRedirect 发送 HTTP 308 响应。它告诉客户端应永久使用该目标地址。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "使用此配置时，对 /old 的请求会收到什么？\\nnext.config.js\\nmodule.exports = {\\n  async rewrites() {\\n    return [{ source: \"/old\", destination: \"/new\" }];\\n  }\\n};",
    "options": [
      "308 重定向到 /new",
      "404 响应",
      "客户端导航到 /new",
      "URL 仍为 /old，但内容是 /new 的内容"
    ],
    "correctIndex": 3,
    "explanation": "此重写在内部将 /old 映射到 /new。浏览器地址栏仍显示 /old，同时提供目标路径的内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "这个数据取数在哪里执行？\\napp/posts/page.tsx\\nexport default async function Page() {\\n  const res = await fetch(\"https://api.example.com/posts\");\\n  const posts = await res.json();\\n  return <p>{posts.length}</p>;\\n}",
    "options": [
      "在浏览器中水合之后",
      "在 Pages Router API 路由中",
      "在 service worker 中",
      "在服务器上，因为这是 Server Component"
    ],
    "correctIndex": 3,
    "explanation": "没有 use client 时，App Router 页面是 Server Component。它的 fetch 在渲染期间于服务器上运行。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "这个指令建立了什么？\\napp/counter.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Counter() {\\n  const [count, setCount] = useState(0);\\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\\n}",
    "options": [
      "Client Component 边界",
      "用于 POST 的 Route Handler",
      "静态导出标记",
      "永久重定向"
    ],
    "correctIndex": 0,
    "explanation": "模块顶部的 use client 指令创建了 Client Component 边界。该模块中仅客户端代码可以在此处使用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "这个 Server Component 渲染时会发生什么？\\napp/page.tsx\\nexport default function Page() {\\n  return <Counter value={new Date()} />;\\n}\\napp/counter.tsx\\n\"use client\"\\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }",
    "options": [
      "日期作为仅服务器端的值流式传输",
      "Next.js 因服务器到客户端的 props 必须可序列化而拒绝 Date prop",
      "该组件变成 Route Handler",
      "客户端会自动重建 Date 对象"
    ],
    "correctIndex": 1,
    "explanation": "从 Server Component 传给 Client Component 的 props 必须可序列化。Date 实例在这个边界中不是有效的可序列化 prop。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "这段 fetch 中 cache: \"no-store\" 有什么作用？\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\\n  return res.json();\\n}",
    "options": [
      "永久缓存该响应",
      "将响应存储到 localStorage",
      "在请求时不使用 Data Cache 取新数据",
      "仅在 next build 时运行"
    ],
    "correctIndex": 2,
    "explanation": "no-store 使该请求不使用 Data Cache。Next.js 会在请求时取数据，而不是复用缓存的响应。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "这个已缓存的 fetch 如何刷新？\\nasync function getPosts() {\\n  const res = await fetch(\"https://api.example.com/posts\", {\\n    next: { revalidate: 60 }\\n  });\\n  return res.json();\\n}",
    "options": [
      "永不刷新",
      "每次客户端点击时刷新",
      "60 秒后重定向",
      "该缓存响应在 60 秒间隔后可重新生成"
    ],
    "correctIndex": 3,
    "explanation": "next.revalidate 选项启用基于时间的缓存。缓存响应在 60 秒后变旧并可被刷新。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "revalidateTag 在此处有什么作用？\\nasync function getPosts() {\\n  return fetch(\"https://api.example.com/posts\", {\\n    next: { tags: [\"posts\"] }\\n  });\\n}\\nexport async function refresh() { revalidateTag(\"posts\"); }",
    "options": [
      "使标记为 posts 的缓存取数数据失效",
      "删除 posts 路由",
      "创建 Server Action",
      "强制页面使用 Edge Runtime"
    ],
    "correctIndex": 0,
    "explanation": "该 fetch 响应已标记为 posts。revalidateTag 将匹配的缓存数据标记为陈旧，以便刷新。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "这个 Server Action 运行后会发生什么？\\napp/actions.ts\\n\"use server\"\\nimport { revalidatePath } from \"next/cache\";\\nexport async function updatePost() {\\n  await savePost();\\n  revalidatePath(\"/blog\");\\n}",
    "options": [
      "/blog 路由被删除",
      "/blog 的缓存数据对下一次请求失效",
      "浏览器自动导航到 /blog",
      "该 action 被转换为 GET 处理函数"
    ],
    "correctIndex": 1,
    "explanation": "revalidatePath 使给定路径的缓存数据失效。之后对 /blog 的下一次请求即可用更新后的数据渲染。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "部署后这个路由如何刷新？\\napp/products/page.tsx\\nexport const revalidate = 600;\\nexport default async function Page() {\\n  return <h1>Products</h1>;\\n}",
    "options": [
      "每次客户端点击都会触发重建",
      "该路由从不缓存",
      "该页面是静态的，直到 600 秒间隔允许重新生成",
      "该路由在 Edge Runtime 上运行"
    ],
    "correctIndex": 2,
    "explanation": "revalidate 段配置启用基于时间的静态再生。配置的间隔之后即可重新生成页面输出。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "使用此配置时，/blog/unknown 会发生什么？\\napp/blog/[slug]/page.tsx\\nexport const dynamicParams = false;\\nexport async function generateStaticParams() {\\n  return [{ slug: \"known\" }];\\n}",
    "options": [
      "在请求时以 slug 为 unknown 渲染",
      "重定向到 /blog",
      "使用 Edge Runtime",
      "因为该参数未预渲染，所以返回未找到界面"
    ],
    "correctIndex": 3,
    "explanation": "将 dynamicParams 设置为 false 会禁用不在 generateStaticParams 中的参数的渲染。未知 slug 会渲染未找到界面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "哪些路径在构建时预渲染？\\napp/blog/[slug]/page.tsx\\nexport async function generateStaticParams() {\\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\\n}",
    "options": [
      "/blog/alpha 和 /blog/beta",
      "仅 /blog/index",
      "所有可能的 slug",
      "运行时之前没有路径"
    ],
    "correctIndex": 0,
    "explanation": "generateStaticParams 返回要预渲染的参数值。这些条目在构建时生成 /blog/alpha 和 /blog/beta。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "使用此配置时，next build 会写出什么？\\nnext.config.js\\nmodule.exports = {\\n  output: \"export\"\\n};",
    "options": [
      ".next/standalone 中的 Node.js 服务器",
      "out 目录中的静态站点",
      "Docker 镜像",
      "仅源映射文件"
    ],
    "correctIndex": 1,
    "explanation": "将 output 设置为 export 会在 out 目录生成静态 HTML 和资源。这些文件可由静态主机托管。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "访客使用此页面时会先看到什么？\\napp/page.tsx\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\\n}",
    "options": [
      "Feed 完成之前什么也看不到",
      "由于 Suspense 仅限服务器端而出错",
      "先显示回退文本，然后在 Feed 就绪时显示 Feed",
      "Feed 被渲染两次"
    ],
    "correctIndex": 2,
    "explanation": "Suspense 回退内容随初始外壳一起发送。较慢的内容完成后会流式进入该边界。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "这个界面何时显示？\\napp/orders/loading.tsx\\nexport default function Loading() {\\n  return <p>Loading orders</p>;\\n}",
    "options": [
      "仅在请求失败之后",
      "仅在静态导出期间",
      "应用中任意位置的每次客户端点击时",
      "orders 段加载时，作为 Suspense 回退"
    ],
    "correctIndex": 3,
    "explanation": "loading.tsx 为 orders 段创建了 Suspense 边界。在该段内容准备期间会显示其界面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "这个处理函数在哪里执行？\\napp/api/edge/route.ts\\nexport const runtime = \"edge\";\\nexport async function GET() {\\n  return Response.json({ edge: true });\\n}",
    "options": [
      "在 Edge Runtime 中",
      "默认在 Node.js 运行时中",
      "仅在构建时",
      "在浏览器中"
    ],
    "correctIndex": 0,
    "explanation": "runtime 段配置已设置为 edge。这使 Route Handler 在 Edge Runtime 中运行。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "这个 Edge Route Handler 为何失败？\\napp/api/edge/route.ts\\nexport const runtime = \"edge\";\\nimport fs from \"node:fs\";\\nexport async function GET() {\\n  return Response.json(fs.readdirSync(\".\"));\\n}",
    "options": [
      "Edge Runtime 不允许 GET",
      "Edge Runtime 中没有 node:fs 这类仅 Node.js 模块",
      "edge 不能使用 Response.json",
      "Route Handler 不能导出 runtime"
    ],
    "correctIndex": 1,
    "explanation": "Edge Runtime 不提供 node:fs 这类 Node.js API。Edge Route Handler 必须使用兼容的 API。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "GET /api/search?q=next 的 JSON 响应是什么？\\napp/api/search/route.ts\\nexport async function GET(request) {\\n  const q = request.nextUrl.searchParams.get(\"q\");\\n  return Response.json({ q });\\n}",
    "options": [
      "{ q: null }",
      "404 响应",
      "{ q: \"next\" }",
      "包含 next 的 HTML 页面"
    ],
    "correctIndex": 2,
    "explanation": "request.nextUrl.searchParams 读取查询字符串。对于 q=next，值为 next，因此 JSON 正文里 q 为 next。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "POST /api/echo（JSON 正文为 {\"ok\":true}）返回什么？\\napp/api/echo/route.ts\\nexport async function POST(request) {\\n  const body = await request.json();\\n  return Response.json(body);\\n}",
    "options": [
      "纯文本字符串",
      "405 Method Not Allowed 响应",
      "空的 204 响应",
      "相同的 JSON 正文"
    ],
    "correctIndex": 3,
    "explanation": "POST 导出处理该请求，request.json 解析 JSON 正文。Response.json 将解析后的对象作为 JSON 响应发送回去。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "这个 Route Handler 处理哪个请求？\\napp/api/item/route.ts\\nexport async function DELETE() {\\n  return Response.json({ deleted: true });\\n}",
    "options": [
      "DELETE /api/item",
      "GET /api/item",
      "POST /api/item",
      "PATCH /api/item"
    ],
    "correctIndex": 0,
    "explanation": "Route Handler 的方法名对应大写 HTTP 方法。这个 DELETE 导出处理 /api/item 的 DELETE 请求。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "哪个 URL 提供这个 Pages Router API 处理函数？\\npages/api/health.ts\\nexport default function handler(req, res) {\\n  res.status(200).json({ status: \"ok\" });\\n}",
    "options": [
      "/health",
      "/api/health",
      "/api/health.ts",
      "/pages/api/health"
    ],
    "correctIndex": 1,
    "explanation": "pages/api 下的文件会以不带文件扩展名的 /api 对外提供。这个处理函数提供 /api/health 并返回 JSON。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "对这个 API 路由发出 GET 请求时会发生什么？\\npages/api/only-post.ts\\nexport default function handler(req, res) {\\n  if (req.method !== \"POST\") {\\n    res.status(405).json({ error: \"Method not allowed\" });\\n    return;\\n  }\\n  res.status(200).json({ ok: true });\\n}",
    "options": [
      "返回 ok 为 true 的 200 响应",
      "404 响应",
      "带错误的 405 响应",
      "重定向到 /api/only-post"
    ],
    "correctIndex": 2,
    "explanation": "该处理函数检查 req.method，非 POST 方法时返回 405。因此 GET 请求会返回错误 JSON。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "当这个表单被提交时，会发生什么情况？\\napp/page.tsx\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData);\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "浏览器提交到 /api/create 的 Route Handler",
      "什么也不会发生，因为 action 需要 URL 字符串",
      "整页重新加载到 /",
      "表单数据由服务器上的 Server Action 处理"
    ],
    "correctIndex": 3,
    "explanation": "传入 form action 的 Server Action 会在服务器上接收 FormData。这个变更不需要自定义 API 路由。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "这个 Server Action 保存之后做什么？\\napp/actions.ts\\n\"use server\"\\nimport { redirect } from \"next/navigation\";\\nimport { revalidatePath } from \"next/cache\";\\nexport async function addTodo(formData) {\\n  await saveTodo(formData);\\n  revalidatePath(\"/todos\");\\n  redirect(\"/todos\");\\n}",
    "options": [
      "使 /todos 的缓存数据失效并重定向到 /todos",
      "创建静态导出",
      "仅重定向，不触碰缓存数据",
      "在保存之前在浏览器中执行重定向"
    ],
    "correctIndex": 0,
    "explanation": "变更之后，revalidatePath 使 /todos 的缓存数据失效。随后 redirect 将用户送回待办事项页面。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "从客户端代码调用时，submit 函数在哪里运行？\\napp/actions.ts\\n\"use server\"\\nexport async function submit(value) {\\n  return await save(value);\\n}\\napp/button.tsx\\n\"use client\"\\nimport { submit } from \"../actions\";",
    "options": [
      "仅在构建时",
      "在服务器上",
      "在 service worker 中",
      "在浏览器代码包内部"
    ],
    "correctIndex": 1,
    "explanation": "use server 指令使 submit 成为 Server Action。将其导入客户端代码会创建一次到服务器端执行的调用。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "这个 Server Action 从提交的表单中读取什么？\\napp/actions.ts\\n\"use server\"\\nexport async function create(formData) {\\n  const title = formData.get(\"title\");\\n  await save(title);\\n}",
    "options": [
      "仅请求头",
      "当前 pathname",
      "名为 title 的字段的值",
      "整个 URL 查询字符串"
    ],
    "correctIndex": 2,
    "explanation": "表单 action 接收 FormData。formData.get(\"title\") 读取名为 title 的输入字段提交的值。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "这个模块为何无效？\\napp/actions.ts\\n\"use server\"\\nexport const version = 1;\\nexport async function save() {\\n  return true;\\n}",
    "options": [
      "Server Action 必须位于 route.ts 中",
      "use server 不能与 import 一起使用",
      "use server 模块中不允许 async 导出",
      "use server 模块不能导出非 async 常量"
    ],
    "correctIndex": 3,
    "explanation": "use server 模块的导出必须是 async 函数。非 async 的 version 导出违反了该规则。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "启用 Cache Components 后会发生什么？\\napp/lib/stats.ts\\nimport { cacheLife } from \"next/cache\";\\nexport async function getStats() {\\n  \"use cache\"\\n  cacheLife(\"days\");\\n  return db.query(\"SELECT * FROM stats\");\\n}",
    "options": [
      "查询结果使用 days 配置缓存",
      "该函数变成 Server Action",
      "禁用所有缓存",
      "该函数仅在浏览器中运行"
    ],
    "correctIndex": 0,
    "explanation": "use cache 缓存 async 结果，cacheLife 指定 days 生命周期配置。稍后的调用者可以复用缓存值。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "revalidateTag(\"products\") 使什么失效？\\napp/lib/products.ts\\nimport { cacheTag } from \"next/cache\";\\nexport async function getProducts() {\\n  \"use cache\"\\n  cacheTag(\"products\");\\n  return db.query(\"SELECT * FROM products\"); }\\napp/actions.ts\\n\"use server\"\\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }",
    "options": [
      "应用中的所有 Route Handler",
      "标记为 products 的缓存数据",
      "仅客户端导航状态",
      "/products 布局文件"
    ],
    "correctIndex": 1,
    "explanation": "cacheTag 用 products 标记缓存结果。revalidateTag 使带有该标签的缓存条目失效。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Next.js 如何处理这个 fetch 响应？\\nasync function getUser() {\\n  const res = await fetch(\"https://api.example.com/user\", {\\n    cache: \"force-cache\"\\n  });\\n  return res.json();\\n}",
    "options": [
      "每次请求都取新数据",
      "将结果存储到 localStorage",
      "复用已缓存的 fetch 响应",
      "将请求转换为重定向"
    ],
    "correctIndex": 2,
    "explanation": "force-cache 明确将该 fetch 纳入 Data Cache。后续匹配的请求可以复用已存储的响应。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "在默认 fetch 行为且无任何选项时，这个 Server Component 中会发生什么？\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/latest\");\\n  return res.json();\\n}",
    "options": [
      "响应被永久缓存",
      "该请求仅在浏览器中运行",
      "Next.js 自动创建静态路由",
      "在请求时取响应，而不是存入 Data Cache"
    ],
    "correctIndex": 3,
    "explanation": "在标准 Next.js fetch 模型中，没有缓存选项的 fetch 不会存入 Data Cache。force-cache 或 next.revalidate 等显式选项才会启用缓存。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "首次生成之后，/catalog 如何提供？\\napp/catalog/page.tsx\\nexport const revalidate = 300;\\nexport default function Page() {\\n  return <h1>Catalog</h1>;\\n}",
    "options": [
      "从静态输出提供，直到 300 秒间隔允许重新生成",
      "仅在每次点击时渲染",
      "始终从 Edge Runtime 提供",
      "被转换为 API 路由"
    ],
    "correctIndex": 0,
    "explanation": "revalidate 导出配置基于时间的重新生成。页面可以静态提供，并在间隔之后刷新。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "这个 Route Handler 对 /old 返回什么？\\napp/old/route.ts\\nimport { NextResponse } from \"next/server\";\\nexport function GET(request) {\\n  return NextResponse.redirect(new URL(\"/home\", request.url));\\n}",
    "options": [
      "渲染 /home，同时 URL 中仍保持 /old",
      "重定向到 /home 的响应",
      "404 响应",
      "包含该 URL 的 JSON 正文"
    ],
    "correctIndex": 1,
    "explanation": "NextResponse.redirect 使用绝对 URL 创建重定向响应。浏览器被发送到 /home。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "对 /source 的请求从这个处理函数收到什么？\\napp/source/route.ts\\nimport { NextResponse } from \"next/server\";\\nexport function GET() {\\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\\n}",
    "options": [
      "永久重定向到 /destination",
      "404 响应",
      "URL 仍为 /source，但内容是 /destination 的内容",
      "纯文本响应"
    ],
    "correctIndex": 2,
    "explanation": "NextResponse.rewrite 在内部提供另一条路由。地址栏仍停留在原始 URL。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "这个 Link 导航到哪个 URL？\\nimport Link from \"next/link\";\\nexport default function SearchLink() {\\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\\n}",
    "options": [
      "/search",
      "/search/pathname/query",
      "/search/next",
      "/search?q=next"
    ],
    "correctIndex": 3,
    "explanation": "Link href 对象支持 pathname 和 query 字段。Next.js 为此次导航构建出 URL /search?q=next。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "这个 Link 中 scroll={false} 改变了什么？\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\\n}",
    "options": [
      "导航后不会自动滚动到顶部",
      "该链接不能被预取",
      "该链接在新标签页中打开",
      "浏览器整页重新加载"
    ],
    "correctIndex": 0,
    "explanation": "默认情况下 Link 在导航后滚动到顶部。将 scroll 设置为 false 会保留当前滚动位置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "对于 /search?q=next，这个 Client Component 读取什么？\\n\"use client\"\\nimport { useSearchParams } from \"next/navigation\";\\nexport default function Query() {\\n  return <p>{useSearchParams().get(\"q\")}</p>;\\n}",
    "options": [
      "当前 pathname",
      "查询值 next",
      "请求头",
      "路由参数对象"
    ],
    "correctIndex": 1,
    "explanation": "useSearchParams 在 App Router Client Component 中读取 URL 查询字符串。对于 q=next，它返回 next。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "default.tsx 在此处为何有用？\\napp/@modal/default.tsx\\nexport default function Default() {\\n  return null;\\n}\\napp/@modal/(.)photo/[id]/page.tsx\\nexport default function Photo() { return <dialog open>Photo</dialog>; }",
    "options": [
      "定义根布局",
      "创建 catch-all API 路由",
      "在硬导航时为并行插槽提供回退",
      "强制每次照片都重定向"
    ],
    "correctIndex": 2,
    "explanation": "并行路由插槽需要 default.tsx，因为 Next.js 在整页加载时无法恢复活动插槽状态。返回 null 会隐藏该插槽。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "这个拦截路由启用了什么用户体验？\\napp/feed/(.)photo/[id]/page.tsx\\nexport default function PhotoModal() {\\n  return <dialog open>Photo</dialog>;\\n}",
    "options": [
      "每次点击照片都整页重新加载",
      "返回 JSON 的 Route Handler",
      "没有客户端路由的静态导出",
      "客户端导航时在信息流上方显示模态框，直接访问则渲染完整的页面"
    ],
    "correctIndex": 3,
    "explanation": "(.) 约定在客户端导航期间拦截同层级路由。直接访问该 URL 会渲染正常的整页路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "linking"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "/blog/hello 渲染什么？\\napp/blog/[slug]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "<h1>hello</h1>",
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "404 页面"
    ],
    "correctIndex": 0,
    "explanation": "[slug] 段从 URL 中捕获 hello。await params 后 slug 为 hello，因此标题渲染 hello。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "server-components"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "哪些 URL 匹配这个路由文件？\\napp/shop/[[...slug]]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\\n}",
    "options": [
      "仅 /shop/a/b",
      "/shop 和 /shop/a/b 两者",
      "仅 /shop",
      "没有 URL，因为文件夹名无效"
    ],
    "correctIndex": 1,
    "explanation": "可选 catch-all 段可匹配基础路径以及其后的任意数量段。/shop 和 /shop/a/b 都会渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "哪个 URL 提供这个页面？\\napp/(shop)/products/page.tsx\\nexport default function Products() {\\n  return <h1>Products</h1>;\\n}",
    "options": [
      "/(shop)/products",
      "/shop/products",
      "/products",
      "/products/shop"
    ],
    "correctIndex": 2,
    "explanation": "括号中的路由组会从 URL 路径中省略。该页面在 /products 提供。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "产品缺失时此处会发生什么？\\napp/products/[id]/page.tsx\\nimport { notFound } from \"next/navigation\";\\nexport default function Page() {\\n  notFound();\\n}",
    "options": [
      "500 错误页",
      "状态为 200 的空页面",
      "重定向到 /products",
      "最近的未找到界面，状态码为 404"
    ],
    "correctIndex": 3,
    "explanation": "notFound 触发该段的未找到界面。直接请求会收到 404 响应。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "POST /api/revalidate（正文为 {\"tag\":\"posts\"}）做什么？\\napp/api/revalidate/route.ts\\nimport { revalidateTag } from \"next/cache\";\\nexport async function POST(request) {\\n  const tag = (await request.json()).tag;\\n  revalidateTag(tag);\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "使标记为 posts 的缓存数据失效并返回 JSON",
      "在 /posts 创建新路由",
      "删除请求正文",
      "重定向到 /api/posts"
    ],
    "correctIndex": 0,
    "explanation": "该处理函数从 JSON 正文读取标签并调用 revalidateTag。匹配的缓存数据被失效，处理函数返回 JSON 响应。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "这两个 fetch 如何分别处理？\\napp/page.tsx\\nexport default async function Page() {\\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\\n  return <p>{cached.status} {fresh.status}</p>;\\n}",
    "options": [
      "两者都永久缓存",
      "第一个可复用缓存数据，第二个在请求时取新数据",
      "两者在服务器渲染时都跳过",
      "第一个在 Edge Runtime 中运行，第二个在 Node.js 中运行"
    ],
    "correctIndex": 1,
    "explanation": "force-cache 将第一个请求纳入缓存。no-store 将第二个请求排除在外，使其在请求时取新数据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Next.js Proxy（原 middleware）在什么之前运行？",
    "options": [
      "仅在浏览器中 React 水合之后运行",
      "在请求完成之前、路由渲染之前运行",
      "仅在 next build 时运行，永不按请求运行",
      "仅在 Route Handler 内部运行"
    ],
    "correctIndex": 1,
    "explanation": "Next.js Proxy 在服务器上于请求完成之前、路由渲染之前运行。它可以重定向、重写，或修改请求与响应头。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "哪个文件约定定义了项目根目录中的 Next.js Proxy 代码？",
    "options": [
      "proxy.ts 或 proxy.js",
      "app/proxy.ts",
      "pages/api/proxy.ts",
      "instrumentation.ts"
    ],
    "correctIndex": 0,
    "explanation": "当前 Next.js 在项目根目录（适用时在 src 内）使用 proxy.ts 或 proxy.js。middleware 文件约定已弃用并改名为 proxy。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "将 Server Action 传给表单的 action 属性在 Next.js 中启用了什么？",
    "options": [
      "将表单转换为无服务器代码的仅客户端 fetch",
      "强制每次提交时整页重新加载",
      "提交表单时在服务器上以 FormData 调用该 action",
      "禁用渐进增强"
    ],
    "correctIndex": 2,
    "explanation": "React 扩展了表单元素，使 Next.js Server Action 可用作 action。提交时该 action 在服务器上运行并接收 FormData。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "在 Next.js 中，Server Action 用作表单 action 时会自动接收什么参数？",
    "options": [
      "URL 对象",
      "Response 对象",
      "包含路由路径的字符串",
      "FormData 对象"
    ],
    "correctIndex": 3,
    "explanation": "Next.js 表单 action 会自动从提交的表单接收 FormData。该 action 可用 FormData 方法读取命名字段。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Next.js 表单中哪个 API 将 Server Function 的校验错误作为返回状态接收？",
    "options": [
      "cookies API",
      "以 action 为 formAction 的 useActionState",
      "headers API",
      "带模糊占位的 next/image"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 表单指南使用 useActionState 显示 Server Function 返回的校验错误。该 action 接收先前状态和表单数据。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "在 Next.js 中，cookies().set 可以在哪里调用？",
    "options": [
      "仅在渲染期间的 Server Component 中",
      "仅在水合后的 Client Component 中",
      "在 Server Function 或 Route Handler 中",
      "仅在 metadata 导出中"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 支持在 Server Function 和 Route Handler 中写入外发 cookie。Server Component 可以读取传入 cookie，但渲染期间不能设置。",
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
    "question": "在 Next.js 中，await cookies().get(\"theme\") 返回什么？",
    "options": [
      "包含该 cookie 的 name 和 value 属性的对象",
      "原始 Set-Cookie 头字符串",
      "Response 对象",
      "完整 cookie 存储的 promise"
    ],
    "correctIndex": 0,
    "explanation": "await 调用返回 cookie 存储，get 返回包含 cookie 名称和值的对象，不存在时返回 undefined。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Next.js headers() 在 Server Component 中返回哪种对象？",
    "options": [
      "可设置响应头的可变 Map",
      "外发的 Response 对象",
      "cookie 存储",
      "只读的 Web Headers 对象"
    ],
    "correctIndex": 3,
    "explanation": "在 Next.js 中，headers() 返回用于传入请求头的只读 Web Headers 对象。它不能设置或删除外发响应头。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "不使用 Cache Components 时，在 Next.js 页面中调用 headers() 有什么效果？",
    "options": [
      "强制静态导出",
      "使该路由进入动态渲染",
      "禁用所有路由的流式传输",
      "永久缓存这些请求头"
    ],
    "correctIndex": 1,
    "explanation": "headers 是请求时 API。不使用 Cache Components 时，在页面中使用它会使该路由进入动态渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "哪个导出为 Next.js 页面或布局定义静态元数据？",
    "options": [
      "export default metadata = {...}",
      "export function getMetadata()",
      "export const metadata = {...}",
      "export const head = {}"
    ],
    "correctIndex": 2,
    "explanation": "静态元数据通过从 Next.js 布局或页面导出名为 metadata 的 Metadata 对象来定义。动态元数据改用 generateMetadata。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "在 Next.js 元数据中，metadataBase 提供什么？",
    "options": [
      "用于 Open Graph 图片和规范 URL 等相对字段的基础 URL",
      "cookie 使用的域名",
      "公共资源的目录",
      "next/script 的加载器"
    ],
    "correctIndex": 0,
    "explanation": "metadataBase 为当前段及以下基于 URL 的元数据字段提供基础 URL。它使 Open Graph 图片和规范 URL 可以使用相对路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "与 HTML img 元素相比，next/image 在 Next.js 中增加了什么？",
    "options": [
      "所有图片的 CSS 重置",
      "图片之间的客户端导航",
      "图片上传的 Server Action",
      "尺寸调整、现代格式、懒加载和布局稳定性"
    ],
    "correctIndex": 3,
    "explanation": "Next.js Image 组件优化尺寸、提供现代格式、懒加载图片，并有助于防止布局偏移。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "使用默认加载器时，在 next/image 中以远程 URL 作为 src 需要什么？",
    "options": [
      "将图片加入 app/not-found.tsx",
      "在 next.config.js 中配置 images.remotePatterns",
      "设置 strategy=\"lazyOnload\"",
      "使用 metadataBase"
    ],
    "correctIndex": 1,
    "explanation": "默认 Next.js 图片加载器仅优化允许列表中的远程主机。远程 URL 必须匹配 next.config.js 中的 images.remotePatterns。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "在 Next.js 中 next/font 如何处理 Google 字体？",
    "options": [
      "它们始终在运行时从 Google CDN 加载",
      "它们仅适用于 Client Component",
      "它们在构建时自托管，从而消除浏览器对 Google 的请求",
      "它们禁用字体预加载"
    ],
    "correctIndex": 2,
    "explanation": "next/font 在构建时将 Google 字体作为静态资源包含。浏览器从部署源站获取，而不是在运行时向 Google 请求。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "哪个 next/font 选项在 Next.js 中为样式暴露生成的 CSS 变量？",
    "options": [
      "variable",
      "strategy",
      "remotePatterns",
      "priority"
    ],
    "correctIndex": 0,
    "explanation": "variable 选项从 next/font 返回生成的 CSS 变量名。它可应用到布局或元素的 className。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Next.js 中 next/script 的默认策略是什么？",
    "options": [
      "beforeInteractive",
      "lazyOnload",
      "worker",
      "afterInteractive"
    ],
    "correctIndex": 3,
    "explanation": "Next.js 默认以 afterInteractive 加载 Script 组件。这会在部分水合发生之后较早地加载脚本。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "在 App Router 中，beforeInteractive 的 next/script 必须放在哪里？",
    "options": [
      "任意 Client Component",
      "根布局中",
      "Route Handler 中",
      "not-found 文件中"
    ],
    "correctIndex": 1,
    "explanation": "在 App Router 中，beforeInteractive 脚本必须放在根布局中。Next.js 将它们注入整个应用的初始 HTML。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "在 Next.js App Router 中，真正全局的 CSS 通常应在哪里导入？",
    "options": [
      "middleware/proxy 文件",
      "next.config.js",
      "根布局",
      "Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 建议在根布局中导入真正全局的样式表，使其应用于整个应用。全局样式可以在其他地方导入，但样式表在导航时不会被移除。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "将 .module.css 文件导入 App Router 组件提供什么？",
    "options": [
      "通过 CSS Modules 实现局部作用域类名",
      "应用于所有路由的全局样式",
      "自动 Tailwind 工具类",
      "注入 head 的 CSS 重置"
    ],
    "correctIndex": 0,
    "explanation": "以 .module.css 结尾的文件在 Next.js 中被视为 CSS Modules。它们生成局部作用域类名以避免冲突。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Next.js 中 app/dashboard/error.tsx 组件必须是什么？",
    "options": [
      "Route Handler",
      "Server Action 模块",
      "元数据文件",
      "Client Component"
    ],
    "correctIndex": 3,
    "explanation": "Next.js error.tsx 文件是错误边界，必须是 Client Component。它们会接收错误和重试函数。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Next.js error.tsx 中的重试函数做什么？",
    "options": [
      "重定向到主页",
      "尝试重新渲染失败的路由段",
      "清除所有 cookie",
      "重新构建生产代码包"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 错误边界中的重试函数通过重新渲染失败段来尝试恢复。它不执行导航，也不重新构建应用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Next.js 中 app/feed/loading.tsx 创建了什么？",
    "options": [
      "404 页面",
      "全局错误边界",
      "带即时加载回退界面的 Suspense 边界",
      "静态资源缓存"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 使用 loading.tsx 将页面和子段包裹在 Suspense 边界中。路由内容流式进入时立即显示其界面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "使用 loading.tsx 加载新路由段时，哪个界面仍可交互？",
    "options": [
      "共享布局",
      "Route Handler",
      "元数据文件",
      "Proxy 函数"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 在为新段显示加载界面时保持共享布局可交互，并使导航可中断。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "在 Next.js 路由段中调用 notFound() 会做什么？",
    "options": [
      "仅更改页面标题",
      "重定向到登录页",
      "抛出未处理异常",
      "渲染最近的未找到界面，并在流式传输开始前发送 404"
    ],
    "correctIndex": 3,
    "explanation": "notFound 在 Next.js 中触发最近的未找到界面。流式传输开始前，Next.js 返回 404 状态码。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "在 Next.js App Router 中，哪个文件处理整个应用未匹配的 URL？",
    "options": [
      "app/error.tsx",
      "app/not-found.tsx",
      "app/loading.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 1,
    "explanation": "根目录 app/not-found.tsx 在 App Router 中处理整个应用未匹配的 URL。当调用 notFound 且没有更近的文件时它也会渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Next.js 中推荐用哪个测试工具在浏览器中对用户流程做端到端测试？",
    "options": [
      "ESLint",
      "TypeScript 编译器",
      "Playwright",
      "next/image"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 测试指南列出了 Playwright 用于类浏览器环境中的端到端测试。Cypress 也列为端到端与组件测试工具。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "next build 后哪个命令启动类生产的 Next.js 服务器以做性能测试？",
    "options": [
      "next start",
      "next dev",
      "next lint",
      "next export"
    ],
    "correctIndex": 0,
    "explanation": "next build 后，next start 在本地提供生产构建。生产检查清单建议在测量性能之前使用它。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "自托管时哪个部署目标支持所有 Next.js 功能？",
    "options": [
      "仅静态导出",
      "仅浏览器托管",
      "仅提供 HTML 文件的 CDN",
      "Node.js 服务器"
    ],
    "correctIndex": 3,
    "explanation": "Node.js 服务器支持所有 Next.js 功能。Docker 部署和已验证的适配器也可能按平台支持完整功能集。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Next.js 静态导出有什么限制？",
    "options": [
      "不能提供 CSS",
      "不支持需要服务器的功能",
      "不能包含图片",
      "禁用 HTML 输出"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 静态导出生成静态文件，可托管在任意静态 Web 服务器上。它不支持需要服务器的功能。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "哪个 Next.js 生产优化默认启用？",
    "options": [
      "禁用所有缓存",
      "强制整页重新加载",
      "按路由段自动代码拆分",
      "移除元数据"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 按路由段自动拆分代码并预取链接。Server Component 和预渲染也是自动优化。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Next.js 中哪个钩子从 Client Component 发送 Core Web Vitals 数据？",
    "options": [
      "useReportWebVitals",
      "useRouter",
      "useSearchParams",
      "useFormStatus"
    ],
    "correctIndex": 0,
    "explanation": "useReportWebVitals 是用于向分析系统报告 Core Web Vitals 指标的 Next.js 钩子。必须在 Client Component 中使用。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "在 Next.js 缓存中，revalidateTag 做什么？",
    "options": [
      "设置响应 cookie",
      "压缩 JavaScript 代码包",
      "创建静态导出",
      "使与标签关联的缓存数据失效"
    ],
    "correctIndex": 3,
    "explanation": "revalidateTag 使与缓存标签关联的缓存数据条目失效。下一次请求即可取新数据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "哪个文件约定在 Next.js App Router 中定义 API 端点？",
    "options": [
      "api.ts",
      "route.ts",
      "server.js",
      "middleware.ts"
    ],
    "correctIndex": 1,
    "explanation": "App Router 中的 Route Handler 定义在 route.js 或 route.ts 文件中，使用 Web Request 和 Response API。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "use server 指令在 Next.js 模块中标记什么？",
    "options": [
      "仅客户端钩子",
      "全局 CSS 文件",
      "可从客户端代码调用的 Server Function",
      "元数据图片文件"
    ],
    "correctIndex": 2,
    "explanation": "use server 指令标记要在服务器上执行的函数。Next.js 可将这些 Server Function 暴露给 Client Component。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Next.js 中哪个 next.config.js 字段配置允许的远程图片主机名？",
    "options": [
      "images.remotePatterns",
      "image.domains",
      "fonts.remotePatterns",
      "scripts.allowedHosts"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns 将远程 URL 模式加入 Next.js 图片优化器的允许列表。模式应尽量具体。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Next.js 项目中 app 目录主要定义什么？",
    "options": [
      "仅静态资源",
      "仅测试",
      "环境变量",
      "使用文件约定的路由"
    ],
    "correctIndex": 3,
    "explanation": "Next.js app 目录通过 page、layout、loading、error、route 等特殊文件定义路由和界面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "在 App Router 中，Next.js 中哪个特殊文件用共享界面包裹嵌套路由？",
    "options": [
      "loading.tsx",
      "layout.tsx",
      "route.ts",
      "global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "layout.tsx 文件为路由段及其子级定义共享界面。布局在导航期间保留状态并保持可交互。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "名为 (marketing) 的文件夹在 Next.js App Router 中做什么？",
    "options": [
      "动态路由",
      "catch-all 路由",
      "不出现在 URL 中的路由组",
      "并行路由插槽"
    ],
    "correctIndex": 2,
    "explanation": "括号在 Next.js 中创建路由组。该文件夹组织文件，但不把其名称加入 URL 路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "app/products/[id]/page.tsx 在 Next.js 中表示什么？",
    "options": [
      "id 在 params 中可用的动态路由",
      "静态文件",
      "catch-all 路由",
      "路由组"
    ],
    "correctIndex": 0,
    "explanation": "方括号在 Next.js App Router 中定义动态段。id 值通过 params prop 提供。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "哪个 Next.js 约定匹配 /docs/a/b 这类多个路径段？",
    "options": [
      "[slug]",
      "(slug)",
      "@slug",
      "[...slug]"
    ],
    "correctIndex": 3,
    "explanation": "catch-all 段在 Next.js 中使用 [...slug]。它匹配其路由下方的一个或多个路径段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "@analytics 文件夹在 Next.js App Router 中表示什么？",
    "options": [
      "路由组",
      "并行路由插槽",
      "Server Action",
      "元数据图片"
    ],
    "correctIndex": 1,
    "explanation": "@ 前缀文件夹在 Next.js 中定义并行路由插槽。该插槽作为 prop 传给父布局。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "哪个 Next.js 文件约定启用类模态导航的拦截路由？",
    "options": [
      "@slot",
      "error.tsx",
      "(..) 文件夹命名",
      "loader.js"
    ],
    "correctIndex": 2,
    "explanation": "拦截路由使用 (..) 等段命名，在保留当前上下文的同时加载另一层级的路由，常用于模态框。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Next.js 应用的重定向和重写通常放在哪里？",
    "options": [
      "next.config.js",
      "app/error.tsx",
      "app/loading.tsx",
      "app/global.css"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 重定向和重写可以声明在 next.config.js 中。Proxy 也可以在请求时处理路由逻辑。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Next.js 中 App Router Route Handler 与 Pages Router API Route 的关键区别是什么？",
    "options": [
      "Route Handler 在 pages/api 中，API Route 在 app/api 中",
      "两者仅使用 Node 风格的请求与响应辅助函数",
      "API Route 用 app 目录中的 route.ts 文件定义",
      "Route Handler 位于 app 下并使用 Web Request 与 Response API"
    ],
    "correctIndex": 3,
    "explanation": "App Router Route Handler 使用 route.ts 文件和 Web Request 与 Response API。Pages Router API Route 位于 pages/api 并使用 Next.js API 路由辅助函数。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "当前 Next.js 中 Proxy 默认使用哪个运行时？",
    "options": [
      "仅 Edge 运行时",
      "Node.js",
      "浏览器主线程",
      "仅 Deno deploy"
    ],
    "correctIndex": 1,
    "explanation": "当前 Next.js Proxy 默认使用 Node.js 运行时。Proxy 文件不支持 runtime 配置选项。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "edge-runtime"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "借助 loading.tsx 和 Suspense，Next.js 流式传输允许做什么？",
    "options": [
      "阻塞整个响应直到每个组件完成",
      "禁用客户端导航",
      "随数据解析分块发送界面",
      "仅生成 JSON"
    ],
    "correctIndex": 2,
    "explanation": "流式传输使 Next.js 能在数据就绪时分块发送界面。loading.tsx 和 Suspense 为延迟内容提供回退。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "哪个环境变量前缀在 Next.js 中将值暴露给浏览器代码？",
    "options": [
      "NEXT_PUBLIC_",
      "CLIENT_",
      "BROWSER_",
      "PUBLIC_"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 将带 NEXT_PUBLIC_ 前缀的变量内联到客户端代码包中。机密不得使用该前缀。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Next.js TypeScript 插件为 App Router 文件提供什么？",
    "options": [
      "服务器托管",
      "图片优化",
      "脚本加载",
      "Next.js 文件约定和 props 的类型检查与自动补全"
    ],
    "correctIndex": 3,
    "explanation": "内置 TypeScript 插件改进了编辑器对 Next.js 文件约定和路由 props 的支持，有助于尽早发现配置和类型错误。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "哪个命令启动带快速刷新功能的 Next.js 开发服务器？",
    "options": [
      "next start",
      "next dev",
      "next build",
      "next export"
    ],
    "correctIndex": 1,
    "explanation": "next dev 启动 Next.js 开发服务器。它提供快速刷新和仅开发环境诊断功能。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Next.js 中哪个目录包含从根 URL 提供服务的公共静态资源？",
    "options": [
      "app",
      "pages",
      "public",
      "lib"
    ],
    "correctIndex": 2,
    "explanation": "Next.js public 目录中的文件从基础 URL 提供服务。它们可用以斜杠开头的路径引用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "访问 /dashboard 请求时会发生什么？\\n// proxy.ts\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  return NextResponse.redirect(new URL(\"/login\", request.url));\\n}\\nexport const config = { matcher: \"/dashboard/:path*\" };",
    "options": [
      "Proxy 对 /dashboard 路径不运行",
      "响应被重写到 /login，URL 不变",
      "请求被重定向到 /login",
      "构建失败，因为 matcher 不能使用字符串"
    ],
    "correctIndex": 2,
    "explanation": "matcher 针对 /dashboard 及其嵌套路径。proxy 函数返回由请求 URL 构建的 NextResponse 重定向。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "这个 Next.js Proxy matcher 针对哪些请求？\\nexport const config = {\\n  matcher: \"/((?!api|_next/static|_next/image).*)\",\\n};",
    "options": [
      "api 与 Next.js 静态或图片优化路径之外的所有路径",
      "仅 API 路由",
      "仅图片优化路径",
      "没有路径，因为正则 matcher 无效"
    ],
    "correctIndex": 0,
    "explanation": "负向预查排除了 api、_next/static 和 _next/image 路径。所有其他匹配的请求路径都会调用 Proxy。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "提交这个 Next.js 表单时，create 接收什么？\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData.get(\"title\"));\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "NextRequest 对象",
      "URL 字符串",
      "Response 对象",
      "FormData 对象"
    ],
    "correctIndex": 3,
    "explanation": "用作表单 action 的 Server Action 会自动接收 FormData。该 action 从该对象读取 title 字段。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "这个 Next.js 表单为何将等待界面放在单独组件中？\\n\"use client\";\\nimport { useFormStatus } from \"react-dom\";\\nexport function Submit() {\\n  const { pending } = useFormStatus();\\n  return <button disabled={pending}>Save</button>;\\n}",
    "options": [
      "Server Action 不能与表单一起使用",
      "useFormStatus 读取最近父表单的状态",
      "该按钮必须是 Server Component",
      "等待状态存储在 cookie 中"
    ],
    "correctIndex": 1,
    "explanation": "在 Next.js 表单指南中，useFormStatus 放在嵌套于表单内的子组件中。它读取该父表单的等待状态。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "createUser 应具有什么签名以配合这个 Next.js 表单？\\n\"use client\";\\nimport { useActionState } from \"react\";\\nimport { createUser } from \"./actions\";\\nexport function Signup() {\\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\\n  return <form action={formAction}><p>{state.message}</p></form>;\\n}",
    "options": [
      "createUser(previousState, formData)",
      "createUser(request, response)",
      "createUser() 无参数",
      "createUser(headers, cookies)"
    ],
    "correctIndex": 0,
    "explanation": "将 Server Function 传给 useActionState 时，它先接收先前状态，其次接收 FormData。这样即可返回校验消息。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "访问这个 Next.js 页面时会做什么？\\nimport { cookies } from \"next/headers\";\\nexport default async function Page() {\\n  const theme = (await cookies()).get(\"theme\")?.value;\\n  return <p>{theme}</p>;\\n}",
    "options": [
      "渲染期间写入主题 cookie",
      "从浏览器 localStorage 读取 cookie",
      "在请求时读取传入请求的 cookie",
      "在构建时以 cookie 值创建静态页面"
    ],
    "correctIndex": 2,
    "explanation": "await cookies 在请求时从传入的 HTTP 请求读取 cookie。该值随后可供 Server Component 使用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "这段 Next.js 代码的 Set-Cookie 头出现在哪里？\\n\"use server\";\\nimport { cookies } from \"next/headers\";\\nexport async function login() {\\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\\n}",
    "options": [
      "在为路由生成的元数据中",
      "在 next/image 优化请求中",
      "在 JavaScript 代码包中",
      "在 Server Action 响应中"
    ],
    "correctIndex": 3,
    "explanation": "cookies().set 在 Server Action 中运行，因此 Next.js 在该 action 响应中发出 Set-Cookie 头。Server Component 渲染期间不能设置 cookie。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "此处 h.get(\"x-region\") 返回什么？\\nimport { headers } from \"next/headers\";\\nexport default async function Page() {\\n  const h = await headers();\\n  return <p>{h.get(\"x-region\")}</p>;\\n}",
    "options": [
      "可变响应头设置器",
      "传入的请求头值或 null",
      "Route Handler 响应",
      "cookie 存储"
    ],
    "correctIndex": 1,
    "explanation": "headers 返回传入请求的只读 Web Headers 对象。get 返回字符串形式的头值，不存在时返回 null。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Server Component 如何读取此处设置的值？\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  const h = new Headers(request.headers);\\n  h.set(\"x-user\", \"42\");\\n  return NextResponse.next({ request: { headers: h } });\\n}",
    "options": [
      "在 Server Component 中用 (await headers()).get(\"x-user\")",
      "在页面中用 cookies().set(\"x-user\", \"42\")",
      "用 metadataBase",
      "用 next/font"
    ],
    "correctIndex": 0,
    "explanation": "带请求头的 NextResponse.next 会让修改后的请求头在上游可用。Server Component 随后可用 headers() 读取它。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "标题为 \"Blog\" 的子页面会渲染什么标题？\\nexport const metadata = {\\n  title: { default: \"Acme\", template: \"%s | Acme\" },\\n};\\nexport default function Layout({ children }) { return children; }",
    "options": [
      "Acme",
      "Blog",
      "Blog | Acme",
      "Acme | Blog"
    ],
    "correctIndex": 2,
    "explanation": "title.template 适用于子路由段，%s 会被子标题替换。结果是 Blog | Acme。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "/posts/hello 生成什么标题？\\nexport async function generateMetadata({ params }) {\\n  const { slug } = await params;\\n  return { title: slug.toUpperCase() };\\n}\\nexport default function Page() { return null; }",
    "options": [
      "posts/hello",
      "Hello",
      "Untitled",
      "HELLO"
    ],
    "correctIndex": 3,
    "explanation": "/posts/hello 的动态段 slug 为 hello。generateMetadata 等待 params 并返回大写后的值作为标题。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "og:image 发出哪个 URL？\\nexport const metadata = {\\n  metadataBase: new URL(\"https://acme.com\"),\\n  openGraph: { images: \"/og.png\" },\\n};",
    "options": [
      "/og.png",
      "https://acme.com/og.png",
      "https://og.png",
      "https://acme.com"
    ],
    "correctIndex": 1,
    "explanation": "metadataBase 与相对的 Open Graph 图片路径组合。Next.js 为 og:image 发出 https://acme.com/og.png。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "如果未配置 cdn.example.com，会出现什么错误？\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\\n}",
    "options": [
      "Next.js 拒绝该主机名，因为 images.remotePatterns 不允许它",
      "图片自动以无优化的方式提供",
      "Next.js 将其视为本地图片",
      "因 alt 必须为空而构建失败"
    ],
    "correctIndex": 0,
    "explanation": "默认 Next.js 图片加载器要求远程主机匹配 images.remotePatterns。未列出的主机名会被拒绝。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "这个 Next.js 图片布局中父元素为何必须定位？\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\\n  </div>;\\n}",
    "options": [
      "fill 禁用图片优化",
      "fill 将图片转换为 CSS 背景",
      "fill 将图片绝对定位在有尺寸的父元素内部",
      "fill 仅适用于远程图片"
    ],
    "correctIndex": 2,
    "explanation": "fill prop 使 Next.js 图片在其父元素内绝对定位。父元素需要尺寸和定位上下文以正确布局。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "这个 Next.js 布局中浏览器从哪里加载字体文件？\\nimport { Inter } from \"next/font/google\";\\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\\nexport default function Layout({ children }) {\\n  return <html className={inter.variable}><body>{children}</body></html>;\\n}",
    "options": [
      "始终在运行时从 fonts.googleapis.com 加载",
      "从未优化的内联脚本加载",
      "仅作为纯 CSS 从 public 文件夹加载",
      "因为 next/font 自托管，所以从部署源站加载"
    ],
    "correctIndex": 3,
    "explanation": "next/font/google 在构建时下载并自托管字体文件。浏览器从已部署应用的同一源站请求它们。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "此处 brand.className 提供什么？\\nimport localFont from \"next/font/local\";\\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\\nexport default function Layout({ children }) {\\n  return <main className={brand.className}>{children}</main>;\\n}",
    "options": [
      "到 Route Handler 的路径",
      "应用已优化字体的生成类",
      "CSS 模块对象",
      "元数据标题"
    ],
    "correctIndex": 1,
    "explanation": "next/font/local 返回生成的 className，应用已优化的字体面和度量。将其应用于元素可将字体限定在该子树。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "这个 Next.js Script 何时加载？\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\\n}",
    "options": [
      "页面资源加载后在浏览器空闲时",
      "在任何 Next.js 代码之前",
      "仅在点击事件之后",
      "仅在服务器渲染期间"
    ],
    "correctIndex": 0,
    "explanation": "lazyOnload 在资源加载后于浏览器空闲时注入脚本。它用于低优先级的后台脚本。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "onLoad 在这个 Next.js 页面中为何有效？\\n\"use client\";\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\\n}",
    "options": [
      "onLoad 默认在 Server Component 中有效",
      "onLoad 与 beforeInteractive 脚本一起有效",
      "该组件是 Client Component 且策略不是 beforeInteractive",
      "onLoad 仅用于 next/image"
    ],
    "correctIndex": 2,
    "explanation": "onLoad 需要 Client Component 且不能与 beforeInteractive 一起使用。本页面标记了 use client 并使用默认 afterInteractive 策略。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "这个 Next.js 组件中 styles.card 是什么？\\nimport styles from \"./card.module.css\";\\nexport default function Card() {\\n  return <section className={styles.card}>Card</section>;\\n}",
    "options": [
      "全局样式表名称",
      "CSS-in-JS 运行时",
      "Tailwind 预设",
      "生成的局部作用域类名"
    ],
    "correctIndex": 3,
    "explanation": "Next.js 将 .module.css 文件处理为 CSS Modules。styles.card 是限定于该模块的生成类名。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "这个 App Router 布局有什么效果？\\nimport \"./globals.css\";\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "样式仅限定于布局组件",
      "全局样式应用于根布局下的每条路由",
      "该样式表按 CSS Module 处理",
      "Next.js 在生产构建时跳过 CSS"
    ],
    "correctIndex": 1,
    "explanation": "在根布局中导入全局样式表会将其应用于该布局下的每条路由。这是真正全局 CSS 的推荐位置。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "这个 Next.js 文件放在 app/dashboard/error.tsx 时做什么？\\n\"use client\";\\nexport default function Error({ error, retry }) {\\n  return <button onClick={() => retry()}>Retry</button>;\\n}",
    "options": [
      "捕获仪表板段子级中未捕获的错误并提供重试",
      "处理应用的全部 404 响应",
      "仅替换根布局",
      "作为 proxy 在每次请求前运行"
    ],
    "correctIndex": 0,
    "explanation": "error.tsx 文件是其路由段的 Client Component 错误边界。子组件中未捕获的错误会渲染其回退界面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "这个 global-error.tsx 为何包含 html 和 body 标签？\\n\"use client\";\\nexport default function GlobalError({ retry }) {\\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\\n}",
    "options": [
      "全局错误按 Route Handler 渲染",
      "Next.js 仅对 CSS Modules 要求 html 标签",
      "根错误发生时它替换根布局",
      "元数据生成需要它"
    ],
    "correctIndex": 2,
    "explanation": "global-error.tsx 在根级别错误期间替换根布局或模板。它必须定义自己的 html 和 body 标签。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "app/feed/loading.tsx 含此内容时提供什么？\\nexport default function Loading() {\\n  return <p>Loading feed...</p>;\\n}",
    "options": [
      "feed 的自定义 404 页面",
      "全局错误边界",
      "Route Handler 响应",
      "包裹在 Suspense 边界中的即时回退界面"
    ],
    "correctIndex": 3,
    "explanation": "Next.js 自动将 feed 页面及其后代包裹在 Suspense 边界中。返回的段落即即时回退界面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "存在 app/feed/loading.tsx 时首次导航到 /feed 会发生什么？\\nexport default async function Page() {\\n  const data = await fetchData();\\n  return <p>{data}</p>;\\n}",
    "options": [
      "Next.js 等所有数据就绪后才发送任何 HTML",
      "响应以 200 开始并先流式发送回退内容",
      "该路由始终静态导出",
      "请求被重定向到 /loading"
    ],
    "correctIndex": 1,
    "explanation": "loading.tsx 回退启动流式响应，因此响应以 200 状态开始。页面内容就绪时被流式送入并替换。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "/posts/old 渲染什么？\\nimport { notFound } from \"next/navigation\";\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  if (slug === \"old\") notFound();\\n  return <p>{slug}</p>;\\n}",
    "options": [
      "最近的未找到界面，流式传输开始前以 404 返回",
      "默认 error.tsx 组件",
      "重定向到 /posts",
      "状态为 200 的空页面"
    ],
    "correctIndex": 0,
    "explanation": "notFound 停止渲染该路由并渲染最近的未找到界面。流式传输开始前，Next.js 返回 404 状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "启用 globalNotFound 后哪个文件处理不匹配任何路由的 URL？\\n// next.config.js\\nmodule.exports = { experimental: { globalNotFound: true } };\\n// app/global-not-found.tsx\\nexport default function GlobalNotFound() {\\n  return <html><body><h1>404</h1></body></html>;\\n}",
    "options": [
      "app/error.tsx",
      "app/loading.tsx",
      "app/global-not-found.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 2,
    "explanation": "启用 experimental globalNotFound 选项后，app/global-not-found.tsx 处理未匹配路由。它返回完整文档。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "next-config"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "这段 Next.js 测试配置做什么？\\nimport { defineConfig } from \"@playwright/test\";\\nexport default defineConfig({\\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\\n  use: { baseURL: \"http://localhost:3000\" },\\n});",
    "options": [
      "仅运行 next build",
      "禁用所有客户端导航",
      "配置图片 remotePatterns",
      "为 Playwright 端到端测试启动生产服务器"
    ],
    "correctIndex": 3,
    "explanation": "webServer 命令在 Playwright 运行前启动已构建的 Next.js 应用。baseURL 随后指向该本地生产服务器。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "这段 Next.js 测试工具断言了什么？\\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);",
    "options": [
      "/test 被静态导出",
      "给定配置下 Proxy 对 /test 不运行",
      "元数据被流式传输",
      "cookie 已加密"
    ],
    "correctIndex": 1,
    "explanation": "unstable_doesMiddlewareMatch 检查给定配置下 Proxy 是否会为某 URL 运行。该断言期望 /test 不匹配。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "middleware"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "此处哪些命令生成并提供生产 Next.js 构建？\\n{\\n  \"scripts\": {\\n    \"build\": \"next build\",\\n    \"start\": \"next start\"\\n  }\\n}",
    "options": [
      "npm run build 然后 npm run start",
      "仅 npm run dev",
      "npm run lint 然后 npm run test",
      "仅 next export"
    ],
    "correctIndex": 0,
    "explanation": "build 脚本运行 next build，start 脚本用 next start 提供结果。这是标准 Node.js 部署流程。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "output export 对部署意味着什么？\\n// next.config.js\\nmodule.exports = { output: \"export\" };\\n// next build emits out/",
    "options": [
      "每条路由都需要 Node.js 服务器",
      "启用所有仅服务器端的 Next.js 功能",
      "生成静态文件，但放弃需要服务器的功能",
      "仅构建 API 路由"
    ],
    "correctIndex": 2,
    "explanation": "output export 生成静态 out 目录，供任意静态 Web 服务器使用。需要 Next.js 服务器的功能不受支持。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "这个 Next.js 组件用于什么？\\n\"use client\";\\nimport { useReportWebVitals } from \"next/web-vitals\";\\nexport function Vitals() {\\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\\n  return null;\\n}",
    "options": [
      "预取路由",
      "设置 cookie",
      "生成元数据",
      "向分析系统报告 Core Web Vitals 指标"
    ],
    "correctIndex": 3,
    "explanation": "useReportWebVitals 从客户端报告 Core Web Vitals。生产检查清单推荐用它收集实地性能数据。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "这个 next/image 上 priority 做什么？\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\\n}",
    "options": [
      "禁用此图片的优化",
      "将图片预加载为高优先级资源",
      "使图片仅懒加载",
      "将图片变为背景图"
    ],
    "correctIndex": 1,
    "explanation": "priority 告诉 Next.js 预加载图片而不是懒加载它。它适用于重要的首屏图片。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "这个 Next.js 页面最多多久可以重新生成一次？\\nexport const revalidate = 60;\\nexport default async function Page() {\\n  return <p>Items</p>;\\n}",
    "options": [
      "最快每 60 秒一次",
      "仅在构建时且之后永不",
      "每次请求且无缓存",
      "仅当 cookie 变化时"
    ],
    "correctIndex": 0,
    "explanation": "60 秒的 revalidate 间隔允许页面最快每 60 秒重新生成一次。窗口后的第一次请求触发重新生成。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "这个 Next.js 处理函数必须放在哪里才能提供 /api/health？\\nimport { NextResponse } from \"next/server\";\\nexport async function GET() {\\n  return NextResponse.json({ ok: true });\\n}",
    "options": [
      "app/api/health/page.tsx",
      "pages/health.js",
      "app/api/health/route.ts",
      "app/health/route.js"
    ],
    "correctIndex": 2,
    "explanation": "app/api/health/route.ts 的 route.ts 文件映射到 /api/health。GET 导出用 Web Response API 处理 GET 请求。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "客户端表单如何调用这个 Next.js action？\\n\"use server\";\\nexport async function updateName(formData) {\\n  await db.update(formData.get(\"name\"));\\n}",
    "options": [
      "挂载时在 useEffect 中调用它",
      "将其加入元数据",
      "放在 globals.css 中",
      "将导入的函数传给表单的 action"
    ],
    "correctIndex": 3,
    "explanation": "客户端表单通过将导入的函数传给 action prop 来调用 Next.js Server Action。提交的 FormData 被传给该 action。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "这个 Next.js 页面中哪个值将暴露给浏览器代码？\\nexport default function Page() {\\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\\n}",
    "options": [
      "仅无前缀的环境变量",
      "NEXT_PUBLIC_ 变量",
      "仅服务器端机密变量",
      "不暴露任何环境变量"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 将 NEXT_PUBLIC_ 变量内联到浏览器代码包中。服务器端机密不得使用该前缀。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "这段 next.config.js 启用了什么？\\nmodule.exports = {\\n  images: {\\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\\n  },\\n};",
    "options": [
      "用 next/image 优化 cdn.example.com 的远程图片",
      "从该主机加载 Google 字体",
      "允许该主机的脚本",
      "将所有请求重定向到该主机"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns 将该远程主机加入 Next.js 图片优化器的允许列表。匹配的 src 值随后可与 next/image 一起使用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "这个 Next.js 根布局为何必须包含 html 和 body 标签？\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "因为它是 Client Component",
      "因为它定义 Route Handler",
      "因为根布局定义了应用的文档外壳",
      "因为它启用 CSS Modules"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 根布局定义应用的文档外壳。它必须包含 html 和 body 标签。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "app/blog/[slug]/page.tsx 对 /blog/hello 渲染什么？\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "错误，因为 params 仅在 Pages Router 中是字符串",
      "字面文本 [slug]",
      "404 页面",
      "包含 hello 的 h1"
    ],
    "correctIndex": 3,
    "explanation": "动态段值 hello 可通过 params.slug 获得。页面渲染包含该值的 h1。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "app/(marketing)/about/page.tsx 创建哪个 URL？\\n// File path: app/(marketing)/about/page.tsx\\nexport default function Page() { return <p>About</p>; }",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "括号文件夹是路由组，不计入 URL。生成的路由为 /about。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "这个 Next.js 布局中哪个 prop 接收 @analytics？\\n// app/dashboard/@analytics/page.tsx\\nexport default function Analytics() { return <p>Analytics</p>; }\\n// app/dashboard/layout.tsx\\nexport default function Layout({ children, analytics }) { return children; }",
    "options": [
      "仪表板布局中的 analytics prop",
      "名为 analytics 的 cookie",
      "元数据字段",
      "名为 analytics 的路由组"
    ],
    "correctIndex": 0,
    "explanation": "并行路由插槽以不带 @ 的文件夹名作为 prop 传给父布局。@analytics 插槽变为 analytics。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "这个 Next.js App Router 文件夹做什么？\\n// File path: app/feed/(..)photo/[id]/page.tsx\\nexport default function Page() { return <p>Modal photo</p>; }",
    "options": [
      "创建名为 photo 的路由组",
      "创建并行路由插槽",
      "拦截从 feed 到同级 photo 路由的导航",
      "禁用 photo 页面的路由"
    ],
    "correctIndex": 2,
    "explanation": "(..) 段是拦截路由约定。它拦截到同级路由的导航，使界面能在当前上下文中渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "这段 Next.js 配置对 /old 做什么？\\nmodule.exports = {\\n  async redirects() {\\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\\n  },\\n};",
    "options": [
      "以 200 在 /old 重写 /new 内容",
      "抛出 404",
      "仅设置 cookie",
      "永久重定向到 /new"
    ],
    "correctIndex": 3,
    "explanation": "permanent 为 true 使这在 Next.js 中是永久重定向。对 /old 的请求重定向到 /new。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "这个 Next.js 页面中的 revalidate 3600 意味着什么？\\nexport const revalidate = 3600;\\nexport default function Page() {\\n  return <p>Static content</p>;\\n}",
    "options": [
      "页面每次请求都渲染，无缓存",
      "静态生成的页面大约每小时可重新验证一次",
      "页面在 3600 次请求后过期",
      "页面仅在开发环境生成"
    ],
    "correctIndex": 1,
    "explanation": "revalidate 段配置以秒为单位设置基于时间的重新生成间隔。3600 秒约为一小时。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "这个 App Router 页面流式传输什么？\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\\n}",
    "options": [
      "先回退 HTML，后在就绪时提供 Followers 内容",
      "仅 JSON",
      "整页重定向",
      "Server Action 响应"
    ],
    "correctIndex": 0,
    "explanation": "Suspense 使 App Router 先流式传输回退内容，并在异步组件解析时用其内容替换。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "这个路由段配置在 Next.js 中改变了什么？\\nexport const runtime = \"edge\";\\nexport default function Page() {\\n  return <p>Edge</p>;\\n}",
    "options": [
      "将页面变为静态资源",
      "禁用所有渲染",
      "为该路由选择 Edge 运行时",
      "重定向到外部边缘 CDN"
    ],
    "correctIndex": 2,
    "explanation": "runtime 段配置为 Next.js 路由选择 Edge 运行时。在支持的地方，该路由随后在该运行时中执行。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "这个 Next.js 测试流程为何使用 build 和 start？\\nnpm run build\\nnpm run start\\n// then run Playwright against http://localhost:3000",
    "options": [
      "因为 next start 每次请求都编译",
      "因为 Playwright 不能在 localhost 上运行",
      "因为 next build 仅创建源映射",
      "因为它在类生产服务器上测试生产构建"
    ],
    "correctIndex": 3,
    "explanation": "next build 创建生产输出，next start 在本地提供它。对该服务器运行端到端测试可检查类生产行为。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "这套部署设置提供了什么能力？\\n// package.json scripts\\n\"build\": \"next build\",\\n\"start\": \"next start\"\\n// provider runs npm run start",
    "options": [
      "仅静态 HTML 托管",
      "支持所有 Next.js 功能的 Node.js 服务器",
      "仅 Pages Router 的 API Route",
      "无服务器端渲染"
    ],
    "correctIndex": 1,
    "explanation": "next build 与 next start 是在 Node.js 服务器上部署 Next.js 的标准脚本。该目标支持全部 Next.js 功能。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "这段 Next.js 配置启用了什么？\\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\\n  enabled: process.env.ANALYZE === \"true\",\\n});\\nmodule.exports = withBundleAnalyzer({});",
    "options": [
      "ANALYZE 为 true 时做代码包分析",
      "自动图片优化",
      "路由预取",
      "CSS Modules"
    ],
    "correctIndex": 0,
    "explanation": "生产检查清单推荐用 @next/bundle-analyzer 检查 JavaScript 代码包大小。此处仅当 ANALYZE 为 true 时运行。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "此处使用了哪些 Next.js 优化？\\nimport Image from \"next/image\";\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <>\\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\\n  </>;\\n}",
    "options": [
      "静态导出和仅客户端 CSS",
      "仅 Server Action 和 cookie",
      "优化的图片和延迟的第三方脚本",
      "仅元数据流式传输与 ISR"
    ],
    "correctIndex": 2,
    "explanation": "next/image 优化图片并防止布局偏移。带 afterInteractive 的 next/script 在水合开始后加载脚本。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images",
      "scripts"
    ]
  }
];
