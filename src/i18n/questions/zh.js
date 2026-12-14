// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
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
      "以下划线开头命名，例如 _team",
      "以 @ 开头命名，例如 @team",
      "以美元符号开头命名，例如 $team",
      "以问号结尾，例如 team?"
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
    "question": "这个布局包裹哪些路由？\napp/dashboard/layout.tsx\n\n```\nexport default function DashboardLayout({ children }) {\n  return <section><nav>Dashboard</nav>{children}</section>;\n}\n```",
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
    "question": "在 /settings/profile 与 /settings/billing 之间切换时计数器状态会怎样？\napp/settings/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [count, setCount] = useState(0);\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\n}\n```",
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
    "question": "URL /blog/hello 会渲染什么？\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "这个路由文件匹配哪些 URL？\napp/shop/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\n}\n```",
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
    "question": "下面的页面由哪个 URL 渲染？\napp/(marketing)/about/page.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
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
    "question": "布局应如何渲染 @team 插槽？\napp/layout.tsx\n\n```\nexport default function Layout({ children, team, analytics }) {\n  return <main>{children}{team}{analytics}</main>;\n}\n文件夹：app/@team/page.tsx, app/@analytics/page.tsx\n```",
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
    "question": "下面路由文件夹中的 (.) 前缀有什么作用？\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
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
    "question": "此配置的效果是什么？\nnext.config.js\n\n```\nmodule.exports = {\n  basePath: \"/docs\"\n};\n```",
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
    "question": "这个 next.config.js 设置启用了什么？\nnext.config.js\n\n```\nconst nextConfig = {\n  reactStrictMode: true\n};\nexport default nextConfig;\n```",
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
    "question": "此页面中哪个值可供浏览器代码使用？\napp/page.tsx\n\n```\nexport default function Page() {\n  const secret = process.env.API_KEY;\n  const shown = process.env.NEXT_PUBLIC_ID;\n  return <p>{shown}</p>;\n}\n```",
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
    "question": "Next.js 项目中此 tsconfig.json 设置提供了什么？\n{\n\n```\n  \"compilerOptions\": {\n    \"baseUrl\": \".\",\n    \"paths\": { \"@/*\": [\"./*\"] }\n  }\n}\n```",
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
    "question": "当这两个文件存在于同一片段时会发生什么？\napp/page.tsx\n\n```\nexport default function Page() { return <h1>Home</h1>; }\napp/route.ts\nexport async function GET() { return Response.json({ ok: true }); }\n```",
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
    "question": "这个 Pages Router 文件提供哪个 URL 服务？\npages/about.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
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
    "question": "这个 Pages Router 文件的作用是什么？\npages/_app.tsx\n\n```\nimport \"../styles/globals.css\";\nexport default function App({ Component, pageProps }) {\n  return <Component {...pageProps} />;\n}\n```",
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
    "question": "此 package.json 中的 dev 脚本做什么？\n\n```\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }\n```",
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
    "question": "hero.png 必须放在哪里才能在 /hero.png 访问？\n项目根目录：\napp/\npages/\n\n```\npublic/\nnext.config.js\n```",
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
    "question": "这个 App Router 文件提供哪个 URL 服务？\napp/page.tsx\n\n```\nexport default function Home() {\n  return <h1>Home</h1>;\n}\n```",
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
    "question": "这个组件在哪里执行？\napp/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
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
    "question": "从此文件中移除 use client 会发生什么？\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```",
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
    "question": "此 fetch 调用中 cache 选项的作用是什么？\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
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
    "question": "启用 Cache Components 后，此函数做什么？\napp/lib/data.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getUsers() {\n  \"use cache\"\n  cacheLife(\"hours\");\n  return db.query(\"SELECT * FROM users\");\n}\n```",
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
    "question": "这个 Route Handler 做什么？\napp/api/revalidate/route.ts\n\n```\nimport { revalidatePath } from \"next/cache\";\nexport async function POST() {\n  revalidatePath(\"/blog\");\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "此路由片段配置的作用是什么？\napp/posts/page.tsx\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <h1>Latest posts</h1>;\n}\n```",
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
    "question": "此配置的结果是什么？\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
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
    "question": "使用此页面时访问者最先看到什么？\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\n}\n```",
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
    "question": "这个 Route Handler 在哪里运行？\napp/api/hello/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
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
    "question": "GET /api/hello 返回什么？\napp/api/hello/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "这个 Pages Router API 文件处理哪个 URL？\npages/api/hello.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ name: \"Next.js\" });\n}\n```",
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
    "question": "从表单调用时 submit 函数在哪里执行？\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(formData) {\n  await save(formData);\n}\n```",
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
    "question": "此文件对匹配的请求做什么？\nproxy.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\nexport const config = { matcher: \"/about/:path*\" };\n```",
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
    "question": "提交此表单时会发生什么？\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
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
    "question": "在 App Router 组件中读取 cookie 需要什么？\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const token = (await cookies()).get(\"token\")?.value;\n  return <p>{token}</p>;\n}\n```",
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
    "question": "这段代码返回什么？\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\n}\n```",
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
    "question": "generateMetadata 对 /blog/hello 产生什么？\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug };\n}\n```",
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
    "question": "这里为什么提供 width 和 height？\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\n}\n```",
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
    "question": "此字体设置的益处是什么？\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <body className={inter.className}>{children}</body>;\n}\n```",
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
    "question": "此外部脚本何时加载？\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\n}\n```",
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
    "question": "根布局中的此导入做什么？\napp/layout.tsx\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "此文件的用途是什么？\napp/error.tsx\n\n```\n\"use client\"\nexport default function Error({ reset }) {\n  return <button onClick={reset}>Try again</button>;\n}\n```",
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
    "question": "下面的 UI 何时显示？\napp/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading data...</p>;\n}\n```",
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
    "question": "此调用做什么？\napp/posts/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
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
    "question": "点击此按钮时会发生什么？\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Button() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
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
    "question": "此处的 replace prop 改变了什么？\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/about\" replace>About</Link>;\n}\n```",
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
    "question": "使用此配置请求 /old 会怎样？\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  }\n};\n```",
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
    "question": "此页面导出做什么？\napp/page.tsx\n\n```\nexport const dynamic = \"force-dynamic\";\nexport default function Page() {\n  return <p>{Date.now()}</p>;\n}\n```",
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
    "question": "start 脚本需要什么并做什么？\n\n```\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }\n```",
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
    "question": "此配置的效果是什么？\nnext.config.js\n\n```\nmodule.exports = {\n  poweredByHeader: false\n};\n```",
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
    "question": "为什么这里 default.tsx 有用？\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\n插槽文件夹：app/@modal/(.)photo/[id]/page.tsx\n```",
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
    "question": "此文件在构建时生成哪些路径？\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"a\" }, { slug: \"b\" }];\n}\nexport default function Page() { return <p>Post</p>; }\n```",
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
    "question": "一条 rewrite 列在 next.config 中 rewrites() 返回的 beforeFiles 数组里。它何时被应用？",
    "options": [
      "在动态路由匹配之后",
      "在检查页面、公共文件和其他文件系统路由之前",
      "仅在构建时",
      "仅当目标是外部 URL 时"
    ],
    "correctIndex": 1,
    "explanation": "beforeFiles rewrite 在文件系统中的页面和公共文件被检查之前应用，因此可覆盖本来会匹配的页面。afterFiles rewrite 随后运行，fallback rewrite 则仅在动态路由之后运行。",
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
    "question": "Server Component 需要浏览器交互状态（例如跟踪鼠标位置）。需要改什么？",
    "options": [
      "直接在 Server Component 中添加 useState",
      "将交互部分移到客户端组件（标有 \"use client\"）中，并将数据以 props 传入",
      "在渲染时读取 window.innerWidth",
      "什么都不用改——Server Components 本来就在浏览器中运行"
    ],
    "correctIndex": 1,
    "explanation": "Hooks（useState、useEffect）和浏览器 API 仅在客户端组件中可用。交互部分被抽取到一个 \"use client\" 组件中，而 Server Component 继续负责获取数据，并传入普通的、可序列化的 props。",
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
    "question": "在 Edge Runtime 中运行的 Route Handler 有什么限制？",
    "options": [
      "它不能导出路由片段配置",
      "它运行在 V8 isolate 中，没有完整的 Node.js API 表面，例如 fs 模块",
      "它不能使用 fetch",
      "它不能是动态路由"
    ],
    "correctIndex": 1,
    "explanation": "Edge Runtime 是一个 V8 isolate，只包含标准 Web API 的子集；fs 等 Node.js 内置模块不可用。如果处理函数需要它们，就应继续使用默认的 Node.js 运行时——导出 runtime = \"edge\" 才会让处理函数进入 Edge。",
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
    "question": "如何按需重新生成静态生成的 ISR 页面，而不是等待其重新验证间隔？",
    "options": [
      "从服务器代码中调用 revalidatePath 或 revalidateTag（例如在 Server Action 或 Route Handler 中）",
      "重启开发服务器",
      "给页面添加 \"use client\" 指令",
      "禁用整个应用的缓存"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath(path) 会清除特定页面的缓存，revalidateTag(tag) 会清除使用该 fetch 标签的页面。随后的下一个请求便会立即重新生成内容，而无需等待时间间隔。",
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
    "question": "```\nprefetch={false} 在此处改变了什么？\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\n}\n```",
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
    "question": "点击该按钮时会发生什么？\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Go() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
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
    "question": "这个点击处理函数对历史记录有什么影响？\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function LoginButton() {\n  const router = useRouter();\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\n}\n```",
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
    "question": "访问 /team/alpha 时，pathname 包含什么？\n\n```\n\"use client\"\nimport { usePathname } from \"next/navigation\";\nexport default function Crumb() {\n  return <p>{usePathname()}</p>;\n}\n```",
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
    "question": "对于未登录用户，这个 Server Component 会产生什么响应？\napp/dashboard/page.tsx\n\n```\nimport { redirect } from \"next/navigation\";\nexport default function Page() {\n  if (!isLoggedIn()) redirect(\"/login\");\n  return <h1>Dashboard</h1>;\n}\n```",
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
    "question": "这个服务端调用会产生哪个状态码？\n\n```\nimport { permanentRedirect } from \"next/navigation\";\nexport default function Page() {\n  permanentRedirect(\"/new-home\");\n}\n```",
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
    "question": "使用此配置时，对 /old 的请求会收到什么？\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/old\", destination: \"/new\" }];\n  }\n};\n```",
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
    "question": "这个数据取数在哪里执行？\napp/posts/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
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
    "question": "这个指令建立了什么？\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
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
    "question": "这个 Server Component 渲染时会发生什么？\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Counter value={new Date()} />;\n}\napp/counter.tsx\n\"use client\"\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }\n```",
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
    "question": "这段 fetch 中 cache: \"no-store\" 有什么作用？\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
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
    "question": "这个已缓存的 fetch 如何刷新？\n\n```\nasync function getPosts() {\n  const res = await fetch(\"https://api.example.com/posts\", {\n    next: { revalidate: 60 }\n  });\n  return res.json();\n}\n```",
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
    "question": "revalidateTag 在此处有什么作用？\n\n```\nasync function getPosts() {\n  return fetch(\"https://api.example.com/posts\", {\n    next: { tags: [\"posts\"] }\n  });\n}\nexport async function refresh() { revalidateTag(\"posts\"); }\n```",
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
    "question": "这个 Server Action 运行后会发生什么？\napp/actions.ts\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updatePost() {\n  await savePost();\n  revalidatePath(\"/blog\");\n}\n```",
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
    "question": "部署后这个路由如何刷新？\napp/products/page.tsx\n\n```\nexport const revalidate = 600;\nexport default async function Page() {\n  return <h1>Products</h1>;\n}\n```",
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
    "question": "使用此配置时，/blog/unknown 会发生什么？\napp/blog/[slug]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ slug: \"known\" }];\n}\n```",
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
    "question": "哪些路径在构建时预渲染？\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\n}\n```",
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
    "question": "使用此配置时，next build 会写出什么？\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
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
    "question": "访客使用此页面时会先看到什么？\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\n}\n```",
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
    "question": "这个界面何时显示？\napp/orders/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading orders</p>;\n}\n```",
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
    "question": "这个处理函数在哪里执行？\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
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
    "question": "这个 Edge Route Handler 为何失败？\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nimport fs from \"node:fs\";\nexport async function GET() {\n  return Response.json(fs.readdirSync(\".\"));\n}\n```",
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
    "question": "GET /api/search?q=next 的 JSON 响应是什么？\napp/api/search/route.ts\n\n```\nexport async function GET(request) {\n  const q = request.nextUrl.searchParams.get(\"q\");\n  return Response.json({ q });\n}\n```",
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
    "question": "POST /api/echo（JSON 正文为 {\"ok\":true}）返回什么？\napp/api/echo/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json(body);\n}\n```",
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
    "question": "这个 Route Handler 处理哪个请求？\napp/api/item/route.ts\n\n```\nexport async function DELETE() {\n  return Response.json({ deleted: true });\n}\n```",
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
    "question": "哪个 URL 提供这个 Pages Router API 处理函数？\npages/api/health.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ status: \"ok\" });\n}\n```",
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
    "question": "对这个 API 路由发出 GET 请求时会发生什么？\npages/api/only-post.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"POST\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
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
    "question": "提交这个表单时会发生什么？\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n  redirect(\"/posts\");\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" required /></form>;\n}\n```",
    "options": [
      "数据被保存，浏览器重定向到 /posts",
      "表单提交到 /api/create 的 Route Handler",
      "什么都不发生——redirect() 以未处理的错误让服务器崩溃",
      "浏览器重新加载当前页面"
    ],
    "correctIndex": 0,
    "explanation": "redirect() 会抛出一个特殊的 NEXT_REDIRECT 控制流信号，Next.js 在保存完成后捕获它以将客户端发送到 /posts。这是预期的控制流，而不是服务器崩溃（不应将其包裹在会吞掉它的 try/catch 中）。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "这个 Server Action 保存之后做什么？\napp/actions.ts\n\n```\n\"use server\"\nimport { redirect } from \"next/navigation\";\nimport { revalidatePath } from \"next/cache\";\nexport async function addTodo(formData) {\n  await saveTodo(formData);\n  revalidatePath(\"/todos\");\n  redirect(\"/todos\");\n}\n```",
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
    "question": "从客户端代码调用时，submit 函数在哪里运行？\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(value) {\n  return await save(value);\n}\napp/button.tsx\n\"use client\"\nimport { submit } from \"../actions\";\n```",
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
    "question": "这个 Server Action 从提交的表单中读取什么？\napp/actions.ts\n\n```\n\"use server\"\nexport async function create(formData) {\n  const title = formData.get(\"title\");\n  await save(title);\n}\n```",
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
    "question": "这个模块为何无效？\napp/actions.ts\n\n```\n\"use server\"\nexport const version = 1;\nexport async function save() {\n  return true;\n}\n```",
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
    "question": "启用 Cache Components 后会发生什么？\napp/lib/stats.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getStats() {\n  \"use cache\"\n  cacheLife(\"days\");\n  return db.query(\"SELECT * FROM stats\");\n}\n```",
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
    "question": "```\nrevalidateTag(\"products\") 使什么失效？\napp/lib/products.ts\nimport { cacheTag } from \"next/cache\";\nexport async function getProducts() {\n  \"use cache\"\n  cacheTag(\"products\");\n  return db.query(\"SELECT * FROM products\"); }\napp/actions.ts\n\"use server\"\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }\n```",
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
    "question": "Next.js 如何处理这个 fetch 响应？\n\n```\nasync function getUser() {\n  const res = await fetch(\"https://api.example.com/user\", {\n    cache: \"force-cache\"\n  });\n  return res.json();\n}\n```",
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
    "question": "在默认 fetch 行为且无任何选项时，这个 Server Component 中会发生什么？\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/latest\");\n  return res.json();\n}\n```",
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
    "question": "首次生成之后，/catalog 如何提供？\napp/catalog/page.tsx\n\n```\nexport const revalidate = 300;\nexport default function Page() {\n  return <h1>Catalog</h1>;\n}\n```",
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
    "question": "这个 Route Handler 对 /old 返回什么？\napp/old/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\n```",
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
    "question": "对 /source 的请求从这个处理函数收到什么？\napp/source/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET() {\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\n}\n```",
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
    "question": "这个 Link 导航到哪个 URL？\n\n```\nimport Link from \"next/link\";\nexport default function SearchLink() {\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\n}\n```",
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
    "question": "这个 Link 中 scroll={false} 改变了什么？\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\n}\n```",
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
    "question": "对于 /search?q=next，这个 Client Component 读取什么？\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Query() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n```",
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
    "question": "default.tsx 在此处为何有用？\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\napp/@modal/(.)photo/[id]/page.tsx\nexport default function Photo() { return <dialog open>Photo</dialog>; }\n```",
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
    "question": "这个拦截路由启用了什么用户体验？\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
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
    "question": "/blog/hello 渲染什么？\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "这个必选 catch-all 路由匹配哪些 URL？对于仅 /shop，params.slug 是什么？\napp/shop/[...slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug.join(\"/\")}</p>;\n}\n```",
    "options": [
      "仅 /shop，slug 为 undefined",
      "/shop/a/b，但不包括仅 /shop，因为至少需要一段",
      "包括 /shop 在内的任意 URL，slug 为空数组",
      "没有 URL——[...slug] 无效"
    ],
    "correctIndex": 1,
    "explanation": "必选 catch-all [...slug] 至少需要一段，因此仅 /shop 不匹配此路由。对于 /shop/a/b，slug 是数组 [\"a\", \"b\"]。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "哪个 URL 提供这个页面？\napp/(shop)/products/page.tsx\n\n```\nexport default function Products() {\n  return <h1>Products</h1>;\n}\n```",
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
    "question": "产品缺失时此处会发生什么？\napp/products/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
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
    "question": "POST /api/revalidate（正文为 {\"tag\":\"posts\"}）做什么？\napp/api/revalidate/route.ts\n\n```\nimport { revalidateTag } from \"next/cache\";\nexport async function POST(request) {\n  const tag = (await request.json()).tag;\n  revalidateTag(tag);\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "这两个 fetch 如何分别处理？\napp/page.tsx\n\n```\nexport default async function Page() {\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\n  return <p>{cached.status} {fresh.status}</p>;\n}\n```",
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
    "question": "访问 /dashboard 请求时会发生什么？\n\n```\n// proxy.ts\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/login\", request.url));\n}\nexport const config = { matcher: \"/dashboard/:path*\" };\n```",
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
    "question": "这个 Next.js Proxy matcher 针对哪些请求？\n\n```\nexport const config = {\n  matcher: \"/((?!api|_next/static|_next/image).*)\",\n};\n```",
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
    "question": "提交这个 Next.js 表单时，create 接收什么？\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData.get(\"title\"));\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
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
    "question": "这个 Next.js 表单为何将等待界面放在单独组件中？\n\n```\n\"use client\";\nimport { useFormStatus } from \"react-dom\";\nexport function Submit() {\n  const { pending } = useFormStatus();\n  return <button disabled={pending}>Save</button>;\n}\n```",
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
    "question": "createUser 应具有什么签名以配合这个 Next.js 表单？\n\n```\n\"use client\";\nimport { useActionState } from \"react\";\nimport { createUser } from \"./actions\";\nexport function Signup() {\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\n  return <form action={formAction}><p>{state.message}</p></form>;\n}\n```",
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
    "question": "访问这个 Next.js 页面时会做什么？\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const theme = (await cookies()).get(\"theme\")?.value;\n  return <p>{theme}</p>;\n}\n```",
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
    "question": "这段 Next.js 代码的 Set-Cookie 头出现在哪里？\n\n```\n\"use server\";\nimport { cookies } from \"next/headers\";\nexport async function login() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n}\n```",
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
    "question": "此处 h.get(\"x-region\") 返回什么？\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-region\")}</p>;\n}\n```",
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
    "question": "Server Component 如何读取此处设置的值？\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  const h = new Headers(request.headers);\n  h.set(\"x-user\", \"42\");\n  return NextResponse.next({ request: { headers: h } });\n}\n```",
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
    "question": "标题为 \"Blog\" 的子页面会渲染什么标题？\n\n```\nexport const metadata = {\n  title: { default: \"Acme\", template: \"%s | Acme\" },\n};\nexport default function Layout({ children }) { return children; }\n```",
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
    "question": "/posts/hello 生成什么标题？\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug.toUpperCase() };\n}\nexport default function Page() { return null; }\n```",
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
    "question": "og:image 发出哪个 URL？\n\n```\nexport const metadata = {\n  metadataBase: new URL(\"https://acme.com\"),\n  openGraph: { images: \"/og.png\" },\n};\n```",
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
    "question": "如果未配置 cdn.example.com，会出现什么错误？\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\n}\n```",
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
    "question": "这个 Next.js 图片布局中父元素为何必须定位？\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\n  </div>;\n}\n```",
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
    "question": "这个 Next.js 布局中浏览器从哪里加载字体文件？\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\nexport default function Layout({ children }) {\n  return <html className={inter.variable}><body>{children}</body></html>;\n}\n```",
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
    "question": "此处 brand.className 提供什么？\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\nexport default function Layout({ children }) {\n  return <main className={brand.className}>{children}</main>;\n}\n```",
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
    "question": "这个 Next.js Script 何时加载？\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\n}\n```",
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
    "question": "onLoad 在这个 Next.js 页面中为何有效？\n\n```\n\"use client\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\n}\n```",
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
    "question": "这个 Next.js 组件中 styles.card 是什么？\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.card}>Card</section>;\n}\n```",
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
    "question": "这个 App Router 布局有什么效果？\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "这个 Next.js 文件放在 app/dashboard/error.tsx 时做什么？\n\n```\n\"use client\";\nexport default function Error({ error, retry }) {\n  return <button onClick={() => retry()}>Retry</button>;\n}\n```",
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
    "question": "这个 global-error.tsx 为何包含 html 和 body 标签？\n\n```\n\"use client\";\nexport default function GlobalError({ retry }) {\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\n}\n```",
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
    "question": "app/feed/loading.tsx 含此内容时提供什么？\n\n```\nexport default function Loading() {\n  return <p>Loading feed...</p>;\n}\n```",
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
    "question": "存在 app/feed/loading.tsx 时首次导航到 /feed 会发生什么？\n\n```\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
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
    "question": "/posts/old 渲染什么？\n\n```\nimport { notFound } from \"next/navigation\";\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  if (slug === \"old\") notFound();\n  return <p>{slug}</p>;\n}\n```",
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
    "question": "启用 globalNotFound 后哪个文件处理不匹配任何路由的 URL？\n\n```\n// next.config.js\nmodule.exports = { experimental: { globalNotFound: true } };\n// app/global-not-found.tsx\nexport default function GlobalNotFound() {\n  return <html><body><h1>404</h1></body></html>;\n}\n```",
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
    "question": "这段 Next.js 测试配置做什么？\n\n```\nimport { defineConfig } from \"@playwright/test\";\nexport default defineConfig({\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\n  use: { baseURL: \"http://localhost:3000\" },\n});\n```",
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
    "question": "这段 Next.js 测试工具断言了什么？\n\n```\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);\n```",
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
    "question": "此处哪些命令生成并提供生产 Next.js 构建？\n{\n\n```\n  \"scripts\": {\n    \"build\": \"next build\",\n    \"start\": \"next start\"\n  }\n}\n```",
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
    "question": "output export 对部署意味着什么？\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build emits out/\n```",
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
    "question": "这个 Next.js 组件用于什么？\n\n```\n\"use client\";\nimport { useReportWebVitals } from \"next/web-vitals\";\nexport function Vitals() {\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\n  return null;\n}\n```",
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
    "question": "这个 next/image 上 priority 做什么？\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\n}\n```",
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
    "question": "这个 Next.js 页面最多多久可以重新生成一次？\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <p>Items</p>;\n}\n```",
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
    "question": "这个 Next.js 处理函数必须放在哪里才能提供 /api/health？\n\n```\nimport { NextResponse } from \"next/server\";\nexport async function GET() {\n  return NextResponse.json({ ok: true });\n}\n```",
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
    "question": "客户端表单如何调用这个 Next.js action？\n\n```\n\"use server\";\nexport async function updateName(formData) {\n  await db.update(formData.get(\"name\"));\n}\n```",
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
    "question": "这个 Next.js 页面中哪个值将暴露给浏览器代码？\n\n```\nexport default function Page() {\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\n}\n```",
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
    "question": "这段 next.config.js 启用了什么？\n\n```\nmodule.exports = {\n  images: {\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\n  },\n};\n```",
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
    "question": "这个 Next.js 根布局为何必须包含 html 和 body 标签？\n\n```\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "app/blog/[slug]/page.tsx 对 /blog/hello 渲染什么？\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "app/(marketing)/about/page.tsx 创建哪个 URL？\n\n```\n// File path: app/(marketing)/about/page.tsx\nexport default function Page() { return <p>About</p>; }\n```",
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
    "question": "这个 Next.js 布局中哪个 prop 接收 @analytics？\n\n```\n// app/dashboard/@analytics/page.tsx\nexport default function Analytics() { return <p>Analytics</p>; }\n// app/dashboard/layout.tsx\nexport default function Layout({ children, analytics }) { return children; }\n```",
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
    "question": "这个 Next.js App Router 文件夹做什么？\n\n```\n// File path: app/feed/(..)photo/[id]/page.tsx\nexport default function Page() { return <p>Modal photo</p>; }\n```",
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
    "question": "这段 Next.js 配置对 /old 做什么？\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  },\n};\n```",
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
    "question": "这个 Next.js 页面中的 revalidate 3600 意味着什么？\n\n```\nexport const revalidate = 3600;\nexport default function Page() {\n  return <p>Static content</p>;\n}\n```",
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
    "question": "这个 App Router 页面流式传输什么？\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\n}\n```",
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
    "question": "这个路由段配置在 Next.js 中改变了什么？\n\n```\nexport const runtime = \"edge\";\nexport default function Page() {\n  return <p>Edge</p>;\n}\n```",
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
    "question": "这个 Next.js 测试流程为何使用 build 和 start？\nnpm run build\nnpm run start\n\n```\n// then run Playwright against http://localhost:3000\n```",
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
    "question": "这套部署设置提供了什么能力？\n\n```\n// package.json scripts\n\"build\": \"next build\",\n\"start\": \"next start\"\n// provider runs npm run start\n```",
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
    "question": "这段 Next.js 配置启用了什么？\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\n  enabled: process.env.ANALYZE === \"true\",\n});\nmodule.exports = withBundleAnalyzer({});\n```",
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
    "question": "此处使用了哪些 Next.js 优化？\n\n```\nimport Image from \"next/image\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <>\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\n  </>;\n}\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "在最近的 Next.js 版本中，未传入打包器标志时，哪个打包器为开发服务器提供支持？",
    "options": [
      "仅 Webpack，开发环境没有其他选项",
      "Turbopack",
      "作为单独进程运行的 Parcel",
      "由 React 注入的 Browserify"
    ],
    "correctIndex": 1,
    "explanation": "最近的 Next.js 版本默认在 `next dev` 中使用 Turbopack，而生产构建除非选择 Turbopack，否则仍使用生产打包器。它专注于开发期间快速启动和增量重新编译。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "project-structure"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "某个项目使用了 `src` 目录。其 App Router 路由文件夹位于哪里？",
    "options": [
      "仅位于 `src/pages` 下",
      "位于根目录的 `routes` 文件夹下",
      "位于 `src/app` 下",
      "直接位于 `node_modules` 旁边"
    ],
    "correctIndex": 2,
    "explanation": "存在 `src` 目录时，Next.js 会在 `src/app` 中查找 App Router，在 `src/pages` 中查找 Pages Router。`app` 下的文件夹嵌套随即定义路由。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "在 App Router 中，哪些文件会将文件夹变成公开路由？",
    "options": [
      "放在文件夹中的任意 `.tsx` 文件",
      "仅名为 `layout.tsx` 的文件",
      "仅名为 `index.tsx` 的文件",
      "`page` 或 `route` 文件，如 `page.tsx` 和 `route.ts`"
    ],
    "correctIndex": 3,
    "explanation": "`page` 文件使某个段可公开访问，`route` 文件则创建 Route Handler。`app` 中的其他文件，如组件或工具函数，只是就地放置，本身不会创建路由。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Pages Router 如何决定 `pages/blog/index.tsx` 和 `pages/index.tsx` 的 URL？",
    "options": [
      "它们分别成为 `/blog` 和 `/`",
      "它们成为 `/blog/index` 和 `/index`",
      "在从布局中链接之前它们保持隐藏",
      "两者都成为 `/` 并发生冲突"
    ],
    "correctIndex": 0,
    "explanation": "在 Pages Router 中，`index` 文件映射到其文件夹路径，因此 `pages/index.tsx` 是 `/`，`pages/blog/index.tsx` 是 `/blog`。`pages` 下的文件路径就是路由表。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "`next.config.js` 的代码在哪里运行？",
    "options": [
      "仅在水合后的浏览器中",
      "在服务器启动或构建运行时于 Node.js 中",
      "仅在 Edge Middleware 内部",
      "仅在 Client Components 内部"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 在构建和服务器启动时于 Node.js 中加载 `next.config.js`，因此它可以在那里读取环境变量并计算选项。其值不会在浏览器中重新求值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "`trailingSlash: true` 在 Next.js 应用中改变了什么？",
    "options": [
      "它为每个 API 请求正文附加斜杠",
      "它删除 `public` 中文件扩展名前的斜杠",
      "它使路由 URL 以尾部斜杠结尾，并将没有尾部斜杠的 URL 重定向过去",
      "它禁用尾部斜杠重定向"
    ],
    "correctIndex": 2,
    "explanation": "设置 `trailingSlash: true` 后，Next.js 会将 `/about` 之类的路径重定向到 `/about/`，使 URL 一致地以斜杠结尾。默认的 `false` 则将 `/about/` 重定向回 `/about`。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "在 `next dev` 期间，哪个环境文件对某个变量具有最高的加载优先级？",
    "options": [
      "`.env`",
      "`.env.production.local`",
      "`.env.development`",
      "已存在于 shell 环境中的变量，然后是 `.env.development.local`"
    ],
    "correctIndex": 3,
    "explanation": "已存在于 shell 环境中的值不会被覆盖，Next.js 在开发环境中先加载 `.env.development.local`，再加载 `.env.development` 和 `.env`。生产专用文件在开发环境中会被跳过。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "configuration"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "在 TypeScript Next.js 项目中，生成的 `next-env.d.ts` 文件有什么用途？",
    "options": [
      "它保存 Next.js 的生成类型引用，应提交到仓库，不要手动编辑",
      "它完全取代 `tsconfig.json`",
      "它以明文存储每个环境变量",
      "它将组件编译为纯 JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 生成的 `next-env.d.ts` 包含路由类型和图片模块声明等引用，文件头会警告不要编辑它。TypeScript 编译器设置仍应放在 `tsconfig.json` 中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "在 App Router 中，什么是路由段？",
    "options": [
      "单个查询字符串参数",
      "`app` 中构成 URL 路径一部分的文件夹",
      "页面返回的 React 片段",
      "布局中的 `<section>` 元素"
    ],
    "correctIndex": 1,
    "explanation": "`app` 下的每个文件夹都是 URL 路径的一个段，可以包含自己的 `layout`、`page`、`loading` 及其他特殊文件。嵌套文件夹构成更长的路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "嵌套布局如何接收它所包裹的页面和子段？",
    "options": [
      "通过导入路由器单例",
      "通过全局 CSS 变量",
      "通过来自 React 的 `children` prop",
      "通过 `document.querySelector`"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 将嵌套段渲染进父布局，并将其作为 `children` prop 传递。这就是共享界面包裹当前路由的组合点。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "`generateStaticParams` 必须为动态段返回什么类型的值？",
    "options": [
      "React 元素",
      "渲染页面的函数",
      "仅数字，绝不是字符串",
      "可序列化参数，其值可以是每个段的字符串"
    ],
    "correctIndex": 3,
    "explanation": "`generateStaticParams` 返回参数对象数组，通常其字符串值与每个动态段名称匹配。Next.js 用它们在构建时预渲染那些具体路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "必选 catch-all 路由 `app/docs/[...slug]/page.tsx` 本身能匹配 `/docs` 吗？",
    "options": [
      "不能；它要求 `/docs` 之后至少有一段",
      "能；它总是匹配 `/docs` 并渲染空 slug",
      "能；它匹配整个应用的每个 URL",
      "不能；catch-all 路由从不匹配"
    ],
    "correctIndex": 0,
    "explanation": "必选 catch-all `[...slug]` 匹配一个或多个剩余段，因此仅 `/docs` 不匹配它。若父路径也应匹配，应使用可选的 `[[...slug]]` 形式。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "同一层级的两个路由组都为 `/about` 定义页面时会发生什么？",
    "options": [
      "Next.js 会自动合并这两个页面",
      "Next.js 报告路由冲突，因为两者都解析为 `/about`",
      "按字母顺序排在前面的组会静默胜出",
      "两个页面并排渲染"
    ],
    "correctIndex": 1,
    "explanation": "路由组会从 URL 中移除，因此 `(marketing)/about/page.tsx` 和 `(shop)/about/page.tsx` 都会声明 `/about`。Next.js 会对这种含糊的并行路由报错，而不是猜测。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "当并行路由插槽没有与当前 URL 匹配的页面时，哪个文件提供其回退界面？",
    "options": [
      "插槽中的 `loading.tsx`",
      "插槽中的 `error.tsx`",
      "插槽中的 `default.tsx`",
      "应用根目录的 `not-found.tsx`"
    ],
    "correctIndex": 2,
    "explanation": "没有匹配路由的插槽需要 `default.tsx` 回退，否则 Next.js 可能为整个布局返回 404。其他兄弟插槽仍会渲染各自匹配的内容。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "`(..)` 拦截路由前缀指向什么？",
    "options": [
      "相同的路由层级",
      "根目录上方的一切路由",
      "仅 `public` 内部的路由",
      "比当前文件夹高一层的段"
    ],
    "correctIndex": 3,
    "explanation": "`(..)` 拦截定义它的文件夹上方一层的段，而 `(.)` 指向相同层级，`(...)` 则到达根目录。这让模态子路由能以上下文方式加载。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "为什么 Next.js `Link` 渲染真实锚点很重要？",
    "options": [
      "渲染出的 `<a href>` 可与在新标签页打开、无障碍工具以及不使用 JavaScript 增强的导航配合工作",
      "它保证目标页面是静态的",
      "它取代了对路由器的需要",
      "它会自动禁用预取"
    ],
    "correctIndex": 0,
    "explanation": "`next/link` 尽可能渲染真实的 `<a>` 元素，因此链接仍能被浏览器和辅助技术理解。Next.js 随后用客户端导航和预取来增强点击。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "App Router Client Component 中 `router.refresh()` 做什么？",
    "options": [
      "从磁盘硬重新加载整个文档",
      "从服务器重新请求当前路由并更新 Server Components，无需整页重新加载",
      "清除所有浏览器 cookie",
      "在开发环境重新编译项目"
    ],
    "correctIndex": 1,
    "explanation": "`router.refresh()` 请求服务器重新渲染当前路由并替换其载荷，同时保留 React 保留的客户端状态。在 Server Action 之外执行变更后它很有用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "临时 Next.js 重定向默认使用什么状态码，永久重定向又使用什么状态码？",
    "options": [
      "临时用 401，永久用 403",
      "临时用 200，永久用 204",
      "临时用 307，永久用 308",
      "临时用 404，永久用 410"
    ],
    "correctIndex": 2,
    "explanation": "`next.config.js` 中的重定向默认使用临时状态码 307，而 `permanent: true` 发送 308，浏览器和搜索引擎可能会缓存它。重写不发送任何状态码，而是在内部改变 URL。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "为什么 Server Components 可以安全地导入数据库客户端或重量级的仅服务器库？",
    "options": [
      "因为 Node.js 模块会被复制到浏览器代码包中",
      "因为浏览器会懒加载它们",
      "因为 Next.js 会从代码包中剥离机密",
      "因为它们的代码在服务器上运行，不会发送到客户端"
    ],
    "correctIndex": 3,
    "explanation": "Server Components 在服务器上执行，因此它们的导入只留在服务器代码包中，永远不会到达浏览器。这样凭据和大型依赖就不会进入客户端 JavaScript。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "哪种模式能让交互式客户端界面包裹服务器渲染的内容，而不把该内容变成 Client Component？",
    "options": [
      "由 Server Component 将服务器渲染的内容作为 `children` 传给客户端包裹组件",
      "将服务器页面导入 Client Component",
      "仅给页面文件添加 `use client`",
      "用 `window.location` 获取服务器页面 HTML"
    ],
    "correctIndex": 0,
    "explanation": "组合是自上而下的：Server Component 可以渲染 Client Component，并将已渲染的服务器内容作为 `children` 或 prop 传入。客户端包裹组件获得了交互性，而不会把其子级变成客户端代码。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Server Component 如何避免独立资源之间顺序数据请求的瀑布？",
    "options": [
      "强制每次请求都自成一次页面重新加载",
      "一起启动独立的请求，例如用 `Promise.all`，并在组件中等待它们",
      "为每次请求禁用缓存",
      "把每次请求都移到客户端的 `useEffect` 中"
    ],
    "correctIndex": 1,
    "explanation": "独立的服务器请求可以在一起启动而非逐个等待时并发运行。各自等待自身数据的嵌套组件也可以并行流式传输。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "什么构成了 Next.js Data Cache 中存储响应的键？",
    "options": [
      "仅开发者的主机名",
      "仅 HTTP 状态码",
      "fetch URL 连同其选项",
      "调用它的组件名称"
    ],
    "correctIndex": 2,
    "explanation": "缓存的 fetch 响应以其 URL 和相关选项为键，因此同一请求可以在不同路由和渲染之间复用。改变标签或重新验证等选项会改变该条目。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "按需重新验证与基于时间的重新验证有何不同？",
    "options": [
      "按需重新验证仅在构建时工作",
      "按需重新验证要求删除部署",
      "按需重新验证仅用于图片文件",
      "应用代码调用时，按需重新验证会清除或刷新特定的缓存条目"
    ],
    "correctIndex": 3,
    "explanation": "基于时间的重新验证在配置的间隔之后刷新，而按需重新验证由代码在数据变化时触发，使用路径或标签。两种方式可以结合使用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "对于 App Router 路由，静态生成意味着什么？",
    "options": [
      "路由 HTML 在请求到来前预渲染，并以静态响应提供",
      "页面仅在浏览器中渲染",
      "路由由 CSS 预处理器生成",
      "每次请求都运行数据库查询"
    ],
    "correctIndex": 0,
    "explanation": "静态生成在构建或重新验证时预渲染路由，因此后续请求可以快速提供已存储的 HTML。只有选择请求时数据或 API 时，该路由才是动态的。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "isr"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "使用 ISR 时，页面超过其重新验证间隔后的第一个请求会发生什么？",
    "options": [
      "访问者必须等待整个应用重新构建",
      "提供过期页面，同时在后台重新生成新版本",
      "Next.js 返回 500 以强制重新加载",
      "页面被删除，直到下次部署"
    ],
    "correctIndex": 1,
    "explanation": "ISR 在页面过期后立即提供缓存页面，并在后台为后续访问者重新生成。重新生成完成后的下一次请求会看到新内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "在流式传输中，为什么内部区段缓慢的页面仍能立即发送其外壳？",
    "options": [
      "因为服务器在发送任何内容前会等待每个组件",
      "因为流式传输禁用 JavaScript",
      "因为 Suspense 边界让就绪部分先刷出，而待定部分显示回退",
      "因为缓慢的区段会被静默丢弃"
    ],
    "correctIndex": 2,
    "explanation": "流式传输先发送初始 HTML 外壳和任何已解析的 Suspense 内容，未解析的边界保持其回退状态。后续数据块到达时会替换回退。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "哪些 API 是 Edge Runtime 而非 Node.js 运行时的特征？",
    "options": [
      "完整的 `node:fs` 和进程访问",
      "仅直接的数据库驱动",
      "`document` 等 DOM API",
      "轻量隔离环境中的 `fetch`、`URL`、`Headers` 等 Web 标准 API"
    ],
    "correctIndex": 3,
    "explanation": "Edge 代码运行在靠近用户的 V8 隔离环境中，提供 Web 标准 API，而非完整的 Node.js API 面。文件系统和许多原生 Node 模块在那里不可用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "关于 App Router Route Handlers，哪项说法正确？",
    "options": [
      "`route.ts` 文件可以为其段导出 `GET`、`POST` 等处理函数",
      "Route Handler 必须是 React 组件",
      "Route Handlers 只能定义在 `pages/api` 中",
      "每个 Route Handler 都在浏览器中运行"
    ],
    "correctIndex": 0,
    "explanation": "段内的 `route.ts` 可以导出 HTTP 方法函数，这些函数在服务器上为该 URL 运行。它们在 `app` 内部取代了 Pages Router 的 API 路由约定。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "在 Pages Router 文件 `pages/api/posts/[id].ts` 中，处理函数从哪里读取动态 `id`？",
    "options": [
      "仅从 `request.nextUrl.params`",
      "从 API 请求对象上的 `req.query.id`",
      "从传入处理函数的 `params` prop",
      "从 `Link` 组件的 href"
    ],
    "correctIndex": 1,
    "explanation": "Pages Router API 处理函数接收 `(req, res)`，动态路由值会合并到 `req.query` 中，包括正文和查询字符串字段。App Router 处理函数则在请求之外接收路由参数。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "为什么 Server Action 仍必须校验其参数并进行授权？",
    "options": [
      "因为它在浏览器添加表单字段之前运行",
      "因为客户端组件无法导入它",
      "因为伪造的 POST 可以调用已暴露的 Server Actions，所以服务器不能信任调用方提供的数据",
      "因为 Next.js 会丢弃表单参数"
    ],
    "correctIndex": 2,
    "explanation": "Server Actions 作为服务器端点暴露，因此客户端可以发送意外或伪造的参数。因此服务器端校验和授权检查是必需的，就像任何 API 一样。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "排除 `_next/static` 和图片路径的 Proxy `matcher` 通常有什么用途？",
    "options": [
      "强制每个资源都经过身份验证",
      "仅在 API 路由上禁用 Proxy",
      "使 Proxy 在构建期间运行",
      "跳过静态资源和不需要请求拦截的文件的 Proxy 工作"
    ],
    "correctIndex": 3,
    "explanation": "诸如 `/((?!api|_next/static|_next/image|.*\\.png$).*)` 的负向预查 matcher 将 Proxy 限于类页面请求。这避免了不必要的开销，以及对 Proxy 无需处理的资源发生意外重定向。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "多个输入共用同一个 `name` 时，哪个 FormData 方法能取回它们提交的全部值？",
    "options": [
      "`formData.getAll(name)`",
      "仅 `formData.get(name)`",
      "`formData.push(name)`",
      "`formData.query(name)`"
    ],
    "correctIndex": 0,
    "explanation": "同名输入会提交多条记录，`formData.getAll(name)` 以数组返回它们。`get(name)` 只返回第一个匹配值。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "服务器代码如何删除先前用 `cookies().set(...)` 设置的 cookie？",
    "options": [
      "将 `window.location` 设置为该 cookie 的路径",
      "调用 `cookies().delete(name)`，或以设为已过期/max-age 为零的值设置该 cookie",
      "在 Server Component 中从 `document.cookie` 删除该条目",
      "Next.js 设置的 cookie 永远无法删除"
    ],
    "correctIndex": 1,
    "explanation": "Server Functions 和 Route Handlers 可以对 cookie 存储调用 `delete(name)`，或设置已过期的 cookie。客户端组件无法写入 `httpOnly` cookie，因此删除应发生在服务器上。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "服务器代码能对 `headers()` 的只读结果做什么？",
    "options": [
      "直接修改响应头",
      "为响应设置 cookie",
      "读取主机、用户代理或转发头等请求头",
      "向页面 head 注入脚本"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` 在 Server Components、Route Handlers 和 Server Functions 中公开传入请求头供读取。写入响应头应通过 Route Handler 或 Proxy 中的 `NextResponse` 完成。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "页面在其元数据中使用 `title: { absolute: \"Checkout\" }` 会怎样？",
    "options": [
      "它将页面名称附加到父级模板之后",
      "它移除父布局",
      "它仅为搜索引擎设置标题",
      "它绕过祖先标题模板，使用那个确切标题"
    ],
    "correctIndex": 3,
    "explanation": "`absolute` 标题会替换该段的模板化标题，而不是插入父级 `%s` 模板。当页面需要精确的 `<title>` 时这是逃生口。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "使用 `fill` 时，`sizes` prop 给 `next/image` 提供了什么信息？",
    "options": [
      "图片在不同视口宽度下会渲染的尺寸，以便选出合适的候选图",
      "源文件的精确像素尺寸",
      "图片应预取多少次",
      "原始上传的压缩级别"
    ],
    "correctIndex": 0,
    "explanation": "使用 `fill` 时，图片取其父元素的尺寸，`sizes` 描述该渲染尺寸在不同断点下的情况。Next.js 用它来挑选合适的响应式图片候选，而不是默认下载最大的。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "`display: \"swap\"` 对 `next/font` 字体实现了什么？",
    "options": [
      "它预加载该字体的每个字重",
      "它立即把文本换为回退字体，Web 字体到达时再替换",
      "它在用户设备上安装该字体",
      "它禁用子集划分"
    ],
    "correctIndex": 1,
    "explanation": "使用 `display: \"swap\"` 时，文本先以回退字体渲染，Web 字体加载完成后再换入，避免长时间不可见文本。字体仍由 Next.js 自托管并优化。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "何时可以在 `next/script` 组件上使用 `onLoad` 等回调？",
    "options": [
      "在任何 Server Component 中，无限制",
      "仅在 `next.config.js` 内部",
      "仅在 Client Component 中，因为该回调是客户端代码",
      "仅在 Route Handler 中"
    ],
    "correctIndex": 2,
    "explanation": "脚本事件回调包含必须在浏览器中运行的函数，因此需要 Client Component 边界。Server Components 可以渲染 `Script`，但不能传入这些回调。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "从 `.module.css` 文件导入 `styles.button` 提供了什么？",
    "options": [
      "全局的 `button` 元素样式",
      "原始 CSS 文件路径，可用于内联样式",
      "已编译的 Tailwind 工具类",
      "作用域限于本地、带哈希的类名，对应那个组件的样式"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules 为每个文件生成唯一类名，并以映射对象的形式导出，如 `styles.button`。这可防止一个组件的类名与另一个组件的全局类名冲突。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "某段的 `error.tsx` 边界不会捕获哪些错误？",
    "options": [
      "同一段布局中的错误",
      "渲染该段页面和嵌套子级时抛出的错误",
      "客户端子组件中的错误",
      "页面中服务器数据请求抛出的错误"
    ],
    "correctIndex": 0,
    "explanation": "`error.tsx` 包裹其段的页面和子级，但不包裹同一文件夹中定义的布局，因为该边界位于该布局内部。布局中的错误会传播到父边界或全局处理函数。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "导航触发兄弟段的 `loading.tsx` 时，共享布局会发生什么？",
    "options": [
      "根布局卸载并重新加载",
      "共享布局保持挂载且可交互，该段显示其回退",
      "所有客户端状态被重置",
      "导航在加载完成前被阻止"
    ],
    "correctIndex": 1,
    "explanation": "`loading.tsx` 在页面段周围创建一个自动 Suspense 边界，而不是在父布局周围。用户可以在新段流式进入时继续与导航和共享界面交互。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "匹配到的 `not-found.tsx` 页面通常产生什么 HTTP 状态？",
    "options": [
      "带自定义页面的 200",
      "重定向到主页的 307",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "渲染 `not-found.tsx` 会为响应设置 404 状态，同时显示自定义界面。因此它优于仅以成功状态显示“未找到”文本。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "哪组搭配与 Next.js 测试指南推荐的测试工具相符？",
    "options": [
      "Playwright 做单元测试，Jest 做浏览器测试",
      "Cypress 仅用于 CSS",
      "Selenium 仅用于组件测试",
      "Vitest 或 Jest 加 Testing Library 做单元/组件测试，Playwright 或 Cypress 做端到端测试"
    ],
    "correctIndex": 3,
    "explanation": "指南推荐用 Vitest 或 Jest 加 React Testing Library 做快速的单元和组件测试，用 Playwright 或 Cypress 做端到端浏览器流程。每种工具对应应用的不同层面。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "在 `next.config.js` 中设置 `output: \"standalone\"` 如何帮助自托管部署？",
    "options": [
      "生成仅包含 `next start` 运行所需文件的最小服务器代码包",
      "完全消除对 Node.js 的需要",
      "将应用转换为静态导出",
      "禁用服务器端渲染"
    ],
    "correctIndex": 0,
    "explanation": "Standalone 输出会将生产服务器所需的文件追踪到 `.next/standalone` 文件夹。它适合运行 `node server.js` 而非静态托管的容器化或自定义服务器部署。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "哪种做法最能减少 Next.js 页面中 Web 字体和图片造成的布局偏移？",
    "options": [
      "用阻塞式外部样式表加载字体",
      "用显式图片尺寸或 `fill` 父元素预留空间，并使用优化的 `next/font` 加载",
      "把每张图片设为 `width={0}`",
      "禁用生产优化"
    ],
    "correctIndex": 1,
    "explanation": "显式图片尺寸和经过尺寸调整的自托管字体使浏览器能在资源到达前预留最终布局空间。与未测尺寸的图片和阻塞渲染的字体 CSS 相比，这减少了累积布局偏移。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "fonts"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "单个 Next.js 项目能否同时使用 App Router 和 Pages Router？",
    "options": [
      "不能；启用 `app` 会删除 `pages`",
      "仅在迁移工具期间，运行时绝不行",
      "可以；两者可共存，重叠处由 `app` 路由优先",
      "仅当项目转换为静态导出时才可以"
    ],
    "correctIndex": 2,
    "explanation": "Next.js 支持增量采用：`app` 目录和 `pages` 目录可以同时存在。重叠路径的路由解析优先检查 App Router。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "按文件约定，App Router 应用如何提供 favicon？",
    "options": [
      "在每个页面中从 `public` 链接 `/favicon.png`",
      "手动给每个布局添加 `<link rel=\"icon\">`",
      "把 logo 文件任意重命名为 `icon.png`",
      "把 `favicon.ico` 或 `icon` 文件放在 `app` 目录中"
    ],
    "correctIndex": 3,
    "explanation": "App Router 会自动提供放在 `app` 或路由段中的 `app/favicon.ico` 或元数据/icon 文件。`public` 下的文件在根路径提供，但不会被当作图标约定拾取。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "在兄弟路由之间导航时，`template.tsx` 与 `layout.tsx` 有何不同？",
    "options": [
      "新实例在导航时挂载，重置其本地状态",
      "它从不重新渲染",
      "它在每条路由中取代根布局",
      "它将状态存储在 URL 中"
    ],
    "correctIndex": 0,
    "explanation": "模板像布局一样接收 `children`，但每次导航到子段都会重新挂载，因此本地状态会重置。布局在这些导航之间保留状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "`pages/_document.tsx` 在 Pages Router 中起什么作用？",
    "options": [
      "它为每个页面定义数据请求",
      "它自定义服务器渲染的 HTML 文档，如 `<html>` 和 `<body>`",
      "它是 App Router 的 404 页面",
      "它在路由方面取代 `pages/_app.tsx`"
    ],
    "correctIndex": 1,
    "explanation": "`_document` 仅在服务器上运行，自定义初始 HTML 文档，例如添加属性或 `lang`。`_app` 则在 React 层面包裹页面。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "`next.config.js` 中的 `redirects()` 相对于文件系统路由在何时求值？",
    "options": [
      "在 Pages Router 文件渲染之后",
      "仅在 404 响应之后",
      "在检查文件系统之前，以便拦截传入路径",
      "仅在水合后的 Client Components 中"
    ],
    "correctIndex": 2,
    "explanation": "配置重定向在文件系统路由之前检查，使旧路径能在任何页面渲染前被送往他处。重写同样在内部查找页面之前应用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "运行这个脚手架命令会搭建什么？\nTerminal: npx create-next-app@latest shop --typescript --app --src-dir",
    "options": [
      "仅一个带 README 的空文件夹",
      "仅 JavaScript 的 Pages Router 项目",
      "纯 Vite React 应用",
      "使用 App Router 并带 `src` 目录的 TypeScript Next.js 项目"
    ],
    "correctIndex": 3,
    "explanation": "这些标志为生成的 `create-next-app` 项目选择了 TypeScript、App Router 和 `src` 目录。其路由文件因此位于 `src/app` 下。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "这些项目文件提供哪些 URL？\nProject: src/app/page.tsx, public/logo.svg",
    "options": [
      "`/` 提供页面，`/logo.svg` 提供资源",
      "`/page` 提供页面，`/public/logo.svg` 提供资源",
      "链接之前两者都不可达",
      "`/` 同时提供两者，造成冲突"
    ],
    "correctIndex": 0,
    "explanation": "根 App Router 页面提供 `/`，而 `public` 中的文件从站点根目录提供，不带文件夹名。同一文件不应再被导入为代码包资源来使用那个根 URL。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "哪些布局包裹 `app/about/team/page.tsx`？\nFiles: app/layout.tsx, app/about/layout.tsx, app/about/team/page.tsx",
    "options": [
      "仅 `app/about/layout.tsx`",
      "根布局 `app/layout.tsx`，然后是 `app/about/layout.tsx`，包裹 team 页面",
      "仅根布局",
      "没有布局，因为页面文件是嵌套的"
    ],
    "correctIndex": 1,
    "explanation": "布局从根向下组合，经过每一个祖先段。因此 about 布局在根布局内部渲染，并包裹 team 页面。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "访问 `/posts/42` 时，这个 Pages Router 组件显示什么？\n\n```\n\"use client\"\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const { query } = useRouter();\n  return <p>{query.id}</p>;\n}\nFile: pages/posts/[id].tsx\n```",
    "options": [
      "`undefined`，因为 query 只用于查询字符串",
      "`42` 作为查询字符串值，`[id]` 作为字面页面名",
      "`42` 从动态段合并到 `query` 中",
      "来自文件夹名的 `posts`"
    ],
    "correctIndex": 2,
    "explanation": "在 Pages Router 中，动态段值会合并到 `router.query` 中。静态优化页面的首次渲染时 `query.id` 可能短暂为空，随后便被填充。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "dynamic-routes"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "开发者在 `next start` 已运行时编辑 `next.config.js`，更改了 `basePath`。使用新值前必须发生什么？\nnext.config.js\n\n```\nmodule.exports = { basePath: \"/shop\" };\n```",
    "options": [
      "什么都不需要；浏览器会实时收到配置",
      "仅需清除浏览器缓存",
      "仅 `next dev` 会热重载它",
      "必须重启生产服务器，因为配置在启动时加载"
    ],
    "correctIndex": 3,
    "explanation": "`next.config.js` 在服务器启动或构建时由 Node.js 求值，不会流式发送给运行中的服务器。因此更改 `basePath` 等选项需要重启或重新构建。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "使用此配置时，浏览器对 `/about` 的请求最终去向何处？\nnext.config.js\n\n```\nmodule.exports = { trailingSlash: true };\n```",
    "options": [
      "重定向到 `/about/`",
      "在内部从 `/` 提供",
      "以 404 回答",
      "重写为 `/about.html`"
    ],
    "correctIndex": 0,
    "explanation": "启用 `trailingSlash` 后，Next.js 会把无斜杠 URL 重定向到带尾部斜杠的形式。目标页面随后在 `/about/` 渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "生产构建后，`.env.local` 把 `NEXT_PUBLIC_API_URL` 从 `https://v1.example.com` 改为 `https://v2.example.com`，且运行中的服务器未重新构建。浏览器组件使用哪个 URL？\n.env.local\n\n```\nNEXT_PUBLIC_API_URL=https://v2.example.com\n```",
    "options": [
      "始终立即使用新的 v2 URL",
      "使用构建时内联的 v1 URL，直到应用重新构建",
      "不使用任何 URL，因为公共变量仅用于构建",
      "每次请求随机选择的某个值"
    ],
    "correctIndex": 1,
    "explanation": "`NEXT_PUBLIC_` 值在构建时内联到客户端代码包中。此后编辑 `.env.local` 不会改变已构建的生产代码包，直到它被重新构建。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "在当前 Next.js 版本中，此页面读取 slug 前必须做什么？\napp/docs/[slug]/page.tsx\n\n```\nexport default function Page({ params }) {\n  return <h1>{params.slug}</h1>;\n}\n```",
    "options": [
      "仅从 `useSearchParams` 读取它",
      "把 `params()` 当函数调用",
      "等待 promise 形式的 `params` prop，以得到 `{ slug }`",
      "从 `next/headers` 导入它"
    ],
    "correctIndex": 2,
    "explanation": "当前 App Router 版本在页面、布局和 Route Handlers 中把 `params` 作为 Promise 传递。组件必须先等待它，才能解构 `slug` 等值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "哪个 URL 渲染这个页面文件？\napp/shop/[category]/item/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { category, id } = await params;\n  return <p>{category}-{id}</p>;\n}\n```",
    "options": [
      "仅 `/shop/item`",
      "`/item/42`",
      "字面的 `/shop/[category]/item/[id]`",
      "`/shop/shoes/item/42`，显示 `shoes-42`"
    ],
    "correctIndex": 3,
    "explanation": "每个带方括号的文件夹贡献一个动态段，因此 `/shop/shoes/item/42` 提供 `category=\"shoes\"` 和 `id=\"42\"`。字面方括号名称从不出现在 URL 中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "对于 `/dashboard/billing`，这些布局按什么顺序渲染？\napp/dashboard/layout.tsx renders <section>Dashboard{children}</section>\napp/dashboard/billing/layout.tsx renders <div>Billing{children}</div>\napp/dashboard/billing/page.tsx renders <p>Pay</p>",
    "options": [
      "根布局，然后 Dashboard section，然后 Billing div，然后 Pay",
      "Billing div，然后 Dashboard section，然后 Pay",
      "仅 Pay",
      "Dashboard 与 Billing 并行渲染，没有嵌套"
    ],
    "correctIndex": 0,
    "explanation": "祖先布局包裹后代段，因此 dashboard section 包裹 billing div，billing div 又包裹页面内容。视觉顺序遵循这种嵌套。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "此配置下 `/items/3` 会发生什么？\napp/items/[id]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ id: \"1\" }, { id: \"2\" }];\n}\nexport default function Page() { return <p>Item</p>; }\n```",
    "options": [
      "按需渲染，然后缓存",
      "返回未找到页面，因为只生成了 id 1 和 2",
      "重定向到 `/items/1`",
      "用查询字符串中的 id `3` 渲染"
    ],
    "correctIndex": 1,
    "explanation": "设置 `dynamicParams = false` 后，此静态路由仅存在由 `generateStaticParams` 返回的路径。任何其他 id 都不会按需生成，而是落到未找到页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "哪个 URL 匹配这个必选 catch-all 页面？\napp/files/[...path]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { path } = await params;\n  return <p>{path.join(\"/\")}</p>;\n}\n```",
    "options": [
      "仅 `/files`",
      "站点上的每个 URL",
      "`/files/a/b` 显示 `a/b`，但仅 `/files` 不匹配",
      "仅包含字面 `[...path]` 的 URL"
    ],
    "correctIndex": 2,
    "explanation": "必选 catch-all 把一个或多个尾部段捕获为数组。因此 `/files/a/b` 渲染 `a/b`，而 `/files` 需要可选 catch-all 形式。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "这些路由组页面创建哪些 URL？\napp/(admin)/dashboard/page.tsx\napp/(marketing)/page.tsx",
    "options": [
      "`/admin/dashboard` 和 `/marketing`",
      "仅在被链接时才有 `/dashboard`",
      "两者都是无 URL 的隐藏路由组",
      "它们创建 `/dashboard` 和 `/`"
    ],
    "correctIndex": 3,
    "explanation": "括号组名会从 URL 路径中省略。因此 admin dashboard 是 `/dashboard`，marketing 根页面是 `/`。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "此布局中 `panel` prop 由什么填充？\napp/layout.tsx\n\n```\nexport default function Layout({ children, panel }) {\n  return <main>{children}<aside>{panel}</aside></main>;\n}\napp/@panel/page.tsx renders <p>Filters</p>\n```",
    "options": [
      "`@panel/page.tsx` 的内容“Filters”，位于 aside 中",
      "根 `page.tsx` 的内容",
      "什么都没有，因为插槽需要客户端组件",
      "应用根目录的 `loading.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "名为 `@panel` 的文件夹成为其父段布局的 `panel` prop。Next.js 会在那里渲染该插槽匹配的页面，与 `children` 并列。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "用户从 `/feed` 软导航到 `/feed/item/9`，然后在新标签页硬加载 `/feed/item/9`。有何不同？\napp/feed/(.)item/[id]/page.tsx renders a <dialog> overlay",
    "options": [
      "两种情况总是显示完全相同的完整页面",
      "软导航在 feed 上方打开拦截对话框，而硬加载渲染规范 item 页面",
      "硬加载显示对话框，软导航替换 feed",
      "两种导航都不匹配该 URL"
    ],
    "correctIndex": 1,
    "explanation": "拦截路由适用于从匹配上下文到达目标的客户端转换。直接加载没有 feed 上下文，因此 Next.js 渲染真实的 item 路由，而不是覆盖层。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "这个链接指向哪个 URL？\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href={{ pathname: \"/docs/[slug]\", query: { slug: \"intro\" } }}>Intro</Link>;\n}\n```",
    "options": [
      "`/docs/intro?slug=intro`",
      "`/docs/[slug]?slug=intro`",
      "`/docs/intro`",
      "`/`，因为动态 href 不受支持"
    ],
    "correctIndex": 2,
    "explanation": "对于动态 pathname，Next.js 会把与方括号段匹配的查询值替换进路径。若有剩余查询条目，会以搜索参数形式附加。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "点击这个按钮会发生什么？\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Back() {\n  const router = useRouter();\n  return <button onClick={() => router.back()}>Back</button>;\n}\n```",
    "options": [
      "导航到 `/`",
      "为当前页面新增一条历史记录",
      "仅刷新服务器数据",
      "移动到浏览器历史中的前一条记录（如果有）"
    ],
    "correctIndex": 3,
    "explanation": "`router.back()` 委托给浏览器历史栈，在有记录时向后移动。用户直接落在该页面时，它不会凭空制造回退路由。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "带此配置的 `/api/users` 请求到达。它由谁提供，用户看到的 URL 是什么？\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/api/:path*\", destination: \"https://backend.example.com/:path*\" }];\n  }\n};\n```",
    "options": [
      "后端的 `https://backend.example.com/users` 在内部提供它，而浏览器 URL 仍为 `/api/users`",
      "浏览器被重定向到后端域名",
      "Next.js 返回自己的 404 页面",
      "请求因目标必须为本地而被拒绝"
    ],
    "correctIndex": 0,
    "explanation": "重写会把匹配路径代理到目标，而不改变浏览器 URL。通配段会被转发进目标路径。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "计数从哪里来，在哪里显示？\napp/page.tsx\n\n```\nexport default async function Page() {\n  const total = await db.count(\"orders\");\n  return <Badge total={total} />;\n}\napp/badge.tsx\n\"use client\"\nexport default function Badge({ total }) { return <p>{total}</p>; }\n```",
    "options": [
      "浏览器在显示徽标前直接查询数据库",
      "服务器查询数据库并把可序列化的数字传给客户端徽标",
      "徽标永远只在服务器渲染",
      "计数默认存入 cookie"
    ],
    "correctIndex": 1,
    "explanation": "Server Component 页面在服务器上等待数据库，并把普通数字跨边界传过去。客户端徽标随后用该值渲染并水合。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "生产构建中此文件有什么问题？\napp/widget.tsx\n\n```\n\"use client\"\nimport { querySecret } from \"./db\";\nexport default function Widget() { return <p>{querySecret()}</p>; }\n```",
    "options": [
      "没有问题；客户端组件可以安全导入数据库模块",
      "该 widget 会自动成为 Server Component",
      "客户端代码包会试图包含仅服务器的数据库代码，Next.js 会拒绝它或将其泄漏到客户端",
      "仅 CSS 停止工作"
    ],
    "correctIndex": 2,
    "explanation": "Client Component 导入的一切，包括传递性地导入的仅服务器模块，都会为浏览器打包。在那里导入数据库客户端破坏了边界，并置机密于险境。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "这两个独立请求如何运行？\n\n```\nasync function getUser() { return fetch(\"https://api.example.com/me\").then(r => r.json()); }\nasync function getPosts() { return fetch(\"https://api.example.com/posts\").then(r => r.json()); }\nexport default async function Page() {\n  const user = await getUser();\n  const posts = await getPosts();\n  return <p>{user.name} {posts.length}</p>;\n}\n```",
    "options": [
      "自动并行",
      "仅在水合后于客户端运行",
      "从 Data Cache 运行，没有任何请求",
      "顺序瀑布式运行，因为第二次 await 在第一次解析后才启动"
    ],
    "correctIndex": 3,
    "explanation": "在调用 `getPosts()` 前等待 `getUser()` 会使两个独立请求串行化。先启动两个 promise 再一起等待即可并发运行它们。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "performance"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "在一次生产请求序列中，两个 Server Components 以这种方式请求同一 URL。第二次请求时会发生什么？\n\n```\nawait fetch(\"https://api.example.com/config\", { cache: \"force-cache\" })\n```",
    "options": [
      "复用已缓存的 Data Cache 响应，不再发出网络请求",
      "每次都强制发出浏览器请求",
      "该请求在生产环境总是抛错",
      "Next.js 附加一个破坏缓存的查询参数"
    ],
    "correctIndex": 0,
    "explanation": "`force-cache` 将响应存入以 URL 和选项为键的 Data Cache。后续相同请求可由该缓存提供，直到重新验证移除该条目。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "此 action 保存产品后，带标签的产品列表何时刷新？\n\n```\n\"use server\"\nimport { revalidateTag } from \"next/cache\";\nexport async function saveProduct() {\n  await db.updateProduct();\n  revalidateTag(\"products\");\n}\n// fetch for products uses next: { tags: [\"products\"] }\n```",
    "options": [
      "仅在下次部署后",
      "标记为 `products` 的条目被失效，因此下一次请求会重新获取它们",
      "浏览器必须对每个客户端硬刷新",
      "该标签也会从其他所有路由上移除"
    ],
    "correctIndex": 1,
    "explanation": "`revalidateTag(\"products\")` 会清除带该标签的 Data Cache 条目。下一次匹配的请求会回到源站获取数据并重新填充缓存。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "此路由的 `next build` 完成时存在哪些页面？\napp/categories/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"shoes\" }, { name: \"hats\" }];\n}\nexport default function Page() { return <p>Category</p>; }\n```",
    "options": [
      "没有页面；参数必须仅来自 URL",
      "仅 `/categories`",
      "`/categories/shoes` 和 `/categories/hats` 被预渲染",
      "数据库中的每个类别，无论是否列出"
    ],
    "correctIndex": 2,
    "explanation": "`generateStaticParams` 在构建时枚举动态段的具体路径。Next.js 精确预渲染返回的组合，其他路径除非受限制则按需构建。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "页面渲染 `{Date.now()}` 并导出 `revalidate = 10`。访问者在 t=11 到达，重新生成后另一位访问者到达。他们分别看到什么？\n\n```\nexport const revalidate = 10;\nexport default function Page() { return <p>{Date.now()}</p>; }\n```",
    "options": [
      "两者都等待重建并看到相同的时间",
      "两者都看到 500 错误",
      "第一位恰好看到 t=11，第二位看不到页面",
      "t=11 的访问者看到过期的缓存时间，后续访问者看到重新生成的时间"
    ],
    "correctIndex": 3,
    "explanation": "间隔过期后，ISR 提供过期缓存页面，同时在后台重新生成。该次重新生成后的下一次请求会收到新的时间戳。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "访问者对此页面首先看到什么？\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Reports</h1><Suspense fallback={<p>Crunching numbers…</p>}><SlowChart /></Suspense></main>;\n}\n```",
    "options": [
      "标题加“Crunching numbers…”，同时图表流式进入",
      "图表完成前的一片空白",
      "只有图表，没有标题",
      "错误页面，因为 Suspense 需要客户端组件"
    ],
    "correctIndex": 0,
    "explanation": "包含标题的外壳立即可用，未解析的图表由其回退替代。流式传输随后换入图表，而无需重发标题。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "携带 `x-region: eu-west` 的请求对 `GET /api/region` 返回什么？\napp/api/region/route.ts\n\n```\nexport const runtime = \"edge\";\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ region: h.get(\"x-region\") });\n}\n```",
    "options": [
      "文件系统错误，因为 edge 没有请求头",
      "`{ \"region\": \"eu-west\" }`，使用 edge 可用的 Web 标准 API",
      "总是 `{ \"region\": null }`，因为请求头仅限 Node.js",
      "React 渲染的 HTML 页面"
    ],
    "correctIndex": 1,
    "explanation": "Edge Runtime 支持 `headers()` 和 Web 标准请求处理，因此处理函数可以读取转发头并返回 JSON。edge 限制删掉的是仅限 Node.js 的模块。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "headers"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "带 JSON `{\"title\":\"Hi\"}` 的 `POST /api/notes` 产生什么响应？\napp/api/notes/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json({ title: body.title }, { status: 201 });\n}\n```",
    "options": [
      "为该笔记渲染的 React 页面",
      "重定向到 `/`",
      "HTTP 201，JSON 为 `{ \"title\": \"Hi\" }`",
      "HTTP 200，纯文本为请求 URL"
    ],
    "correctIndex": 2,
    "explanation": "导出的 `POST` 处理函数解析 JSON 正文，并以状态码 201 通过 `Response.json` 返回它。Route Handlers 直接返回 HTTP 响应，不返回 JSX。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "`GET /api/users/7` 从这个 Pages Router 处理函数得到什么？\npages/api/users/[id].ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```",
    "options": [
      "`{ \"id\": \"users\" }`",
      "`{ \"id\": undefined }`",
      "HTML 404 页面",
      "`{ \"id\": \"7\" }`"
    ],
    "correctIndex": 3,
    "explanation": "动态 `[id]` 段被合并进 `req.query`，因此处理函数以状态码 200 将 `\"7\"` 作为 JSON 回传。Pages API 处理函数使用 `(req, res)` 签名。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "客户端按钮调用 `saveName` 时，它在哪里以及如何运行？\n\n```\n// app/actions.ts\n\"use server\"\nexport async function saveName(name) { return { saved: name }; }\n// app/button.tsx\n\"use client\"\nimport { saveName } from \"./actions\";\n<button onClick={async () => { await saveName(\"Ada\"); }}>\n```",
    "options": [
      "在服务器上以类似 POST 的调用执行，向调用方返回 `{ saved: \"Ada\" }`",
      "完全在浏览器中运行，包括函数体",
      "仅在 `next build` 期间运行",
      "以静态页面渲染运行"
    ],
    "correctIndex": 0,
    "explanation": "把 `\"use server\"` 模块导入 Client Component 会创建一个可调用引用；函数体仍在服务器上执行。其返回值被序列化回客户端。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Proxy 如此添加请求头。同一次请求中下游服务器代码能读到什么？\n\n```\nconst h = new Headers(request.headers);\nh.set(\"x-forwarded-role\", \"admin\");\nreturn NextResponse.next({ request: { headers: h } });\n```",
    "options": [
      "什么都读不到；请求头在 Proxy 后被丢弃",
      "服务器代码通过 `headers()` 读到 `x-forwarded-role: admin` 请求头",
      "仅浏览器设置的 cookie",
      "原始 URL 路径存入 cookie 中"
    ],
    "correctIndex": 1,
    "explanation": "通过 `NextResponse.next({ request: { headers } })` 转发修改后的请求头，会使页面和 Route Handlers 能看到它们。这是从 Proxy 向应用传递身份的常用方式。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "此表单有两个同名 `tag` 且都已勾选的框。action 对它们收到什么？\n\n```\nasync function create(formData) {\n  \"use server\";\n  const tags = formData.getAll(\"tag\");\n  await save(tags);\n}\n<form action={create}>\n  <input type=\"checkbox\" name=\"tag\" value=\"react\" defaultChecked />\n  <input type=\"checkbox\" name=\"tag\" value=\"next\" defaultChecked />\n</form>\n```",
    "options": [
      "仅字符串 `reactnext`",
      "单个 `File` 对象",
      "来自 `getAll(\"tag\")` 的 `[\"react\", \"next\"]`",
      "空数组，因为复选框是客户端状态"
    ],
    "correctIndex": 2,
    "explanation": "同名字段会提交重复记录，`getAll` 按顺序收集它们。因此 action 会保存两个已勾选的标签值。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "此 Route Handler 响应之后，`session` cookie 出现在哪里？\n\n```\nimport { cookies } from \"next/headers\";\nexport async function POST() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n  return Response.json({ ok: true });\n}\n```",
    "options": [
      "出现在 `document.cookie` 中供 JavaScript 读取",
      "出现在 JSON 响应正文中",
      "仅出现在同一响应的请求头中",
      "出现在发送给浏览器的 `Set-Cookie` 响应头中"
    ],
    "correctIndex": 3,
    "explanation": "在 Route Handler 中设置 cookie 会使 Next.js 在响应上发出 `Set-Cookie`。因为它是 `httpOnly`，浏览器 JavaScript 无法读取其值，尽管浏览器会存储并发送它。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "客户端发送 `user-agent: TestBot/1.0` 时，此处理函数报告什么？\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const ua = (await headers()).get(\"user-agent\");\n  return Response.json({ ua });\n}\n```",
    "options": [
      "`{ \"ua\": \"TestBot/1.0\" }`",
      "`{ \"ua\": null }`，因为 user-agent 被剥离",
      "该路由的页面 HTML",
      "404，因为 Route Handlers 无法读取请求头"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` 向 Route Handlers 公开传入请求头，包括 `user-agent`。处理函数将该值以 JSON 回传。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "在此布局下，标题为“Shoes”的子页面渲染什么 `<title>`？\n\n```\nexport const metadata = { title: { default: \"Shop\", template: \"%s — Shop\" } };\nexport default function Layout({ children }) { return children; }\n```",
    "options": [
      "`Shop`",
      "`Shoes — Shop`",
      "`Shoes`，永远没有后缀",
      "字面的 `%s — Shop`"
    ],
    "correctIndex": 1,
    "explanation": "父级模板把子标题插入 `%s` 处，产生 `Shoes — Shop`。`default` 值仅在子段没有自己的标题时适用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "在 390px 宽手机上，这个 `sizes` 值对全宽 hero 图片偏好哪个候选图？\n\n```\n<Image src=\"/hero.png\" alt=\"Hero\" fill sizes=\"(max-width: 600px) 100vw, 400px\" />\n```",
    "options": [
      "始终用最大的原始图，在每种设备上都如此",
      "仅 400px 候选图，即使在手机上也如此",
      "小屏幕上按全视口宽度尺寸选择的候选图",
      "没有响应式候选图；fill 禁用优化"
    ],
    "correctIndex": 2,
    "explanation": "`sizes` 告诉浏览器图片在每个断点下会渲染多宽。在手机上媒体条件匹配 `100vw`，因此合适的候选图是按视口宽度选择的，而不是桌面端的 400px 尺寸。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "此布局渲染后，CSS 中 `var(--font-brand)` 解析为什么？\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", variable: \"--font-brand\" });\nexport default function Layout({ children }) {\n  return <html className={brand.variable}><body>{children}</body></html>;\n}\n```",
    "options": [
      "字面文本 `Brand.woff2`",
      "从 `globals.css` 导入的颜色",
      "JavaScript 运行前为空值",
      "通过变量供 CSS 使用的 Brand 生成字体族"
    ],
    "correctIndex": 3,
    "explanation": "`variable` 选项把生成字体族赋给定义该 CSS 变量的 HTML 类。样式随后可在该元素下任意位置使用 `font-family: var(--font-brand)`。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "此脚本相对于页面可交互时间何时加载？\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/analytics.js\" strategy=\"afterInteractive\" />;\n}\n```",
    "options": [
      "水合之后，不阻塞首次绘制",
      "任何 HTML 发送之前，在 `<head>` 阻塞解析的位置",
      "仅当 window `load` 事件触发且主线程空闲时",
      "从不；`afterInteractive` 无效"
    ],
    "correctIndex": 0,
    "explanation": "`afterInteractive` 在页面水合后加载脚本，因此不会阻塞初始渲染。这适合首次绘制不需要的分析脚本和 widget。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "此 App Router 项目中什么启用了 `className=\"flex p-4\"` 这类 Tailwind 工具类？\n\n```\n// app/globals.css\n@import \"tailwindcss\";\n// app/layout.tsx\nimport \"./globals.css\";\n```",
    "options": [
      "`next/script` 组件",
      "在根布局的全局 CSS 中一次性导入 Tailwind 样式表，并由构建处理",
      "把类加到 `public/tailwind.js` 中",
      "在每个组件内部单独导入 Tailwind"
    ],
    "correctIndex": 1,
    "explanation": "在根布局中导入的全局 CSS 适用于整个应用。`globals.css` 中的 Tailwind 导入在构建时处理，使其工具类可以按名称在组件中使用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "这个 dashboard 页面渲染时抛错。用户看到什么，`/about` 会怎样？\n\n```\n// app/dashboard/error.tsx\n\"use client\"\nexport default function Error() { return <p>Dashboard failed</p>; }\n// app/dashboard/page.tsx throws new Error(\"boom\")\n```",
    "options": [
      "整个应用显示空白屏",
      "`/about` 也显示“Dashboard failed”",
      "dashboard 段显示“Dashboard failed”，无关路由正常渲染",
      "Next.js 静默渲染空 dashboard"
    ],
    "correctIndex": 2,
    "explanation": "`error.tsx` 是作用域限于其段的客户端错误边界。导航到该段之外的兄弟路由不受影响。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "此页面等待数据时，`/feed` 显示什么？\n\n```\n// app/feed/loading.tsx\nexport default function Loading() { return <p>Loading feed…</p>; }\n// app/feed/page.tsx\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
    "options": [
      "数据到达前的一片空白文档",
      "根布局的错误页面",
      "前一页面冻结且没有任何反馈",
      "页面解析时 feed 段中显示“Loading feed…”"
    ],
    "correctIndex": 3,
    "explanation": "`loading.tsx` 用 Suspense 边界包裹该段，因此导航会立即显示其界面。它周围的共享布局保持挂载且可交互。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "`/products/missing` 渲染什么？\n\n```\n// app/products/[id]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/products/[id]/not-found.tsx renders <p>No such product</p>\n```",
    "options": [
      "最近 `not-found.tsx` 的“No such product”，状态码 404",
      "状态为 200 的成功页面，标题为空",
      "dashboard 错误边界",
      "浏览器自动跟随的重定向到 `/products`"
    ],
    "correctIndex": 0,
    "explanation": "调用 `notFound()` 会抛出特殊的未找到信号，以 404 状态渲染最近的 `not-found.tsx`。该作用域文件胜过应用层文件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "针对 `npm run start` 运行时，这个 Playwright 测试断言什么？\n\n```\nimport { test, expect } from \"@playwright/test\";\ntest(\"home title\", async ({ page }) => {\n  await page.goto(\"/\");\n  await expect(page).toHaveTitle(/Shop/);\n});\n```",
    "options": [
      "构建中没有 TypeScript 错误",
      "主页文档标题与 /Shop/ 匹配",
      "Server Action 返回 JSON",
      "每张图片都有宽和高"
    ],
    "correctIndex": 1,
    "explanation": "Playwright 驱动真实浏览器，导航到已提供的生产页面，并断言其标题。测试要到达页面，Web 服务器必须运行在配置的基准 URL 上。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "使用 `output: \"standalone\"` 时，哪个命令在容器中提供生成的 `server.js`？\n\n```\n// Dockerfile excerpt\nCOPY .next/standalone ./\nCMD [\"node\", \"server.js\"]\n```",
    "options": [
      "不带任何服务器的 `next export`",
      "生产模式的 `npm run dev`",
      "来自 standalone 输出文件夹的 `node server.js`",
      "每次容器启动时的 `next build`"
    ],
    "correctIndex": 2,
    "explanation": "Standalone 输出产生自包含的 `server.js` 及追踪到的依赖。容器运行那个 Node 入口，而不是对完整项目调用 `next start`。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "这张 hero 图片为什么用 `priority`？\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={1200} height={600} priority />;\n}\n```",
    "options": [
      "它把该图片变成 Client Component",
      "它禁用响应式调整大小",
      "它把 PNG 转换为字体",
      "它预加载最可能的最大内容绘制图片，而不是懒加载它"
    ],
    "correctIndex": 3,
    "explanation": "`priority` 会预加载该图片并将其排除在懒加载之外，从而改善首屏媒体的最大内容绘制。它应仅用于那张第一屏 hero 图，而不是每张图片。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "`npm run build` 之后，这个命令做什么？\n\n```\n{ \"scripts\": { \"start\": \"next start -p 4000\" } }\n```",
    "options": [
      "在 4000 端口启动生产服务器",
      "启动带热重载的开发服务器",
      "把项目重新构建到 `out/`",
      "运行测试套件"
    ],
    "correctIndex": 0,
    "explanation": "`next start -p 4000` 提供已有的生产构建，此处在 4000 端口。它预计 `next build` 已先产生 `.next` 输出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "以下文件哪个创建了公开路由？\n- src/components/SearchBox.tsx\n- src/app/search/page.tsx\n- src/lib/format.ts\n- public/banner.png",
    "options": [
      "`src/components/SearchBox.tsx`",
      "`src/app/search/page.tsx`，提供 `/search`",
      "`public/banner.png`，提供 `/search`",
      "它们中没有一个创建路由"
    ],
    "correctIndex": 1,
    "explanation": "只有 `app` 内部的 `page` 文件定义路由；组件、库和公共资源都是支持文件。banner 在 `/banner.png` 提供，而不是作为页面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "计数器位于 `app/shop/template.tsx`。从 `/shop/shoes` 导航到 `/shop/hats` 时计数会发生什么？\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Template({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}{n}</div>;\n}\n```",
    "options": [
      "保留其值，像布局一样",
      "存入 URL 查询字符串",
      "重置为 0，因为模板在导航时重新挂载",
      "每次导航自动递增"
    ],
    "correctIndex": 2,
    "explanation": "模板每次导航到子段都会创建新组件实例，因此其本地状态重置。相比之下，布局在兄弟导航之间保留状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "这个 Pages Router 项目中哪个文件能给 `<html>` 添加 `lang=\"en\"` 属性？\npages/_app.tsx wraps every page\npages/_document.tsx extends ServerDocument methods such as getInitialProps",
    "options": [
      "`pages/_app.tsx`，因为它包裹页面",
      "任何页面组件都可通过 `useEffect` 添加",
      "App Router 中自动合并的布局",
      "`pages/_document.tsx`，它控制服务器文档"
    ],
    "correctIndex": 3,
    "explanation": "`_document` 是唯一被允许在服务器上自定义初始 `<html>` 和 `<body>` 的 Pages Router 文件。`_app` 则在那个文档内部组合页面组件。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "使用此配置时，`GET /old/guide` 收到什么状态和位置？\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old/:path*\", destination: \"/new/:path*\", permanent: true }];\n  }\n};\n```",
    "options": [
      "308 重定向到 `/new/guide`",
      "200 重写，原样提供 `/old/guide`",
      "307 重定向到 `/`",
      "来自未找到页面的 404"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` 发送可缓存的 308，`:path*` 通配将 `guide` 从源带到目标。浏览器随后请求新 URL。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "App Router 的渲染模型建立在哪些 React 能力之上？",
    "options": [
      "仅类组件和 `componentDidMount`",
      "Server Components、Server Actions，以及带 Suspense 的流式传输",
      "通过引用操作文档 DOM",
      "仅 Pages Router `_app` 的服务器端渲染"
    ],
    "correctIndex": 1,
    "explanation": "App Router 建立在服务器渲染的 React 特性之上：Server Components、Server Actions 和基于 Suspense 的流式传输。Client Components 在该模型内部的显式边界处加入。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "`instrumentation.ts` 在 Next.js 服务器启动时有什么用途？",
    "options": [
      "定义根布局",
      "存储公共资源",
      "在服务器启动时注册监控或遥测，如 OpenTelemetry",
      "取代 `next.config.js`"
    ],
    "correctIndex": 2,
    "explanation": "instrumentation 钩子在服务器实例启动时运行一次，是初始化 OpenTelemetry、错误报告或其他可观测性集成的地方。它不定义路由或配置。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "哪些特性是 App Router 文件约定所特有、而非 Pages Router 的？",
    "options": [
      "基于文件的 `<Link>` 导航",
      "从 `public` 提供静态文件",
      "`getStaticProps` 数据请求",
      "由 `@slot` 和 `(.)` 文件夹定义的并行路由与拦截路由"
    ],
    "correctIndex": 3,
    "explanation": "插槽和拦截文件夹是 App Router 约定，由多棵路由树组合出布局。Pages Router 没有这两种约定。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "`getServerSideProps` 在 Pages Router 中何时运行？",
    "options": [
      "在服务器上每次请求时运行，并把新的 props 传给页面",
      "仅在构建时运行一次",
      "仅在水合后的浏览器中运行",
      "仅在 API 路由内部运行"
    ],
    "correctIndex": 0,
    "explanation": "`getServerSideProps` 按请求执行，并将其返回的 props 序列化进页面。它使页面放弃静态优化，转而使用请求时数据。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "`next.config.js` 可以采取哪些形式？",
    "options": [
      "仅由浏览器解析的 JSON 文件",
      "JavaScript 或 TypeScript 配置模块，包括返回配置对象的异步函数",
      "仅环境变量",
      "带配置注释的 CSS 文件"
    ],
    "correctIndex": 1,
    "explanation": "配置是一个 Node 模块，可以直接导出对象，也可以导出计算它的异步函数。这种灵活性使它能在启动时读取环境变量。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "生产构建中 `compiler: { removeConsole: { exclude: ['error'] } }` 做什么？",
    "options": [
      "从代码包中移除 React",
      "把每个 console 调用记录到文件",
      "在编译期间剥除 `console.error` 之外的 console 调用",
      "禁用所有错误处理"
    ],
    "correctIndex": 2,
    "explanation": "该编译器选项使用构建时转换从生产输出中删除符合条件的 `console.*` 调用，同时保留被排除的类别。它是编译器设置，不是运行时日志记录器。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "performance"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "为什么 `NEXT_PUBLIC_` 值不是已部署客户端代码包的运行时开关？",
    "options": [
      "因为浏览器会删除未知变量",
      "因为公共变量在静止时加密",
      "因为只有中间件读取它们",
      "因为 Next.js 在构建时把它们内联，改变它们需重新构建才能进入那个代码包"
    ],
    "correctIndex": 3,
    "explanation": "公共值在构建代码包时被替换进客户端代码。单独改变运行时环境无法重写已经送达浏览器的代码。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "`typescript.ignoreBuildErrors: true` 带来什么风险？",
    "options": [
      "类型错误不再让 `next build` 失败，因此错误类型可能被无声带到线上",
      "从项目中移除 TypeScript",
      "每个页面都变为动态",
      "运行时错误变得不可能"
    ],
    "correctIndex": 0,
    "explanation": "忽略构建错误只抑制构建时的信号；底层类型不匹配仍留在源码里。它应是临时逃生口，而不是永久设置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "与手写路由器配置相比，App Router 路由表如何定义？",
    "options": [
      "由 `next.config.js` 中的路径字符串数组定义",
      "由 `app` 下的文件夹与特殊文件层级定义",
      "由客户端路由对象中的条目定义",
      "由 CSS 模块的名称定义"
    ],
    "correctIndex": 1,
    "explanation": "`app` 下的文件夹、动态段、路由组和特殊文件构成路由树。没有中央 routes 数组需要保持同步。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "布局可以是获取共享数据的 async Server Component 吗？",
    "options": [
      "不能；布局必须是同步的",
      "不能；只有页面可以请求数据",
      "可以；布局可以等待服务器数据并传给嵌套的服务器或客户端子级",
      "仅能通过 `getServerSideProps`"
    ],
    "correctIndex": 2,
    "explanation": "布局默认在服务器渲染，可以是 `async`，因此能为其子树一次性加载会话或导航数据。子级仍通过 props 到达。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "在当前 Next.js 版本中，Route Handlers 如何接收动态段值？",
    "options": [
      "作为 React 组件的 props",
      "从 Pages 风格请求上的 `req.query`",
      "仅从 URL 字符串，没有 API",
      "作为第二个 `context` 参数，其中 `params` 是要等待的 Promise"
    ],
    "correctIndex": 3,
    "explanation": "形如 `GET(request, context)` 的处理函数在当前版本中接收作为 Promise 的 `context.params`。等待它即可得到该请求的段值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "route-handlers"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "对于使用可选 catch-all `[[...slug]]` 的 `/docs`，`params.slug` 是什么？",
    "options": [
      "`undefined`，因为没有捕获任何段",
      "总是空字符串",
      "数组 `[\"docs\"]`",
      "`null` 并伴随重定向"
    ],
    "correctIndex": 0,
    "explanation": "可选 catch-all 匹配没有捕获段的父路径，使 `slug` 为 undefined。代码必须处理这种情况，而不能假定数组存在。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "项目为什么要给不同路由组不同的根布局？",
    "options": [
      "为了复制同一个主页",
      "为了在不同的 URL 树上提供不同的文档外壳，如营销站和已登录的应用",
      "为了禁用 App Router",
      "为了让组名出现在 URL 中"
    ],
    "correctIndex": 1,
    "explanation": "顶层路由组中的每个根布局都为该组下的路由提供自己的 `<html>` 和 `<body>`。组名本身仍不出现在 URL 中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "并行路由插槽相互独立意味着什么？",
    "options": [
      "它们共用同一个 `page.tsx` 文件",
      "它们必须一起导航",
      "每个插槽可以独立于其他插槽匹配、加载并显示其回退",
      "它们只在客户端渲染"
    ],
    "correctIndex": 2,
    "explanation": "插槽是各自有匹配和回退的独立子树，因此一个插槽可以更新，而另一个保留其内容。布局负责组合各结果。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "app-router"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "从深层嵌套文件夹出发，哪个拦截前缀能到达应用根目录的段？",
    "options": [
      "`(.)`",
      "`(..)`",
      "仅 `(..;..)`",
      "`(...)`"
    ],
    "correctIndex": 3,
    "explanation": "三点组无论嵌套多深都解析到根段，而一点和两点组分别上行一级或两级。这使该约定在深层树中可预测。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "生产环境 `Link` 指向静态路由时，默认预取行为是什么？",
    "options": [
      "当链接进入视口时预取",
      "从不预取",
      "下载整个站点",
      "仅在点击后预取"
    ],
    "correctIndex": 0,
    "explanation": "在生产环境中，`Link` 会在静态路由接近视口时预取，使导航感觉即时。动态路由默认仅预取其共享/加载部分，除非另行配置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "为什么在静态生成的页面中 `useSearchParams` 应包裹在 Suspense 边界内？",
    "options": [
      "为了启用 Edge Runtime",
      "因为搜索参数否则会使页面退出静态预渲染、转入客户端渲染",
      "因为它返回 Promise",
      "因为它只能在 Route Handlers 中运行"
    ],
    "correctIndex": 1,
    "explanation": "在预渲染期间于客户端读取搜索参数会迫使整个边界发生客户端退出。Suspense 边界把这种退出限制在需要该值的组件内。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "`beforeFiles`、`afterFiles`、`fallback` 等重写阶段控制什么？",
    "options": [
      "样式表加载顺序",
      "下载哪些字体",
      "相对于文件系统页面和动态路由检查重写的时机",
      "图片如何压缩"
    ],
    "correctIndex": 2,
    "explanation": "`beforeFiles` 重写在页面之前运行，`afterFiles` 在文件系统检查之后、动态路由之前运行，`fallback` 最后运行。阶段决定真实页面还是重写胜出。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "routing"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Server Component 是 async 函数带来什么优势？",
    "options": [
      "它可以用 React 钩子来请求数据",
      "它可以在浏览器中用 `await` 运行",
      "它会自动成为 Client Component",
      "它可以在服务器渲染期间直接等待数据"
    ],
    "correctIndex": 3,
    "explanation": "Async Server Components 可以内联等待请求或数据库调用，并用解析后的数据渲染。那些服务器工作不需要客户端请求副作用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "初始服务器响应期间，Client Component 会发生什么？",
    "options": [
      "它在服务器上预渲染为 HTML，随后在浏览器中水合",
      "被完全跳过，直到被点击",
      "总是在 Web worker 中运行",
      "被转换为 Server Action"
    ],
    "correctIndex": 0,
    "explanation": "Client Components 参与 SSR，在服务器上生成初始 HTML，随后由 React 水合以获得交互性。等待浏览器的是交互性，而不是渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "React 的 `cache()` 对一次服务器渲染中反复调用的函数做什么？",
    "options": [
      "存入 localStorage",
      "按请求记忆结果，使相同调用共用一次执行",
      "永久缓存在 Data Cache 中",
      "把它移到客户端"
    ],
    "correctIndex": 1,
    "explanation": "React `cache()` 在单次请求渲染期间对相同参数的调用去重。它不像 Data Cache 那样跨请求持久化响应。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Full Route Cache 为静态路由存储什么？",
    "options": [
      "仅原始数据库表",
      "仅客户端 cookie",
      "已渲染的 RSC 载荷和 HTML，使路由无需重新渲染即可提供",
      "每个组件的 source map"
    ],
    "correctIndex": 2,
    "explanation": "已预渲染的静态路由把渲染输出保存在 Full Route Cache 以及服务器/CDN 上。替换该已存响应的是重新部署或重新验证。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "用动态模板调用 `revalidatePath('/blog/[slug]', 'page')` 会发生什么？",
    "options": [
      "删除 blog 文件夹",
      "重定向每个 blog URL",
      "清除浏览器历史",
      "失效与该动态路由模式匹配的缓存页面"
    ],
    "correctIndex": 3,
    "explanation": "传入带类型的路由模式会重新验证该模式生成的页面，而不是一个字面 URL。一个字面路径只针对那一个页面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "以下哪项会使路由默认动态渲染而不是静态渲染？",
    "options": [
      "使用 `headers()`、`cookies()` 或未缓存的 `fetch` 等请求时 API",
      "导出 `metadata` 对象",
      "使用嵌套布局",
      "添加 `loading.tsx` 文件"
    ],
    "correctIndex": 0,
    "explanation": "依赖请求的 API 会使路由进入动态渲染，因为它们的值因访问者而异。仅元数据、布局和加载文件不会强制按请求渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "data-fetching"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "如何按需（而非仅按时间）触发 ISR？",
    "options": [
      "重启浏览器",
      "数据变化时调用 `revalidatePath` 或 `revalidateTag`，使下一次请求重新生成",
      "删除 `node_modules`",
      "更改 favicon"
    ],
    "correctIndex": 1,
    "explanation": "按需重新验证从应用代码清除特定缓存条目。随后请求会重新生成那些页面，其他静态页面仍保持缓存。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "为什么在缓慢组件附近放置 Suspense 边界能改善流式传输？",
    "options": [
      "它改为在客户端加载那个组件",
      "它禁用整页缓存",
      "只有缓慢的子树在其回退后等待，周围内容立即流式进入",
      "它把该组件转换为 Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "边界位置控制波及范围：缓慢组件周围的边界让其外部的一切先渲染并刷出。页面根部的边界会拖住整个段。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "在 Edge Runtime 上运行路由有什么权衡？",
    "options": [
      "路由仅成为静态 HTML",
      "每次请求都要付完整服务器启动的代价",
      "浏览器必须安装 Node.js",
      "靠近用户的低延迟，代价是受限的 Web 标准 API 面"
    ],
    "correctIndex": 3,
    "explanation": "Edge 隔离环境启动得靠近用户且扩展快，但它们省去了 Node.js 的大部分。需要文件系统或原生模块的工作应放在 Node 运行时。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "默认情况下哪些 Route Handler 响应可做静态缓存？",
    "options": [
      "没有动态函数或请求数据的 `GET`，可预渲染并缓存",
      "创建记录的 `POST`",
      "每次请求都读取 cookie 的处理函数",
      "返回 `Set-Cookie` 头的处理函数"
    ],
    "correctIndex": 0,
    "explanation": "没有动态 API 的可缓存 `GET` 处理函数可以像静态路由一样处理。变更方法和依赖请求的读取会退出，因为它们的响应各不相同。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Pages Router API 路由在形态上与 App Router Route Handler 有何不同？",
    "options": [
      "两者都用命名方法导出",
      "Pages API 路由使用单个默认 `(req, res)` 处理函数，并按 `req.method` 分支",
      "Pages API 路由渲染 JSX",
      "Route Handlers 使用 `res.status().json()`"
    ],
    "correctIndex": 1,
    "explanation": "Pages API 文件导出单个默认处理函数，接收 Node 风格的请求和响应对象。App Router 处理函数改为按方法导出函数，返回 Web 响应。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Server Action 返回给客户端调用方的值必须满足什么条件？",
    "options": [
      "它们必须是 React 元素",
      "它们必须是函数",
      "它们必须能跨服务器-客户端边界序列化",
      "它们必须先存入 cookie"
    ],
    "correctIndex": 2,
    "explanation": "Server Action 结果经由 HTTP 传到客户端，因此只有可序列化的值能跨越。类实例、函数和其他不可序列化对象会被拒绝。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Proxy 能在请求到达路由前对它做什么？",
    "options": [
      "在浏览器中运行 React 副作用",
      "编译 TypeScript",
      "渲染根布局",
      "重定向、重写，或为下游代码设置请求头和响应头"
    ],
    "correctIndex": 3,
    "explanation": "Proxy 足够早地拦截请求，因而可以重定向、重写到另一路径，或转发修改后的请求头。页面和处理函数随后看到 Proxy 选择传递的请求。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "在 React/Next.js 服务器 action 表单中，为什么推荐带 `defaultValue` 的非受控输入？",
    "options": [
      "它们的初始值无需客户端状态管道即可提交",
      "它们禁用校验",
      "它们只在客户端渲染",
      "它们把值存入 URL"
    ],
    "correctIndex": 0,
    "explanation": "非受控输入让浏览器持有字段值并以 FormData 提交，这很契合 Server Action 表单。服务器直接读取已提交的条目。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "在 App Router 中哪里可以读取 `cookies().get(...)`？",
    "options": [
      "在 Client Component 中通过替代 `document.cookie` 的方式",
      "在服务器上的 Server Components、Server Functions 和 Route Handlers 中",
      "仅在 `next.config.js` 内部",
      "仅在 CSS 文件中"
    ],
    "correctIndex": 1,
    "explanation": "`next/headers` 的 cookies API 是服务器 API，因此读取发生在服务器渲染或处理期间。浏览器代码会用自己的 cookie 访问方式读取非 `httpOnly` cookie。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "为什么说 `headers()` 返回的对象是只读的？",
    "options": [
      "它被浏览器冻结",
      "它映射一个 CSS 头块",
      "传入请求头可以检查，但不能通过该 API 为响应修改",
      "它在一次渲染后过期"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` 公开到达的请求，因此服务器组件可以读取主机或 `referer` 等值。更改响应头属于 Proxy 或 Route Handler 响应。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "metadata"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "哪个文件约定为某段生成 `opengraph-image` 社交卡片图片？",
    "options": [
      "把 `og.png` 放进 `public` 并手动链接",
      "把它加入 `sitemap.xml`",
      "从 CSS 导出它",
      "把图片如 `opengraph-image.jpg` 放在该段页面旁边"
    ],
    "correctIndex": 3,
    "explanation": "路由旁的特殊图片文件会被自动拾取为该段的 Open Graph 图片。`public` 文件夹提供文件，但不把它们绑定到某段的元数据。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "`next/image` 上的 `placeholder=\"blur\"` 何时需要 `blurDataURL`？",
    "options": [
      "远程图片没有本地生成的占位图时",
      "每个静态导入都要",
      "仅设置 `priority` 时",
      "从不需要；blur 总会自动下载缩略图"
    ],
    "correctIndex": 0,
    "explanation": "模糊占位图需要一个微小的内联值。静态导入的本地图片会自动提供一个，而以字符串给出的远程 URL 需要显式 `blurDataURL`。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "`next/font` 中的 `adjustFontFallback` 如何帮助 Web 性能？",
    "options": [
      "它使子集不再必要",
      "它调整回退字体的尺寸，在 Web 字体加载时减少布局偏移",
      "它把字体嵌入每张图片",
      "它禁用 `display` 选项"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 计算回退度量，使文本在替换前后占据几乎相同空间。这减少了字体替换引起的累积布局偏移。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "App Router 中 `beforeInteractive` 脚本可以放在哪里？",
    "options": [
      "页面正文中的任何位置",
      "仅在 Route Handler 内部",
      "仅在根布局中，因为它必须位于初始 HTML head 区域",
      "仅在 CSS 文件中"
    ],
    "correctIndex": 2,
    "explanation": "`beforeInteractive` 脚本被注入初始 HTML，在 App Router 中限于根布局。放在页面层级太晚，无法保证那个位置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "App Router 中全局样式可以从哪里导入？",
    "options": [
      "仅从 `_app.tsx`",
      "仅从 `pages/index.tsx`",
      "仅通过 `<link>` 标签",
      "从 `app` 下的任意布局、页面或组件，对那部分树生效"
    ],
    "correctIndex": 3,
    "explanation": "与 Pages Router 不同，App Router 允许在 `app` 内的布局、页面和组件中导入全局 CSS。在根布局导入是使样式全站生效的通常方式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "app-router"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "为什么 `global-error.tsx` 必须渲染自己的 `<html>` 和 `<body>`？",
    "options": [
      "根布局本身失败时它取代根布局，因此必须提供文档外壳",
      "它渲染在 iframe 内部",
      "浏览器要求两个 body 元素",
      "它取代 `not-found.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "全局错误边界位于根布局之外，因此那个失效的外壳不可用。回退因此必须自己提供完整的文档结构。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "`loading.tsx` 的即时加载状态在导航期间保留了什么？",
    "options": [
      "覆盖一切的整页重新加载旋转指示",
      "父布局和已加载的周边界面，同时该段待定",
      "前一页面的确切滚动位置且不更新",
      "所有 Server Components 且不重新渲染"
    ],
    "correctIndex": 1,
    "explanation": "自动 Suspense 边界位于共享布局内部，因此导航可立即显示回退，而不卸载布局。只有待定段在等待。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "哪个 `not-found.tsx` 处理完全不匹配任何 App Router 路由的 URL？",
    "options": [
      "最近段的 page",
      "某段的 `error.tsx`",
      "根目录的 `app/not-found.tsx`",
      "`public` 中的文件"
    ],
    "correctIndex": 2,
    "explanation": "未匹配的 App Router URL 以 404 状态渲染根未找到文件。段级文件先处理其自身路由内的 `notFound()` 调用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Next.js 组件的 Jest 或 Vitest 单元/组件测试通常在什么环境运行？",
    "options": [
      "真实的生产 CDN",
      "仅在 `next dev` 内部",
      "Route Handlers 内部",
      "模拟 DOM 如 jsdom 中，没有真实浏览器网络"
    ],
    "correctIndex": 3,
    "explanation": "组件测试渲染进 jsdom 并模拟事件，因而快速且隔离。端到端的浏览器行为仍需要 Playwright 这类浏览器运行器。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Standalone 输出为什么适合 Docker 部署？",
    "options": [
      "它只追踪生产服务器需要的文件，缩小镜像",
      "它移除全部 JavaScript",
      "它把路由转换为静态 HTML",
      "它在浏览器内运行构建"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 把所需文件追踪进 standalone 文件夹，因此容器可以复制那个最小运行时。它避免把源码和开发依赖打进镜像。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "把重量库留在 Server Component 中如何减小客户端代码包？",
    "options": [
      "它在每个页面预加载该库",
      "其代码留在服务器代码包中，永不发给浏览器",
      "它把库压缩进 CSS",
      "它把库移到 `public` 中"
    ],
    "correctIndex": 1,
    "explanation": "仅服务器导入在服务器上执行并打包，因此其字节不会下载到客户端。只有序列化结果跨界到浏览器。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "不添加单独的优化插件，Next.js 提供哪些内置优化？",
    "options": [
      "仅路由",
      "仅 CSS 重置",
      "通过 `next/image`、`next/font` 和 `next/script` 优化图片、字体和脚本",
      "仅测试运行器"
    ],
    "correctIndex": 2,
    "explanation": "框架除了路由和渲染外，还自带图片、字体和脚本的组件级优化。它们与构建管道集成，不需要封装层。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "performance"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Next.js 项目中哪个生成的目录应加入 gitignore？",
    "options": [
      "`app`",
      "`public`",
      "`src`",
      "`.next`，构建输出目录"
    ],
    "correctIndex": 3,
    "explanation": "`.next` 包含由 `next build` 和 `next dev` 重新生成的构建与缓存输出。提交它会在不同机器和部署之间冲突。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "deployment"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "App Router 的 `page.tsx` 可以是 async 函数吗？",
    "options": [
      "可以；它可以在返回 JSX 前等待服务器数据",
      "不可以；页面必须是类组件",
      "不可以；async 页面需要 use client 指令",
      "仅 Route Handlers 可以是 async"
    ],
    "correctIndex": 0,
    "explanation": "页面默认是 Server Components，可以是 async，在渲染前等待请求。添加 use client 指令会把它们移到客户端并改变这种行为。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "哪些 Pages Router API 提供构建时和请求时的数据请求？",
    "options": [
      "`generateStaticParams` 和 `cacheLife`",
      "`getStaticProps`/`getStaticPaths` 用于构建时，`getServerSideProps` 按请求提供",
      "Server Actions 和 `revalidateTag`",
      "`use server` 和 `cookies()`"
    ],
    "correctIndex": 1,
    "explanation": "Pages Router 用 `getStaticProps` 和 `getStaticPaths` 预渲染，用 `getServerSideProps` 提供按请求的 props。App Router 用服务器组件和缓存 API 取代那种模型。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "`next.config.js` 中的 `headers()` 条目配置什么？",
    "options": [
      "CSS 中可读的请求头",
      "浏览器控制台输出",
      "应用到匹配路由的自定义响应头",
      "`<head>` 中字体的顺序"
    ],
    "correctIndex": 2,
    "explanation": "配置 `headers()` 返回 source/key/value 规则，Next.js 把它们应用到匹配的响应。它们是响应头，与 `headers()` 读取的请求头不同。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "headers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "运行该命令对开发机改变了什么？\nTerminal: npx next telemetry disable",
    "options": [
      "禁用 React Strict Mode",
      "移除 `node_modules`",
      "停止开发服务器",
      "使这台机器退出匿名 Next.js 遥测收集"
    ],
    "correctIndex": 3,
    "explanation": "telemetry 子命令控制本地安装的 Next.js 匿名使用数据收集。它不影响应用代码、构建输出或运行中的服务器。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "`/favicon.ico` 请求到达且此文件存在。它如何提供？\nProject: src/app/favicon.ico",
    "options": [
      "由 `app` 目录约定自动作为应用图标提供",
      "仅当每个页面都链接到 `/src/app/favicon.ico` 时",
      "从 `public` 在 `/app/favicon.ico` 下提供",
      "返回 404，因为图标必须放在 `pages` 中"
    ],
    "correctIndex": 0,
    "explanation": "`app` 中的 App Router 元数据文件按其约定 URL 提供，无需手动链接。项目使用 `src` 目录时，`src/app` 位置同样工作。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "计数器在 `/docs/guide` 上被点击两次，随后用户导航到 `/docs/api`。共享布局显示什么值？\napp/docs/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}<span>{n}</span></div>;\n}\n```",
    "options": [
      "重置为 0，因为布局按子级重新挂载",
      "仍显示 2，因为共享布局在兄弟导航之间保持挂载",
      "改为显示旧页面标题",
      "抛错，因为状态不能放在布局中"
    ],
    "correctIndex": 1,
    "explanation": "在同一布局的子级之间导航不会重新挂载该布局，因此其客户端状态得以保留。这与同段 `template.tsx` 的关键区别。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "此 Pages Router 标题何时获取并渲染？\npages/about.tsx\n\n```\nexport async function getStaticProps() {\n  return { props: { title: \"About us\" } };\n}\nexport default function About({ title }) { return <h1>{title}</h1>; }\n```",
    "options": [
      "每次点击后在浏览器中",
      "永远在服务器上为每次请求",
      "在构建时获取一次，然后以带该标题的预渲染页面提供",
      "仅在 API 路由内部"
    ],
    "correctIndex": 2,
    "explanation": "`getStaticProps` 在构建时运行，其 props 被烘焙进预渲染页面。后续请求提供那个静态结果，不再重新运行该函数。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "使用此配置函数时，生产服务器启动时用哪个基础路径？\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n// environment: BASE_PATH=/portal\n```",
    "options": [
      "`/`，因为 async 配置会被忽略",
      "浏览器 URL，不作改变",
      "Next.js 硬编码的 `/docs`",
      "`/portal`，配置加载时由 Node.js 解析"
    ],
    "correctIndex": 3,
    "explanation": "异步配置函数在启动时被 Node.js 等待求值，因此那时存在的环境值决定选项。应用随后在 `/portal` 下提供。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "运行时页面渲染这张远程图片时会发生什么？\n\n```\nmodule.exports = { images: { remotePatterns: [{ protocol: \"https\", hostname: \"images.example.com\" }] } };\n<Image src=\"https://images.example.com/shoe.png\" alt=\"Shoe\" width={400} height={300} />\n```",
    "options": [
      "匹配模式允许该 HTTPS 图片",
      "Next.js 总是阻止远程图片",
      "改为从 `public` 获取该图片",
      "仅优化 HTTP URL，所以 HTTPS 被拒绝"
    ],
    "correctIndex": 0,
    "explanation": "该模式允许来自那个确切主机名的 HTTPS 图片，因此默认加载器可以优化该请求。不同的主机或协议会被拒绝。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Jest 以 `NODE_ENV=test` 运行。此代码先读取哪个值？\n\n```\nasync function getApi() { return process.env.API_URL; }\n// .env.test.local: API_URL=https://test.example.com\n// .env.local: API_URL=https://dev.example.com\n```",
    "options": [
      "dev 值，因为 `.env.local` 总是胜出",
      "来自 `.env.test.local` 的测试值，为测试环境加载",
      "空字符串，因为 env 文件仅用于构建",
      "来自 `public` 的值"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 按当前 `NODE_ENV` 加载环境专用文件，测试中 `.env.test.local` 优先。这使测试端点与开发值分离。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "testing"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "使用此设置时，下面的类型错误对 `next build` 有什么影响？\n\n```\n// next.config.js\nmodule.exports = { typescript: { ignoreBuildErrors: true } };\n// app/page.tsx: const n: number = \"three\";\n```",
    "options": [
      "构建总会大声失败",
      "TypeScript 在运行时被禁用",
      "构建尽管有错误仍通过，把不匹配隐藏到它引发运行时问题时才暴露",
      "字符串会被自动转换为 NaN"
    ],
    "correctIndex": 2,
    "explanation": "`ignoreBuildErrors` 抑制生产构建期间的类型检查失败。错误代码仍可能被输出，因此该缺陷会推迟到运行时才暴露，而不是在构建时暴露。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "哪个 URL 渲染这个分组加动态页面？\napp/(shop)/items/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <p>Item {id}</p>;\n}\n```",
    "options": [
      "`/shop/items/42`",
      "字面的 `/items/[id]`",
      "仅 `/`",
      "`/items/42`，显示“Item 42”"
    ],
    "correctIndex": 3,
    "explanation": "`(shop)` 组会从路径中消失，剩下 `/items/[id]`。访问 `/items/42` 因此向页面提供 `id=\"42\"`。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "登录用户“Mina”发出请求时，页眉显示什么？\napp/layout.tsx\n\n```\nexport default async function Layout({ children }) {\n  const user = await getCurrentUser();\n  return <html><body><Header name={user.name} />{children}</body></html>;\n}\n```",
    "options": [
      "“Mina”，在 async 布局中于服务器获取并传给页眉",
      "空名称，因为布局无法请求数据",
      "输入到客户端输入框的名称",
      "SSR 期间从 `localStorage` 读取的值"
    ],
    "correctIndex": 0,
    "explanation": "async 根布局在服务器上等待当前用户，并把普通字符串向下传递。无论页眉是服务器还是客户端组件，它都接收到该值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "此文件生成哪些作者页面？\napp/authors/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"ada\" }, { name: \"grace\" }];\n}\nexport default function Page() { return <p>Author</p>; }\n```",
    "options": [
      "仅 `/authors`",
      "`/authors/ada` 和 `/authors/grace`",
      "曾经创建的每位作者",
      "没有作者页面，因为参数仅来自链接"
    ],
    "correctIndex": 1,
    "explanation": "每个返回的对象成为动态段的一个具体路径。因此构建输出包含 ada 和 grace 页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "使用此可选 catch-all 时 `/docs` 渲染什么？\napp/docs/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"Docs home\"}</p>;\n}\n```",
    "options": [
      "404，因为 slug 为空",
      "字面文本 `[[...slug]]`",
      "“Docs home”，因为父路径时 `slug` 为 undefined",
      "slug 值为“undefined”"
    ],
    "correctIndex": 2,
    "explanation": "可选 catch-all 以没有捕获段的方式匹配父路由 `/docs`。因此三元表达式取其回退分支并渲染“Docs home”。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "每个页面分别由哪个外壳包裹？\napp/(public)/layout.tsx renders a marketing header\napp/(app)/layout.tsx renders an app sidebar\napp/(public)/pricing/page.tsx\napp/(app)/settings/page.tsx",
    "options": [
      "两个页面都得到两种外壳",
      "两个页面都得不到布局",
      "侧边栏包裹 `/pricing`",
      "`/pricing` 得到营销页眉，`/settings` 得到应用侧边栏"
    ],
    "correctIndex": 3,
    "explanation": "每个页面继承其自身路由组的布局，组名仍不出现在 URL 中。两棵 URL 树因此可以有不同的根外壳。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "用户在新标签页硬加载 `/feed/photo/5`。`@modal` 插槽中出现什么？\n\n```\n// app/@modal/default.tsx returns null\n// app/@modal/(.)photo/[id]/page.tsx renders a dialog\n// app/feed/photo/[id]/page.tsx renders the full photo page\n```",
    "options": [
      "模态插槽什么都没有（`default.tsx` 返回 null）；完整照片页面渲染",
      "拦截对话框，因为硬加载也会拦截",
      "对话框和完整页面各出现一次",
      "整个布局 404，因为没有插槽页面匹配"
    ],
    "correctIndex": 0,
    "explanation": "硬加载时没有可拦截的客户端导航，因此规范页面在 `children` 中匹配，未匹配的插槽回退到 `default.tsx`。返回 null 使该插槽保持为空。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "在 `app/feed` 内部时，这个拦截文件夹指向哪个规范 URL？\napp/feed/(..)photo/[id]/page.tsx",
    "options": [
      "同层级的 `/feed/photo/[id]`",
      "`/photo/[id]`，比 `feed` 高一层",
      "应用中的每个照片 URL",
      "仅 `public/photo/[id]`"
    ],
    "correctIndex": 1,
    "explanation": "`(..)` 从包含它的文件夹恰好上行一段。定义在 `feed` 中时，它拦截兄弟层级的 `/photo/…` 路由，而不是嵌套的 feed 条目。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "生产环境中，此链接选择了什么预取行为？\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/billing\" prefetch={false}>Billing</Link>;\n}\n```",
    "options": [
      "挂载时总是立即预取",
      "永不能预取，即使交互后也不行",
      "跳过视口预取，不过生产环境中悬停仍可能触发预取",
      "把链接变成普通 GET 表单"
    ],
    "correctIndex": 2,
    "explanation": "`prefetch={false}` 禁用自动视口预取。在生产环境悬停该链接仍可能启动预取，因此该标志是约束，而非绝对禁令。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "`next build` 对这个静态预渲染页面组件报告什么？\napp/search/page.tsx\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Search() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n// No Suspense boundary wraps Search\n```",
    "options": [
      "什么都不报告；搜索参数总是静态的",
      "自动重定向到 `/search`",
      "把页面转换为 API 路由",
      "CSR 退出警告：预渲染期间 `useSearchParams` 需要 Suspense 边界"
    ],
    "correctIndex": 3,
    "explanation": "没有边界时，静态生成期间读取搜索参数会使页面退出预渲染。把读取方包裹进 Suspense 会把这种退出限制在需要查询的组件内。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "static-generation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "真实的 `app/promo/page.tsx` 存在。使用此配置时 `GET /promo` 会发生什么？\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/promo\", destination: \"/sale\", permanent: false }];\n  }\n};\n```",
    "options": [
      "在考虑文件系统页面之前发生到 `/sale` 的临时重定向",
      "促销页面渲染，因为文件系统路由胜出",
      "两个响应合并",
      "Next.js 删除该页面文件"
    ],
    "correctIndex": 0,
    "explanation": "配置重定向在文件系统路由之前求值。因此即使那里存在页面，临时重定向也会拦截 `/promo`。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "此客户端列表中的产品从哪里来？\napp/page.tsx\n\n```\nexport default async function Page() {\n  const products = await db.products();\n  return <PriceList products={products} />;\n}\napp/price-list.tsx\n\"use client\"\nexport default function PriceList({ products }) {\n  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;\n}\n```",
    "options": [
      "来自 `useEffect` 中的客户端请求",
      "在服务器获取并以可序列化 props 传给客户端列表",
      "从页面 HTML 抓取读取",
      "由数据库驱动存入 cookie"
    ],
    "correctIndex": 1,
    "explanation": "Server Component 页面等待数据库，并把普通产品数据跨边界发送。客户端组件只渲染那些数据并为其交互性水合。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "此组合中 `<Chart />` 在哪一侧渲染？\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Shell><Chart /></Shell>;\n}\napp/chart.tsx\nexport default async function Chart() {\n  const rows = await db.rows();\n  return <p>{rows.length}</p>;\n}\napp/shell.tsx\n\"use client\"\nexport default function Shell({ children }) { return <section>{children}</section>; }\n```",
    "options": [
      "完全在浏览器中，因为 Shell 是客户端组件",
      "消失，因为子级不能跨边界",
      "在服务器上；Shell 接收已渲染好的 `children`",
      "仅在 `useEffect` 请求之后"
    ],
    "correctIndex": 2,
    "explanation": "React 在把服务器子级传入客户端包裹组件之前先渲染它们，因此 async 图表留在服务器上。客户端外壳围绕服务器渲染内容获得了交互性。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "此请求中底层 user 查询运行多少次？\n\n```\nimport { cache } from \"react\";\nconst getUser = cache(async () => db.user());\nexport default async function Page() {\n  const a = await getUser();\n  const b = await getUser();\n  return <p>{a.name}{b.name}</p>;\n}\n```",
    "options": [
      "两次，每次调用一次",
      "每小时一次",
      "从不，因为 cache 永久记忆化",
      "本次渲染一次，因为 React `cache()` 按请求对相同调用去重"
    ],
    "correctIndex": 3,
    "explanation": "React `cache()` 在当前服务器请求内记忆化被包裹的函数，因此第二次相同调用会复用第一次的结果。新请求会开启全新的记忆化作用域。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "为什么此页面在生产环境按请求渲染？\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const ua = (await headers()).get(\"user-agent\");\n  const res = await fetch(\"https://api.example.com/feed\", { cache: \"no-store\" });\n  return <p>{ua}</p>;\n}\n```",
    "options": [
      "动态 `headers()` 读取和 `no-store` 请求都使它退出静态缓存",
      "布局总强制动态渲染",
      "页面中的 fetch 总是错误",
      "静态路由不能读取 user-agent"
    ],
    "correctIndex": 0,
    "explanation": "请求头因访问者而异，未缓存的请求必须每次新鲜运行，因此该路由不能为所有人预渲染一次。Next.js 动态渲染它。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "管理员编辑产品 42 后，此 action 运行。接下来哪些页面刷新？\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updateProduct() {\n  await db.update(42);\n  revalidatePath(\"/products/[id]\", \"page\");\n}\n```",
    "options": [
      "仅管理员的浏览器标签",
      "与 `/products/[id]` 模式匹配的缓存页面被失效以便重新生成",
      "整个部署被重建",
      "仅静态图片被刷新"
    ],
    "correctIndex": 1,
    "explanation": "以 `page` 类型重新验证动态模式会针对该路由生成的每个页面。随后访问受影响产品会用新数据重新生成它。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "`next build` 对此路由做什么？\napp/status/page.tsx\n\n```\nexport const dynamic = \"force-static\";\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/status\", { cache: \"force-cache\" });\n  return <p>ok</p>;\n}\n```",
    "options": [
      "永远在每次请求时渲染它",
      "因静态页面禁止 fetch 而失败",
      "在构建时预渲染它并提供静态结果",
      "把它移到 Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "`force-static` 使该路由进入静态预渲染，强制缓存的请求在构建时解析。请求随后提供已存的输出。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "策展人发布更正并调用下面的 webhook。`/news` 何时显示它？\napp/api/revalidate/route.ts\n\n```\nexport async function POST() {\n  revalidateTag(\"news\");\n  return Response.json({ ok: true });\n}\n// /news fetches with next: { tags: [\"news\"] }\n```",
    "options": [
      "已加载的访问者立即看到，无需请求",
      "仅在完整重新部署后",
      "从不；标签需要改布局",
      "标签清除后的下一次请求时，`/news` 重新生成"
    ],
    "correctIndex": 3,
    "explanation": "清除 `news` 标签会失效缓存的请求，因此下一次 `/news` 请求会重新获取并重新生成页面。已打开的浏览器标签保留已加载内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "此页面第一批流式数据块到达什么内容？\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Account</h1><Suspense fallback={<p>Loading profile…</p>}><Profile /></Suspense><Suspense fallback={<p>Loading orders…</p>}><Orders /></Suspense></main>;\n}\n```",
    "options": [
      "标题加两个回退，各区段在其解析时流式进入",
      "Profile 和 Orders 都完成前什么都没有",
      "仅 Orders，因为它在最后",
      "客户端错误，因为 Suspense 每页只允许一个边界"
    ],
    "correctIndex": 0,
    "explanation": "每个 Suspense 边界独立流式传输，因此外壳和回退先刷出。较快的区段会替换其回退，无需等待较慢的兄弟段。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "此页面在哪里渲染？\napp/api/geo/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET(request) {\n  return Response.json({ url: request.nextUrl.pathname });\n}\n```",
    "options": [
      "在浏览器中以 Client Component 渲染",
      "在 Edge Runtime 上使用 Web 标准请求 API",
      "仅在构建时，从不按请求",
      "在 `public` 中以静态文件渲染"
    ],
    "correctIndex": 1,
    "explanation": "`runtime = \"edge\"` 段配置把此处理函数放在 Edge Runtime 中。它在靠近用户的位置用 `Request`/`Response` API 处理请求。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "此处理函数没有动态 API 时，其 `GET` 响应如何被对待？\napp/api/version/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ version: 3 });\n}\n```",
    "options": [
      "作为仅客户端导航",
      "作为被拒方法，因为 GET 需要页面",
      "可像静态 `GET` 响应一样预渲染并缓存",
      "作为 Server Action 结果"
    ],
    "correctIndex": 2,
    "explanation": "没有依赖请求的调用的 `GET` 处理函数可以静态生成并缓存。加入 cookie、headers 或 `no-store` 数据会使它变为动态。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "`PUT /api/ping` 请求收到什么？\npages/api/ping.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"GET\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
    "options": [
      "HTTP 200，`{ \"ok\": true }`",
      "渲染的 React 页面",
      "重定向到 `/`",
      "HTTP 405，`{ \"error\": \"Method not allowed\" }`"
    ],
    "correctIndex": 3,
    "explanation": "单个 Pages API 处理函数按 `req.method` 分支，因此非 GET 请求在此代码中走 405 路径。App Router 处理函数则依靠方法导出和框架 405 处理。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "用户提交空标题。表单显示什么？\n\n```\n\"use client\"\nimport { useActionState } from \"react\";\nimport { createPost } from \"./actions\";\nexport function Form() {\n  const [state, action] = useActionState(createPost, { message: \"\" });\n  return <form action={action}><p>{state.message}</p><input name=\"title\" /></form>;\n}\n// createPost returns { message: \"Title is required\" } for empty input\n```",
    "options": [
      "action 状态返回给客户端的“Title is required”",
      "硬重新加载，输入成为 URL",
      "原始 FormData 对象作为文本渲染",
      "什么都不显示，因为 action 不能返回错误"
    ],
    "correctIndex": 0,
    "explanation": "`useActionState` 存储 Server Function 返回的可序列化值，并用它重新渲染。因此空标题分支会把其消息显示在字段旁。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "哪些请求会经过此 Proxy？\n\n```\nexport const config = {\n  matcher: [\"/account/:path*\", \"/checkout/:path*\"]\n};\nexport function proxy() { return; }\n```",
    "options": [
      "仅 `/`",
      "`/account/...` 和 `/checkout/...` 下的请求，但不包括 `/about`",
      "包括静态文件在内的每个请求",
      "没有请求，因为数组无效"
    ],
    "correctIndex": 1,
    "explanation": "每个 matcher 模式把 Proxy 执行限于其描述的路径。`/account` 和 `/checkout` 子树在此匹配，无关路由完全跳过 Proxy。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "点击 Delete 按钮时 `deletePost` 收到什么？\n\n```\nasync function deletePost(id, formData) {\n  \"use server\";\n  await db.remove(id);\n}\nexport default function Row({ id }) {\n  const action = deletePost.bind(null, id);\n  return <form action={action}><button>Delete</button></form>;\n}\n```",
    "options": [
      "仅被点击的按钮元素",
      "整个页面 props 对象",
      "先绑定 `id`，其后是提交的 `FormData`",
      "第一个参数是 `Request` 对象"
    ],
    "correctIndex": 2,
    "explanation": "`bind` 把行 id 前置到 action 参数，表单提交随后提供 FormData。因此服务器函数按 `(id, formData)` 顺序接收它们。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "此 action 运行后 `draft` cookie 会怎样？\n\n```\n\"use server\"\nimport { cookies } from \"next/headers\";\nexport async function discardDraft() {\n  (await cookies()).delete(\"draft\");\n}\n```",
    "options": [
      "仅在此标签页中隐藏",
      "移到 `localStorage` 中",
      "改名为 `session`",
      "响应使它过期，因此浏览器此后不再发送它"
    ],
    "correctIndex": 3,
    "explanation": "通过服务器 cookies API 删除会在响应中发送已过期的 cookie。浏览器移除该条目，而不是在后续请求中发送它。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "在转发了 `x-forwarded-host: shop.example.com` 的代理之后，此处理函数报告什么主机？\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ host: h.get(\"x-forwarded-host\") });\n}\n```",
    "options": [
      "`shop.example.com`，来自转发请求头",
      "总是 `localhost:3000`",
      "`null`，因为主机头被剥离",
      "`host` CSS 属性的值"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` 公开收到的转发请求头。因此读取 `x-forwarded-host` 会报告可信代理提供的公共主机。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "使用此布局元数据时，`/gear` 发出什么 Open Graph 标题？\n\n```\nexport const metadata = {\n  title: { default: \"Trail Shop\", template: \"%s · Trail Shop\" },\n  openGraph: { title: \"Gear guide\" }\n};\n// app/gear/page.tsx exports no metadata of its own\n```",
    "options": [
      "原始的 `%s` 模板文本",
      "从布局 openGraph 标题继承的 `Gear guide`",
      "因为页面没有定义，所以为空标题",
      "`Trail Shop` 作为 HTML 页面"
    ],
    "correctIndex": 1,
    "explanation": "元数据逐段向下继承，因此布局 `openGraph.title` 适用，直到子级覆盖它为止。此页面没有定义自己的元数据，因此发出继承值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "此配置允许加载哪张图片？\n\n```\nmodule.exports = {\n  images: { remotePatterns: [{ protocol: \"https\", hostname: \"cdn.shop.com\", pathname: \"/products/**\" }] }\n};\n// Candidates: https://cdn.shop.com/products/shoe.png and https://evil.example.com/products/shoe.png\n```",
    "options": [
      "任一主机都可以，因为 pathname 足够了",
      "仅 `evil.example.com`，因为它排在前面",
      "`cdn.shop.com/products/...` 图片；另一个主机不匹配该模式",
      "都不允许，因为远程模式要求使用 `fill`"
    ],
    "correctIndex": 2,
    "explanation": "模式的所有字段必须一起匹配：protocol、hostname 和 pathname。shop CDN 产品路径匹配，而无关主机会被图片优化器拒绝。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Polish 文本使用基本 Latin 子集之外的字符。此字体会怎样？\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <main className={inter.className}>{children}</main>;\n}\n```",
    "options": [
      "Next.js 运行时按请求从 Google 下载 Inter",
      "构建时把单词中间弄成空白",
      "它自动离线添加每个字形",
      "仅打包 Latin 子集字形；需要其他子集的字符需要添加那个子集"
    ],
    "correctIndex": 3,
    "explanation": "`subsets: [\"latin\"]` 把自托管字体文件限于那个字符集。需要 Latin Extended 字形的文本需要在字体选项中添加相应子集。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "根布局渲染它时，此脚本最终位于文档何处？\n\n```\n// app/layout.tsx\nimport Script from \"next/script\";\nexport default function Layout({ children }) {\n  return <html><head><Script id=\"theme-init\" strategy=\"beforeInteractive\" src=\"/theme.js\" /></head><body>{children}</body></html>;\n}\n```",
    "options": [
      "由根布局注入初始 HTML，在交互水合之前",
      "仅在 window load 后附加到 `<body>` 末尾",
      "由 Edge Runtime 执行",
      "存入 CSS 代码包"
    ],
    "correctIndex": 0,
    "explanation": "根布局中的 `beforeInteractive` 脚本包含在初始 HTML 中，因此在 Next.js 水合代码之前运行。那个位置适合必须先于绘制执行的小型主题初始化。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "类 `.missing` 从未在模块中定义。此处用什么渲染？\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.missing}>Card</section>;\n}\n```",
    "options": [
      "浏览器提供的全局 `missing` 类",
      "`undefined` className，因此该区段从这次查找得不到作用域样式",
      "DOM 中的字面字符串 `styles.missing`",
      "仅开发环境中的构建错误"
    ],
    "correctIndex": 1,
    "explanation": "CSS Modules 导出已定义类名到生成类名的映射。访问未定义的键得到 `undefined`，使元素没有那个作用域类。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "根布局渲染时抛错。哪个回退还能显示？\n\n```\n// app/global-error.tsx\n\"use client\"\nexport default function GlobalError() {\n  return <html><body><p>Something broke</p></body></html>;\n}\n```",
    "options": [
      "该段的 `error.tsx`，因为它包裹根布局",
      "什么都不能；崩溃的外壳总是一片空白",
      "状态码 500 的自定义 `not-found.tsx`",
      "`global-error.tsx` 文档，因为它在根布局之外提供自己的 html 和 body"
    ],
    "correctIndex": 3,
    "explanation": "段边界位于根布局内部，因此根布局本身失败时它们无法恢复。全局边界取代整个文档，必须渲染外壳。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "从 `/home` 点击此链接跟随，而 `/orders` 缓慢时，途中立即显示什么？\n\n```\n// app/orders/loading.tsx renders <p>Loading orders…</p>\nimport Link from \"next/link\";\n<Link href=\"/orders\">Orders</Link>\n```",
    "options": [
      "主页冻结，直到 orders 完成",
      "浏览器原生的空白标签页",
      "数据加载时的 404",
      "该段中的 orders `loading.tsx` 回退，共享布局保持挂载"
    ],
    "correctIndex": 3,
    "explanation": "导航提交到新段，并在页面数据解析时流式传输其加载界面。周边布局保持可用，而不是冻结前一屏。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "`/teams/missing` 渲染什么？\n\n```\n// app/teams/[slug]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/teams/[slug]/not-found.tsx renders <p>Team not found</p>\n// app/not-found.tsx renders <p>App not found</p>\n```",
    "options": [
      "最近段未找到文件的“Team not found”",
      "“App not found”，因为根文件总是胜出",
      "重定向到 `/teams`",
      "空的 200 标题"
    ],
    "correctIndex": 0,
    "explanation": "`notFound()` 渲染段层级中最近的 `not-found.tsx`。team 段文件比应用层回退更近，因此它胜出。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "此组件测试验证了什么？\n\n```\nimport { render, screen, fireEvent } from \"@testing-library/react\";\ntest(\"counter increments\", () => {\n  render(<Counter />);\n  fireEvent.click(screen.getByRole(\"button\"));\n  expect(screen.getByText(\"1\")).toBeInTheDocument();\n});\n```",
    "options": [
      "计数器需要生产服务器",
      "在模拟 DOM 中点击按钮会把渲染计数更新为 1",
      "Next.js 路由器预取该页面",
      "字体从 Google 下载"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library 把组件渲染进 jsdom，触发真实点击事件，并断言结果 DOM。不涉及生产服务器或浏览器导航。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "团队把此构建部署到纯静态主机。应抱什么预期？\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build writes the out/ folder\n```",
    "options": [
      "Server Actions 和 Route Handlers 继续在主机上运行",
      "主机自动运行 `next start`",
      "他们必须从导出输出中移除仅服务器功能，如 API Route Handlers",
      "图片无需服务器即可通过默认加载器优化"
    ],
    "correctIndex": 2,
    "explanation": "静态导出只含 HTML 和资源，没有 Next.js 服务器来执行处理函数或 action。因此仅服务器功能不能成为该部署的一部分。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "对着此配置以 `ANALYZE=true` 运行构建会产生什么？\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({ enabled: process.env.ANALYZE === \"true\" });\nmodule.exports = withBundleAnalyzer({});\n```",
    "options": [
      "Lighthouse 性能评分",
      "数据库迁移计划",
      "`out/` 中的静态导出",
      "用于检查交付内容的客户端/服务器代码包可视化"
    ],
    "correctIndex": 3,
    "explanation": "启用代码包分析器插件会在构建期间发出代码包构成的交互式报告。那些报告有助于找出可迁移或移除的重量客户端依赖。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "两个路由器都定义了 `/about`。哪个提供该请求？\n\n```\n// app/about/page.tsx renders “App about”\n// pages/about.tsx renders “Pages about”\n```",
    "options": [
      "App Router 页面，因为 `app` 路由在重叠处优先",
      "Pages Router 页面，因为 `pages` 更老",
      "每次请求随机一个路由器",
      "都不提供；重叠路由会被删除"
    ],
    "correctIndex": 0,
    "explanation": "项目在迁移期间可以同时包含两个路由器，路由解析优先检查 App Router。因此 `app/about/page.tsx` 在 `/about` 胜出。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "`logo.png` 位于 `public` 时如何引用它？\n\n```\n<File tree: public/logo.png>\n// Candidate code:\n<img src=\"/logo.png\" alt=\"Logo\" />\n```",
    "options": [
      "必须导入才能得到哈希 URL",
      "在 `/logo.png` 提供，以那个根路径引用，而不是导入",
      "仅在 `/public/logo.png` 提供",
      "自动内联进 CSS"
    ],
    "correctIndex": 1,
    "explanation": "`public` 中的文件原样复制并从站点根目录提供。直接引用 `/logo.png` 即可；导入适用于经打包器处理的资源。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "从 `/feed` 软导航到 `/photo/7` 并使用此文件会显示什么？\napp/@modal/(..)photo/[id]/page.tsx renders <dialog>Photo 7</dialog>\napp/@modal/default.tsx returns null",
    "options": [
      "404，因为规范页面在 feed 之外",
      "每次导航都显示完整照片页面，没有对话框",
      "feed 上方的模态插槽中的对话框",
      "feed 页面重复两次"
    ],
    "correctIndex": 2,
    "explanation": "`(..)` 段在从 feed 上下文软导航时，拦截兄弟层级的照片路由。把它渲染进模态插槽会在 feed 之后覆盖对话框。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "app-router",
      "intercepting-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Pages Router 页面需要把分析脚本注入服务器 `<head>`。哪个文件可以这样做？\npages/_document.tsx extends the server document\npages/_app.tsx wraps page components in React",
    "options": [
      "`pages/_app.tsx`，因为它包裹每个页面",
      "任何客户端组件都可在绘制前通过 `useEffect` 这样做",
      "CSS 模块导入",
      "`pages/_document.tsx`，它控制初始服务器文档，包括 `<head>`"
    ],
    "correctIndex": 3,
    "explanation": "只有 `_document` 在 Pages Router 中自定义服务器渲染的文档外壳。`_app` 在那个外壳内部组合 React 树，无法改变其 head 结构。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "scripts"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "带此配置时 `/old-shoes` 请求到达。产生什么状态和目标？\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old-shoes\", destination: \"/shoes\", permanent: true }];\n  }\n};\n```",
    "options": [
      "308 重定向到 `/shoes`",
      "200 在内部提供 `/old-shoes`",
      "307 重定向到 `/`",
      "来自 `not-found.tsx` 的 404"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` 使重定向使用可缓存的 308 状态，同时把浏览器指向 `/shoes`。该源页面本身从不为此请求渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "在单页应用中，为什么选择 Next.js 这样的 React 框架，而不是纯 React？",
    "options": [
      "因为它把路由、渲染、数据获取和部署约定打包进同一个工具链",
      "因为纯 React 无法渲染组件",
      "因为它用另一种语言取代了 JavaScript",
      "因为它完全消除了对构建步骤的需要"
    ],
    "correctIndex": 0,
    "explanation": "Next.js 补上了单靠 React 并不提供的周边机制，因此路由和渲染的选择由约定来处理，而不是手工拼装。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "对 Next.js 应用来说，混合渲染意味着什么？",
    "options": [
      "每个页面都必须使用同一种渲染方式",
      "渲染按路由选择，混合了静态、动态、服务端和客户端渲染",
      "服务端和浏览器必须渲染出完全相同的树",
      "只有首页在服务端渲染"
    ],
    "correctIndex": 1,
    "explanation": "不同路由对数据新鲜度和交互性的需求各不相同，因此 Next.js 让每条路由挑选合适的渲染策略，而不是全局强制一种模式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "static-generation"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "与手写路由相比，文件系统路由如何减少配置？",
    "options": [
      "路由存储在数据库表中",
      "路由由组件中的注释生成",
      "通过在约定目录中添加文件来声明路由",
      "路由必须在 next.config.js 中注册"
    ],
    "correctIndex": 2,
    "explanation": "把页面文件放在预期的目录中就会自动创建路由，因为框架扫描的是文件夹结构，而不是读取一份集中的路由列表。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "routing"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "create-next-app 本身是生成的应用的运行时依赖吗？",
    "options": [
      "是的，每个页面都导入它",
      "是的，生产服务器会运行它",
      "不需要，生成的应用完全不需要依赖",
      "不需要，它只负责生成项目文件；应用在运行时依赖 next 和 react"
    ],
    "correctIndex": 3,
    "explanation": "脚手架工具负责写入模板并安装依赖，但运行中的服务器使用的是 next 和 React，而不是脚手架工具。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "在大版本升级时，Next.js 升级指南和 codemod 的主要用途是什么？",
    "options": [
      "重命名或移除现有代码和配置中已弃用的 API",
      "自动重新设计应用界面",
      "替换包管理器",
      "迁移托管服务商"
    ],
    "correctIndex": 0,
    "explanation": "大版本发布会移除旧 API，因此 codemod 机械地转换调用处，而指南则说明工具无法完成的那些手动修改。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "为什么 next、react 和 react-dom 的包版本应该一起升级？",
    "options": [
      "因为一个包就包含了这三者",
      "因为 Next.js 会校验并依赖兼容的 React 版本",
      "因为它们使用同一个版本号发布",
      "因为 npm 会拒绝分开的版本"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 自身负责渲染 React Server Components，因此它是针对特定的 React 构建版本测试的，版本不匹配可能破坏渲染协议。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "在 Next.js 部署中，构建期工作和运行时工作有什么区别？",
    "options": [
      "构建期工作只在浏览器中运行",
      "运行时工作必须在部署前完成",
      "构建期工作编译页面；运行时工作处理请求，并可以按请求获取数据",
      "没有区别；每个请求都会重新构建"
    ],
    "correctIndex": 2,
    "explanation": "将这两个阶段分开，就能在构建时一次性生成静态输出，同时在请求到来时再对动态路由求值。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "next build 生成的 .next 文件夹有什么用途？",
    "options": [
      "它是源代码仓库",
      "它存储用户上传的文件",
      "它取代 package.json",
      "它存放生产服务器在运行时读取的构建输出"
    ],
    "correctIndex": 3,
    "explanation": "生产服务器从 .next 中的编译输出提供路由，这就是 next start 需要先有一次成功构建的原因。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "如今创建新应用时，除非通过参数另行指定，create-next-app 默认选择哪种路由？",
    "options": [
      "app 目录中的 App Router",
      "pages 目录中的 Pages Router",
      "在安装之前不使用任何路由",
      "浏览器中的基于哈希的路由"
    ],
    "correctIndex": 0,
    "explanation": "App Router 是新项目的默认选择，因为它支持 Server Components、流式渲染和嵌套布局。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "同一个 Next.js 应用可以混合使用 JavaScript 和 TypeScript 文件吗？",
    "options": [
      "不可以，一个项目必须选择单一语言",
      "可以，TypeScript 支持是渐进式的，类型化文件可以与普通 JavaScript 并存",
      "仅限测试文件",
      "仅限 pages/api 下"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 不会强制推倒重来式迁移，因此团队可以给新模块加上类型，而遗留的 JavaScript 文件仍能继续工作。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "当项目使用 src 目录时，App Router 的根文件夹可以放在哪里？",
    "options": [
      "只能放在 src 内，这样路由会变成 /src/...",
      "作为 src/app，与 components 和 lib 文件夹并列",
      "只能在仓库根目录，绝不在 src 中",
      "放在 public 中以便静态提供"
    ],
    "correctIndex": 1,
    "explanation": "Next.js 会在根目录或 src 内检测 app 目录，而 app 这个文件夹名是约定标记，而不是 URL 片段。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "为什么像辅助函数和组件这样的非路由文件可以放在 app 文件夹中而不会变成页面？",
    "options": [
      "Next.js 会忽略所有不是 page 或 layout 的文件",
      "只有 route.ts 文件会创建路由",
      "只有当文件夹包含 page.js 或 route.js 时才会成为公开路由",
      "app 内的文件总是私有的"
    ],
    "correctIndex": 2,
    "explanation": "路由的创建由特殊文件驱动，因此同目录存放的组件和工具函数可以通过导入访问，但无法通过 URL 访问。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "给 app 文件夹加上下划线前缀（例如 _components）有什么作用？",
    "options": [
      "它让该文件夹在字母排序中排在前面",
      "它让其中的每个文件都变为公开",
      "它为那个文件夹启用 Edge Runtime",
      "它将该文件夹标记为私有，从而排除在路由之外"
    ],
    "correctIndex": 3,
    "explanation": "下划线前缀的文件夹是一种排除机制，用于把绝不能被视为路由片段的代码放在一起。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "在项目树中，以 @ 符号命名的文件夹（例如 @sidebar）代表什么？",
    "options": [
      "一个并行路由插槽，而不是 URL 片段",
      "一个私有文件夹",
      "一个路由组",
      "一个公共资源文件夹"
    ],
    "correctIndex": 0,
    "explanation": "@ 前缀会创建一个由父级 layout 填充的具名插槽，因此该文件夹用来组织并行 UI，而不会在路径中添加文本。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "parallel-routes"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "哪一组只包含 App Router 的特殊文件，而不是普通的组件名？",
    "options": [
      "Header、Sidebar、Footer、Card",
      "page、layout、loading、error、not-found",
      "index、main、home、root",
      "styles、utils、hooks、types"
    ],
    "correctIndex": 1,
    "explanation": "这些保留的文件名会为某个路由片段触发框架行为，而普通名称只是开发者导入的模块。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "哪种文件约定为 App Router 片段提供 Web 应用清单（manifest）？",
    "options": [
      "项目根目录下的 app.json",
      "手动引用的 public/config.json",
      "片段中的 manifest.json 或 manifest.ts",
      "layout 文件夹中的 meta.json"
    ],
    "correctIndex": 2,
    "explanation": "manifest 文件约定会生成清单并为其建立链接，因此可安装应用的元数据与其他约定一样遵循相同的基于文件夹的模型。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "从 src/assets 导入图片与引用 public 中的文件有何不同？",
    "options": [
      "public 导入会进行类型检查，资源导入则不会",
      "public 文件只能在 Client Components 中使用",
      "导入的资源需要 remotePatterns 条目",
      "导入的资源可以由打包器优化并生成哈希，而 public 文件按原样提供"
    ],
    "correctIndex": 3,
    "explanation": "模块导入会经过构建流水线进行尺寸处理和哈希，而 public 文件绕过处理并保持稳定的 URL。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "为了让 Next.js 发现 proxy 文件，它相对于 app 目录必须放在哪里？",
    "options": [
      "项目根目录，或使用 src 目录时的 src 根目录",
      "app 内的根片段",
      "public 内，与静态文件放在一起",
      "嵌套在任意路由片段内"
    ],
    "correctIndex": 0,
    "explanation": "proxy 在路由之前运行，因此它位于 app 根目录旁边，而不是在可路由的片段内。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "middleware"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "对于生成的 Next.js 项目，哪些条目通常应放在 .gitignore 中？",
    "options": [
      "src/app 和 package.json",
      "node_modules、.next 和 .env.local",
      "public 文件夹和 next.config.js",
      "只有 README 文件"
    ],
    "correctIndex": 1,
    "explanation": "依赖、构建输出和本地机密要么会被重新生成，要么与具体机器相关，提交它们会造成无谓的变动并泄露凭据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "environment-variables"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "next-env.d.ts 在项目树中的作用是什么？",
    "options": [
      "它是手写的入口文件，必须导出一个组件",
      "它把请求路由到 app 目录",
      "它是自动生成的，用于为 TypeScript 引用 Next.js 和 React 的类型",
      "它存储环境变量的值"
    ],
    "correctIndex": 2,
    "explanation": "这个生成的声明文件为编辑器和编译器提供框架类型，无需手动编辑。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "typescript"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "App Router 如何表示 dashboard 文件夹与其内部的 billing 文件夹之间的嵌套关系？",
    "options": [
      "作为没有共享 UI 的兄弟路由",
      "作为配置文件中的单一扁平路由列表",
      "作为嵌套片段，父级 layout 包裹子页面",
      "作为从父到子的重定向"
    ],
    "correctIndex": 2,
    "explanation": "文件夹的嵌套与路由的嵌套相对应，因此每个父级片段都能为其子级提供 layout 以及 loading 或 error 边界。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "为什么 App Router 应用可以为不同的顶层区块使用不同的根 layout？",
    "options": [
      "根 layout 会按请求随机生成",
      "只有字母顺序最靠前的根 layout 会加载",
      "根 layout 必须在 pages 中重复",
      "路由组允许每个组提供自己的根 layout，而无需共享同一个外壳"
    ],
    "correctIndex": 3,
    "explanation": "当通过路由组分隔时，多个根 layout 是合法的，这样营销页面和应用页面可以拥有不同的文档外壳。",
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
    "question": "在 App Router 的软导航期间，局部渲染会做什么？",
    "options": [
      "只发送发生变化的片段数据，并复用共享的 layout",
      "重新下载新页面上的每个资源",
      "每次点击都强制浏览器完全重新加载",
      "完全在客户端渲染新页面"
    ],
    "correctIndex": 0,
    "explanation": "由于 layout 会保持存在，服务器只需流式发送有差异的片段，使共享的外壳保持挂载、状态保持完整。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "navigating"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "哪些能力是 App Router 独有而非 Pages Router 具备的？",
    "options": [
      "基于文件的 URL",
      "并行路由和拦截路由",
      "服务端渲染",
      "/api 下的 API 端点"
    ],
    "correctIndex": 1,
    "explanation": "插槽和拦截依赖嵌套的片段组合，而扁平的 Pages Router 文件映射无法表达这一点。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "在 App Router 的组合中，没有指令的组件默认属于哪种类型？",
    "options": [
      "Client Component",
      "Web Component",
      "Server Component",
      "静态 HTML 文件"
    ],
    "correctIndex": 2,
    "explanation": "默认在服务端渲染，是与 Pages Router 页面相比最核心的反转：交互性必须显式开启，而服务端代码不会进入客户端包。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "哪些按片段生效的文件让文件夹无需集中式路由配置就能定义降级 UI？",
    "options": [
      "_app.tsx 和 _document.tsx",
      "每个文件夹中的 index.tsx",
      "main.tsx 和 router.tsx",
      "loading.tsx、error.tsx 和 not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "每个片段都可以声明自己的 loading、error 和 not-found UI，因此降级界面会自然而然地按文件夹层级划定范围。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "loading-ui"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "在 App Router 中，叶子页面的数据获取通常位于哪里？",
    "options": [
      "与渲染结果的 Server Component 放在一起",
      "在每个页面都必须调用的独立 API 层中",
      "默认在浏览器 URL 查询参数中",
      "在 _app 中初始化的全局存储里"
    ],
    "correctIndex": 0,
    "explanation": "就近放置让需要数据的组件可以直接 await 它，避免额外的客户端往返以及通过 API 层层传递 props。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "data-fetching"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "在 App Router 中，如何管理文档元数据，而无需编辑共享的 head 组件？",
    "options": [
      "仅通过 pages/_document.tsx",
      "通过每个片段的 metadata 导出和 generateMetadata",
      "通过单个 index.html 模板",
      "通过 layout 中的 CSS 注释"
    ],
    "correctIndex": 1,
    "explanation": "元数据从与 UI 相同的片段文件中导出，因此标题可以动态生成并限定作用域，无需全局文档组件。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "metadata"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "什么文件会在 App Router 片段内创建 HTTP 端点？",
    "options": [
      "导出组件的 api.tsx",
      "返回 JSX 的 page.ts",
      "导出 HTTP 方法函数的 route.ts",
      "handlers 文件夹中的 handler.js"
    ],
    "correctIndex": 2,
    "explanation": "route 文件会将其片段变成一个端点，它导出的 GET 或 POST 函数直接处理请求。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-handlers"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "为什么 App Router 在迁移期间支持与 Pages Router 路由共存？",
    "options": [
      "因为两种路由都必须把每个 URL 渲染两次",
      "因为 App Router 还不能定义页面",
      "这样旧页面可以按文件名顺序覆盖新页面",
      "这样团队可以一次迁移一个片段，而不必重写整个应用"
    ],
    "correctIndex": 3,
    "explanation": "渐进式迁移可以降低风险：未改动的页面继续在 Pages Router 中工作，而重建的部分则采用 App Router 的特性。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "pages-router"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Pages Router 的文件映射是如何形成嵌套 URL 的？",
    "options": [
      "只来自传给 _app 的 routes 数组",
      "来自组件的显示名称",
      "来自首页渲染的链接",
      "来自嵌套的文件夹和文件，每个片段都会增加一段路径文本"
    ],
    "correctIndex": 3,
    "explanation": "文件夹结构就是 Pages Router 中的路由表，因此 pages/docs/intro.tsx 自然就对应 /docs/intro。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "除了页面组件之外，Pages Router 中还有哪些保留文件？",
    "options": [
      "_app、_document、404 和 500 这些特殊文件",
      "layout、template 和 loading 文件",
      "global-error 和 default 文件",
      "route.ts 和 proxy.ts 文件"
    ],
    "correctIndex": 0,
    "explanation": "Pages Router 使用以下划线开头的特殊文件和状态页，这与 App Router 的片段约定不同。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Pages Router 页面组件的默认组件模型是什么？",
    "options": [
      "禁用了 hooks 的 Server Component",
      "在服务端 HTML 之后于浏览器中渲染的 Client Component",
      "无法导入 React 的静态 HTML",
      "需要注册的 Web Component"
    ],
    "correctIndex": 1,
    "explanation": "页面是普通的 React 组件，在客户端进行水合，因为这个路由器中没有 Server Component 边界。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "client-components"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "getStaticPaths 为 Pages Router 的动态路由提供了什么？",
    "options": [
      "用于 API 响应的运行时缓存标签",
      "针对这些路径的中间件匹配器",
      "在构建时预渲染的具体路径列表",
      "提交给搜索引擎的站点地图"
    ],
    "correctIndex": 2,
    "explanation": "在构建时枚举参数，可以告诉生成器在任何请求到达之前要输出哪些动态页面。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "哪一项陈述准确地描述了 getStaticProps？",
    "options": [
      "它在每个请求上运行，并可访问请求头",
      "它在水合之后于浏览器中运行",
      "它可以返回 JSX 元素作为 props",
      "它在构建机器上运行，其返回值必须可序列化为页面 props"
    ],
    "correctIndex": 3,
    "explanation": "由于 props 会被嵌入生成的 HTML 和 JSON 中，只有可序列化的数据才能跨越构建边界。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "getServerSideProps 会收到哪些 getStaticProps 收不到的上下文？",
    "options": [
      "其上下文字段中包含传入的请求和响应对象",
      "只有构建输出文件夹",
      "挂载后的客户端组件状态",
      "仅限生成的静态参数"
    ],
    "correctIndex": 0,
    "explanation": "按请求执行的数据方法可以检查 Cookie 和请求头，因为它们运行在处理该具体请求的服务器内部。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "为什么在 Pages Router 的指南中 getInitialProps 被视为遗留用法？",
    "options": [
      "它只在 App Router 中可用",
      "它既在服务端运行，也在客户端导航时运行，并使页面退出自动静态优化",
      "它是一个 CSS 预处理器钩子",
      "它需要单独的 API 服务器"
    ],
    "correctIndex": 1,
    "explanation": "一个可能在客户端运行的数据方法无法以同样方式静态优化，因此现代指南更倾向于使用拆分的静态方法和服务器方法。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Pages Router 页面如何在不使用数据方法的情况下，于水合后获取最新数据？",
    "options": [
      "在 effect 中调用 getStaticProps",
      "在同一文件中定义路由处理器",
      "在 effect 中使用 SWR 之类的客户端数据库进行请求",
      "导出 generateMetadata"
    ],
    "correctIndex": 2,
    "explanation": "客户端请求用服务端预渲染换取挂载后的数据新鲜度，这适合数据因用户而异的面板。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "哪个特殊状态页可以让 Pages Router 项目自定义服务器错误输出？",
    "options": [
      "pages/error.tsx",
      "pages/500.tsx",
      "app/global-error.tsx",
      "作为文档记载的页面级选项，用 pages/_error.tsx 处理所有错误"
    ],
    "correctIndex": 3,
    "explanation": "Pages Router 项目通过 _error 约定处理生产环境中的 500 错误，而 404.tsx 专门处理未匹配的路由。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "error-handling"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "为什么 Pages Router 页面通常在 _app 中以 pageProps 的形式接收数据？",
    "options": [
      "_app 包裹每个页面，并转发数据方法提供的 props",
      "pageProps 是合并到页面中的 CSS 类",
      "路由器会自动将 URL 片段作为 props 注入",
      "pageProps 完全取代了 Component prop"
    ],
    "correctIndex": 0,
    "explanation": "App 组件的签名暴露了 Component 和 pageProps，使共享的 Provider 能够统一传递服务端获取的数据。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "在生产部署中，next.config.js 通常在什么时候被求值？",
    "options": [
      "在构建和服务器启动时，而不是每个请求都持续求值",
      "每个传入请求一次，每次都重新求值",
      "仅在 Client Component 内部",
      "仅在生产环境中页面文件发生变化时"
    ],
    "correctIndex": 0,
    "explanation": "配置会影响服务器和构建过程，因此它在这两个阶段加载，而不会为单个请求重新读取。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Next.js 的主配置可以采用哪些形式？",
    "options": [
      "仅 JSON 文件",
      "JavaScript 或 TypeScript 模块，包括返回配置的异步函数",
      "CSS 自定义属性块",
      "只能在 package.json 中硬编码的设置"
    ],
    "correctIndex": 1,
    "explanation": "支持函数和 Promise 使配置可以依赖环境或阶段，而普通对象仍是常见情况。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "为什么人们会谨慎对待 experimental 键下的选项？",
    "options": [
      "它们在生产构建中会被忽略",
      "它们需要 Pages Router",
      "它们的行为和结构可能在版本之间变化，且没有稳定性保证",
      "它们会全局禁用 TypeScript 检查"
    ],
    "correctIndex": 2,
    "explanation": "实验性标志用于预览尚未完成的功能，因此依赖它们的生产代码在升级时有被破坏的风险。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "如果 next.config.js 读取 process.env.BASE_PATH，该值会在什么时候被捕获？",
    "options": [
      "每次浏览器访问时",
      "用户点击 Link 时",
      "从不；配置无法读取环境变量",
      "在构建或启动时配置模块在服务器上加载的时候"
    ],
    "correctIndex": 3,
    "explanation": "配置代码在加载时于 Node.js 中运行，因此当时存在的环境决定了最终的设置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "distDir 选项控制什么？",
    "options": [
      "接收构建输出的文件夹，用来替代 .next",
      "public 中的静态资源被复制到哪里",
      "包含路由文件的目录",
      "上传的媒体存储在何处"
    ],
    "correctIndex": 0,
    "explanation": "重命名输出目录会影响那些期望使用惯例位置 .next 的工具和部署脚本。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "pageExtensions 自定义什么？",
    "options": [
      "优化器输出哪些图像格式",
      "哪些文件扩展名被视为路由页面",
      "next/font 下载哪些字体",
      "路由器支持哪些语言区域"
    ],
    "correctIndex": 1,
    "explanation": "扩展该列表可以让 .mdx 之类的文件成为页面，因为路由器只识别已配置的扩展名。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "团队为什么会在 next.config.js 中设置 compress: false？",
    "options": [
      "为了禁用图像优化",
      "为了强制动态渲染",
      "为了让上游代理而不是 Next.js 来处理 gzip",
      "为了关闭 JavaScript 压缩"
    ],
    "correctIndex": 2,
    "explanation": "当 CDN 或反向代理已经压缩响应时，重复压缩会浪费 CPU，因此禁用内置步骤是有意为之。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "performance"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "如果 next.config.js 在启动时导出了无效的选项结构，会发生什么？",
    "options": [
      "Next.js 会在每个请求中静默忽略整个文件",
      "只有 Client Component 无法水合",
      "无效选项会被当作路由处理",
      "启动或构建时的校验会报告该配置错误"
    ],
    "correctIndex": 3,
    "explanation": "配置在提供服务之前会被校验，因此格式错误的文件会快速失败，而不会产生不可预测的运行时行为。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "开发构建和生产构建中的配置如何做到不同？",
    "options": [
      "根据传给配置函数的 phase 值进行分支判断",
      "按环境编辑页面组件",
      "仅通过更改 CSS 变量",
      "无法做到；一份静态配置同时服务两者"
    ],
    "correctIndex": 0,
    "explanation": "配置函数会收到当前阶段，因此像 rewrites 这样的设置可以针对开发环境的 API，与生产环境分开。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "poweredByHeader 的默认值是什么，为什么要更改它？",
    "options": [
      "默认 false；设为 true 可启用压缩",
      "默认 true；设为 false 可停止在响应中暴露所用的框架",
      "默认 true；禁用它可加快水合",
      "默认 false；启用它会添加安全响应头"
    ],
    "correctIndex": 1,
    "explanation": "抑制 X-Powered-By 响应头可以减少指纹识别，且不影响路由或渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "next.config.js 中的 images.formats 控制什么？",
    "options": [
      "被视为页面的文件扩展名",
      "图像优化器可以输出哪些现代格式，例如 avif 或 webp",
      "预加载哪些字体",
      "静态导出的输出文件夹"
    ],
    "correctIndex": 1,
    "explanation": "限制格式是以更小的传输体积换取编码成本，因此优化器只协商列出的类型。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "deviceSizes 和 imageSizes 为 next/image 自定义什么？",
    "options": [
      "上传文件的最大大小",
      "开发覆盖层的显示尺寸",
      "用于生成响应式候选宽度的断点",
      "并行工作进程的数量"
    ],
    "correctIndex": 2,
    "explanation": "候选宽度来自这些列表，因此调整它们可以避免生成布局永远不会显示的尺寸。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "eslint.ignoreDuringBuilds: true 会改变什么？",
    "options": [
      "TypeScript 检查也会被禁用",
      "页面仅在开发环境中免于 ESLint 检查",
      "ESLint 规则会从项目中删除",
      "next build 在不运行 ESLint 的情况下产出结果，把代码检查交给 CI"
    ],
    "correctIndex": 3,
    "explanation": "将代码检查与构建分离可以加快部署流水线，代价是可能发布 ESLint 本会标记的代码。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "next.config.js 中的 env 选项与 .env 文件有何不同？",
    "options": [
      "它从配置对象本身把值内联到打包产物中",
      "它只在服务器上存储密钥",
      "浏览器从 JSON 端点读取它",
      "它完全取代 dotenv 的加载"
    ],
    "correctIndex": 0,
    "explanation": "放入 env 的值会在构建时替换进代码，因此除非只在服务端使用，否则它们实际上是公开的。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "environment-variables"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "reactStrictMode:true 在开发期间会暴露什么？",
    "options": [
      "额外的生产打包体积",
      "通过在开发环境双重调用渲染和 effect 来暴露不良副作用",
      "到处都被禁用的水合",
      "Server Component 变成客户端组件"
    ],
    "correctIndex": 1,
    "explanation": "严格模式会有意在开发环境中重复执行工作，让不纯的组件在生产之前就明显报错。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "client-components"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "productionBrowserSourceMaps: true 会影响什么？",
    "options": [
      "仅服务器堆栈跟踪",
      "开发环境中的 CSS 源码映射",
      "浏览器源码映射是否随生产环境发布，在付出体积代价的同时有助于调试",
      "图像元数据提取"
    ],
    "correctIndex": 2,
    "explanation": "发布源码映射有助于在浏览器中进行生产调试，但会增加每位访问者的下载体积。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "assetPrefix 与 basePath 有何不同？",
    "options": [
      "basePath 只给资源 URL 加前缀",
      "它们是完全的同义词",
      "assetPrefix 会重写页面 URL",
      "assetPrefix 从 CDN 前缀加载构建资源，而路由保持无前缀"
    ],
    "correctIndex": 3,
    "explanation": "将资源托管与路由分离，可以让静态文件放在 CDN 上，而 HTML 路由保持正常路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "skipTrailingSlashRedirect 控制什么？",
    "options": [
      "启用 trailingSlash 时是否发生尾斜杠修正重定向",
      "图像 URL 是否保留尾部斜杠",
      "开发服务器是否给 API 路由添加斜杠",
      "静态导出是否以 index.html 结束文件夹"
    ],
    "correctIndex": 0,
    "explanation": "它会阻止自动重定向步骤，以便 rewrites 或代理自行处理斜杠规范化。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "redirects-rewrites"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "onDemandEntries 用于调整什么？",
    "options": [
      "ISR 页面的缓存 TTL",
      "编译后的页面在被释放之前留在开发服务器内存中的时长",
      "预渲染工作进程的数量",
      "代理匹配器排除项"
    ],
    "correctIndex": 1,
    "explanation": "在开发环境中，entries 控制已编译页面的内存保留，在重新计算的速度与内存占用之间取得平衡。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "logging.fetches.fullUrl 在开发环境中会显示什么？",
    "options": [
      "每个请求的客户端 IP 地址",
      "仅图像优化 URL",
      "服务器 fetch 日志中的完整请求 URL，有助于缓存调试",
      "数据库查询文本"
    ],
    "correctIndex": 2,
    "explanation": "详细的 fetch 日志会暴露渲染期间请求了哪些 URL，有助于发现意外未走缓存的调用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "data-fetching"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "在 next dev 期间，同名变量在多个 dotenv 文件之间按什么顺序解析？",
    "options": [
      ".env 总是胜过所有更具体的文件",
      "文件按文件名首字母顺序合并",
      ".env.local 高于 .env.development.local，其次是 .env.development，最后是 .env",
      "开发环境中只加载 .env.local"
    ],
    "correctIndex": 2,
    "explanation": "针对当前环境和机器的更具体文件优先，因此本地覆盖无需修改共享文件。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "对于 process.env 中仅限服务端的变量名，客户端组件会收到什么？",
    "options": [
      "真实的密钥值",
      "带警告的空字符串",
      ".env.example 中的值",
      "undefined，因为只有 NEXT_PUBLIC_ 开头的名称才会内联到浏览器"
    ],
    "correctIndex": 3,
    "explanation": "打包过程决定变量是否暴露，因此不带前缀的名称永远不会进入客户端代码，在那里求值为 undefined。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "client-components"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "为什么修改 NEXT_PUBLIC_ 的值后必须重新构建才能影响浏览器？",
    "options": [
      "该值在编译时被替换进客户端打包产物",
      "浏览器会缓存 .env 文件",
      "服务器按路由缓存环境变量",
      "NEXT_PUBLIC_ 变量是从 cookie 读取的"
    ],
    "correctIndex": 0,
    "explanation": "内联会把值固化进交付的 JavaScript，因此只有重新编译打包产物后新值才会存在。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": ".env.production 和 .env.development 在什么时候加载？",
    "options": [
      "只要有任何服务器运行",
      "仅当 NODE_ENV 与该环境匹配时",
      "仅在测试期间",
      "每次客户端导航时"
    ],
    "correctIndex": 1,
    "explanation": "按环境区分的文件让共享默认值在生产与开发之间不同，而无需代码分支。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "提交到仓库的 .env.example 文件起什么作用？",
    "options": [
      "它提供真实的生产密钥",
      "它在运行时覆盖 .env.local",
      "它用占位值记录必需的变量名，供团队成员参考",
      "它作为配置被发送给浏览器"
    ],
    "correctIndex": 2,
    "explanation": "示例文件说明配置的结构，而真实值保留在被忽略的本地文件中。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "为什么要在服务器启动时校验环境变量？",
    "options": [
      "因为浏览器要求校验",
      "为了自动加密这些值",
      "为了把它们复制到公共资源中",
      "为了快速失败并给出清晰的错误，而不是日后出现难以理解的运行时故障"
    ],
    "correctIndex": 3,
    "explanation": "在启动时捕获缺失或格式错误的环境变量，能把部署失误变成即时且可诊断的失败。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "路由处理器中仅限服务端的密钥能否在不重新构建客户端打包产物的情况下轮换？",
    "options": [
      "可以，因为服务端代码在运行时读取进程环境",
      "不行，每次环境变更都需要重新构建",
      "只有当名称以 NEXT_PUBLIC_ 开头时",
      "只有在修改 next.config.js 之后"
    ],
    "correctIndex": 0,
    "explanation": "服务端打包产物按进程求值 process.env，因此用新值重启即可轮换密钥，无需重新编译浏览器代码。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "route-handlers"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "开发时同一变量同时在 .env.local 和 .env 中定义会发生什么？",
    "options": [
      "两个值会被拼接",
      ".env.local 的值因优先级而胜出",
      ".env 的值胜出，因为它最后加载",
      "Next.js 因重复而拒绝启动"
    ],
    "correctIndex": 1,
    "explanation": "优先级顺序以确定的方式解决重复，本地文件覆盖共享默认值。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "为什么 NEXT_PUBLIC_ 变量绝不能存放 API 密钥？",
    "options": [
      "它们在传输中被加密",
      "它们在一次请求后过期",
      "它们会被内联到可公开下载的 JavaScript 中",
      "它们只对已登录用户可见"
    ],
    "correctIndex": 2,
    "explanation": "任何为浏览器内联的内容都能被每位访问者读取，因此密钥只能放在服务端环境中。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Next.js 会自动把 public 文件夹中的 .env 文件作为配置加载吗？",
    "options": [
      "会，public 文件就是配置来源",
      "只加载名为 .env.public 的文件",
      "仅在生产构建中",
      "不会，dotenv 加载遵循项目根目录的约定"
    ],
    "correctIndex": 3,
    "explanation": "按照约定，配置文件放在根目录；把它们放进 public 反而会使其作为静态文件被下载。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "project-structure"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Next.js 在构建时如何编译 TypeScript？",
    "options": [
      "让浏览器去除类型",
      "仅通过 tsc 输出 JavaScript 文件",
      "完全忽略类型注解",
      "使用 SWC 转译，而类型检查作为单独的校验步骤运行"
    ],
    "correctIndex": 3,
    "explanation": "转译与类型检查是分开的，因此类型错误可以让本可编译的代码构建失败。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "默认情况下，当 `next build` 遇到真正的类型错误时会发生什么？",
    "options": [
      "构建会失败，直到错误被修复或被明确忽略",
      "构建只发出警告，仍然照常交付",
      "只静默跳过该页面",
      "TypeScript 会自动重写该文件"
    ],
    "correctIndex": 0,
    "explanation": "让构建失败可以避免交付违反项目类型的代码，除非团队有意选择退出。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "为什么生成的 tsconfig.json 在初始设置之后仍可能改变？",
    "options": [
      "编辑器根据格式设置重写它",
      "Next.js 可能随路由和插件的需要调整编译器选项",
      "Git 钩子每晚重新生成它",
      "npm install 每次都会替换它"
    ],
    "correctIndex": 1,
    "explanation": "框架掌管其插件和路由类型所需的配置部分，因此手动修改后应预期它会被重新生成。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "要让 \"@/lib/db\" 这样的导入别名正确解析，什么必须保持同步？",
    "options": [
      "只有 package.json 依赖",
      "每个别名都要在 app/ 中有对应路由",
      "编译器与打包工具共用的 tsconfig.json 中的 paths 映射",
      "NEXT_PUBLIC_ 前缀列表"
    ],
    "correctIndex": 2,
    "explanation": "别名是一种编译器约定，因此 tsconfig 中的映射同时告诉类型检查和模块解析 @ 指向何处。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "如果从 TypeScript 项目中删除 next-env.d.ts 会发生什么？",
    "options": [
      "TypeScript 支持将永久丢失",
      "开发服务器将永远无法启动",
      "所有 .tsx 文件都变成 JavaScript",
      "它会在下一次 dev 或 build 运行时重新生成"
    ],
    "correctIndex": 3,
    "explanation": "该文件是引用框架类型的生成样板，因此工具会重新创建它，而非把它当作源码。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "在当前的 App Router 中，动态页面的 params 是如何类型化的？",
    "options": [
      "作为解析为路径段值的 Promise",
      "作为同步的字符串记录",
      "作为原始请求 URL",
      "按设计不加类型"
    ],
    "correctIndex": 0,
    "explanation": "较新的版本以异步方式建模 params，因此页面会 await 它们并显式标注解析后的形状。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "将路由处理器的请求标注为 NextRequest 有什么好处？",
    "options": [
      "自动身份验证",
      "可访问标准 Request 之外的 nextUrl 解析辅助方法",
      "转换为客户端组件",
      "处理器的静态渲染"
    ],
    "correctIndex": 1,
    "explanation": "NextRequest 在 Web 标准 Request 基础上增加了已解析的 URL 和 cookie 辅助方法，该类型让它们无需类型断言即可使用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "route-handlers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "为什么要在边界处为服务端操作的参数标注类型？",
    "options": [
      "仅靠类型就授权了调用方",
      "它们会加密载荷",
      "它们记录预期的可序列化形状，并在编译时捕获不匹配",
      "它们取代运行时校验"
    ],
    "correctIndex": 2,
    "explanation": "编译时类型能及早捕获开发者的失误，但不可信输入仍需要在服务端进行运行时检查。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "server-actions"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "在 TypeScript 的 Next.js 项目中，JavaScript 文件能参与类型检查吗？",
    "options": [
      "永远不能；tsc 看不到 JS 文件",
      "只有重命名为 .tsx 才行",
      "只在测试文件夹中",
      "可以，通过 checkJs 和 JSDoc 或 allowJs 设置"
    ],
    "correctIndex": 3,
    "explanation": "渐进式类型化让团队逐步检查遗留 JavaScript，而不是一次性转换整个代码库。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "生成的 tsconfig.json 中的 strict 编译器选项启用了什么？",
    "options": [
      "严格的 null 检查及相关安全标志",
      "React 中的严格模式双重渲染",
      "强制动态渲染",
      "强制的服务端组件"
    ],
    "correctIndex": 0,
    "explanation": "严格设置能及早暴露 null 安全性和隐式 any 问题，因此生成的项目一开始就启用严格模式。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "在 App Router 中，叶子 URL 的界面由什么决定？",
    "options": [
      "该路径段中的 page.js 文件，由祖先布局包裹",
      "仅由最近的布局文件",
      "文件夹中按字母顺序的第一个组件",
      "next.config.js 中的路由条目"
    ],
    "correctIndex": 0,
    "explanation": "页面是叶子界面，而布局围绕它们进行组合，因此 URL 会解析到其文件夹层级中的页面文件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "哪些文件夹修饰不会向 URL 添加文本？",
    "options": [
      "方括号中的动态路径段",
      "圆括号中的路由组以及以 @ 为前缀的并行槽位",
      "带省略号的通配路径段",
      "普通的命名文件夹"
    ],
    "correctIndex": 1,
    "explanation": "路由组和槽位只用于组织组合结构，因此它们可以在不改变地址的情况下重组布局。",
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
    "question": "方括号路径段与通配路径段有何不同？",
    "options": [
      "方括号路径段不能出现在布局中",
      "通配路径段只用于 API 路由",
      "方括号只匹配一个路径片段；通配则匹配剩余的所有片段",
      "它们在 params 中的行为完全相同"
    ],
    "correctIndex": 2,
    "explanation": "单段动态路由捕获一个值，而通配路由收集后续所有段组成的数组。",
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
    "question": "如果一个文件夹只有 layout.tsx 一个文件，它在路由上会有什么效果？",
    "options": [
      "它在该路径创建一个公开页面",
      "它重定向到父路径段",
      "它变成静态公共资源",
      "它为子路由提供包裹界面，但自身不创建叶子页面"
    ],
    "correctIndex": 3,
    "explanation": "布局围绕页面进行组合，因此只有布局的文件夹没有可提供的终端界面，除非存在后代页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "layouts"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "哪种约定能让同目录下的文件夹不进入路由表？",
    "options": [
      "给文件夹加上下划线前缀",
      "将其命名为 index",
      "用圆括号包裹它",
      "添加一个 loading 文件"
    ],
    "correctIndex": 0,
    "explanation": "私有文件夹让组件与路由并存而不被匹配，不同于路由组：路由组仍会为其子级建立路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "当静态文件夹和动态同级文件夹都能匹配同一个 URL 时，哪一个胜出？",
    "options": [
      "先创建的那个文件",
      "静态路径段，因为精确匹配优先",
      "总是动态同级，以便捕获值",
      "Next.js 在构建时抛出歧义错误"
    ],
    "correctIndex": 1,
    "explanation": "具体性排序优先选择字面量路径段而非参数，因此对于该精确路径，/blog/about 胜过 /blog/[slug]。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "route.ts 文件为其所在路径段的路由表条目贡献什么？",
    "options": [
      "一个在布局内渲染的页面",
      "一个复制到 public 的静态资源",
      "在该路径响应请求的 HTTP 方法处理器",
      "客户端导航状态"
    ],
    "correctIndex": 2,
    "explanation": "路由文件以响应而非界面终止路由，因此它们与 API 风格的端点相配。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "对于深层嵌套的页面，文件夹如何映射到 URL 路径段？",
    "options": [
      "URL 中只出现最深的文件夹名",
      "文件夹顺序在 URL 中反转",
      "嵌套深度最多为两层",
      "每个普通文件夹按层级顺序添加一个路径段"
    ],
    "correctIndex": 3,
    "explanation": "路径文本与文件夹层级一致，因此 app/a/b/c/page.tsx 自然地对应 /a/b/c。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "为什么 page.tsx 和 route.ts 不能共存于同一个路径段？",
    "options": [
      "该路径段不能既是被渲染的页面又是裸端点",
      "它们使用不同的语言",
      "总会有一个文件被静默忽略",
      "它们会使 URL 深度翻倍"
    ],
    "correctIndex": 0,
    "explanation": "一个路径段只有一种终端约定：要么是 HTML 界面，要么是原始响应，而此处的歧义将无法解决。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "如果一个 URL 在其路径段链中没有匹配的 page 或 route 文件，会发生什么？",
    "options": [
      "最近的布局单独作为页面渲染",
      "路由落入 not-found 处理",
      "自动替换为首页",
      "发出到父路径段的重定向"
    ],
    "correctIndex": 1,
    "explanation": "没有终端文件就没有可渲染的内容，因此框架转而调用 not-found 约定。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "not-found"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "布局的 children 属性代表什么？",
    "options": [
      "路由器的一组路由名称列表",
      "在该布局内部渲染的页面和嵌套段",
      "仅同一文件中编写的直接子组件",
      "该段的查询参数"
    ],
    "correctIndex": 1,
    "explanation": "children 是布局下方渲染的子树，正因如此，布局才是可组合的包装器，而不是终端页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "App Router 树的根布局受什么约束？",
    "options": [
      "如果页面提供了 html 和 body，它可以省略它们",
      "每个文件夹都需要自己的根布局",
      "它必须定义 html 和 body 标签，并且每个根需要一个",
      "它必须是客户端组件"
    ],
    "correctIndex": 2,
    "explanation": "因为根布局取代了旧的文档模板，所以文档骨架只由它负责一次。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "在当前版本中，动态段中的布局可以作为 props 接收哪些值？",
    "options": [
      "只有最终页面组件",
      "直接接收请求头",
      "来自 Pages Router 的路由实例",
      "其所在段的 params 和 children"
    ],
    "correctIndex": 3,
    "explanation": "布局与页面遵循相同的段模型，因此动态布局可以按参数值为共享 UI 划定范围。",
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
    "question": "在兄弟段之间导航时，模板与布局有何不同？",
    "options": [
      "段变化时布局会重新挂载；模板在每次导航时都会获得新实例",
      "模板保持挂载，而布局以新的 key 重新挂载",
      "它们是名称不同但内容相同的文件",
      "模板不能包含服务端组件"
    ],
    "correctIndex": 0,
    "explanation": "模板的重新挂载会为每个子级重置客户端状态和副作用，这适合需要在每个段获得全新 UI 的页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "在层级结构中，loading 和 error 文件相对于段布局位于何处？",
    "options": [
      "在布局之外且位于其上方",
      "在布局内部，包裹它所包含的页面部分",
      "仅在应用根目录",
      "在 page.tsx 文件内部"
    ],
    "correctIndex": 1,
    "explanation": "段边界嵌套在其布局内部，因此回退内容会替换内部内容，而共享外壳仍然保留。",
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
    "question": "为什么在布局中获取共享数据，而不是在每个子页面中获取？",
    "options": [
      "布局禁止子级获取数据",
      "子级不能是异步的",
      "在共同祖先中获取一次，可避免在兄弟节点间重复相同的查询",
      "布局数据会自动公开"
    ],
    "correctIndex": 2,
    "explanation": "在祖先处获取数据可以集中处理当前用户等公共需求，而叶子页面只获取其独有的数据。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "客户端组件布局如何渲染服务端组件子级？",
    "options": [
      "服务端子级在被包裹后会变成客户端代码",
      "布局必须是服务端组件才能接收子级",
      "子级必须序列化为 JSON",
      "从服务端组件父级把它们作为 children 传入，而不要把它们导入客户端文件"
    ],
    "correctIndex": 3,
    "explanation": "组合方式将已渲染的服务端内容作为 prop 穿过客户端边界传递，从而保持服务端与客户端的划分。",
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
    "question": "在其子级之间进行软导航时，嵌套布局的 UI 会发生什么？",
    "options": [
      "共享布局保持挂载，只有发生变化的那段重新渲染",
      "每次都会替换整个布局子树",
      "布局会作为 HTML 从服务器重新获取",
      "在布局卸载之前导航会被阻塞"
    ],
    "correctIndex": 0,
    "explanation": "局部渲染会复用祖先布局，从而保留其状态并避免重新发送共享外壳。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "一个路由树可以有多个根布局吗？",
    "options": [
      "不可以，构建会直接拒绝",
      "可以，当路由组把树划分为独立的根时",
      "仅在启用 Pages Router 时",
      "仅当一个根布局位于 src 中时"
    ],
    "correctIndex": 1,
    "explanation": "独立的组可以各自定义文档外壳，从而为公开区域和需要认证的区域提供不同的外壳。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "route-groups"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "没有指令的布局文件适用哪些默认设置？",
    "options": [
      "它会成为客户端组件",
      "它只在边缘渲染",
      "它是服务端组件，并且可以是异步的",
      "它不能接收 children"
    ],
    "correctIndex": 2,
    "explanation": "默认作为服务端的布局可以直接获取数据，交互性则通过提取小的客户端片段来添加。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "在 App Router 段中，名为 [productId] 的文件夹声明了什么？",
    "options": [
      "用于产品代码的私有文件夹",
      "用于产品页面的路由组",
      "捕获一个名为 productId 的值的动态段",
      "从 public 提供的静态文件夹"
    ],
    "correctIndex": 2,
    "explanation": "方括号把文件夹变成参数化段，因此任意单个路径片段都能匹配，并会暴露给页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "嵌套的动态段在 params 对象中如何呈现？",
    "options": [
      "作为一个拼接后的字符串",
      "只暴露叶子值",
      "按文件夹顺序组成数组",
      "作为以各文件夹名称为键的独立属性"
    ],
    "correctIndex": 3,
    "explanation": "每个带方括号的文件夹都会贡献一个命名字段，因此嵌套路由会分别收到每个捕获的值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "对于名为 [slug] 的段，generateStaticParams 必须返回什么？",
    "options": [
      "一个对象数组，每个路径对应一个包含 slug 值的对象",
      "完整 URL 的数组",
      "单个 slug 字符串",
      "第一个请求的 params"
    ],
    "correctIndex": 0,
    "explanation": "生成器会枚举参数组合，不完整的对象会由父段的值补全。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "dynamicParams: false 对已生成的动态路由有什么改变？",
    "options": [
      "所有动态值都会变成静态资源",
      "只存在已枚举的路径；其他路径返回 404，而不是按需生成",
      "该段不再接受 params",
      "生成在浏览器中进行"
    ],
    "correctIndex": 1,
    "explanation": "关闭按需生成后，构建时枚举的结果就是完整的，这适合有限的目录集合。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "在默认的 dynamicParams 行为下，一个从未生成过的值在首次请求时会发生什么？",
    "options": [
      "在重新部署之前返回 404",
      "重定向到最近的静态兄弟路径",
      "按需生成，然后被缓存",
      "渲染首页"
    ],
    "correctIndex": 2,
    "explanation": "默认行为允许惰性生成，因此新值会在请求时生成，随后被缓存。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "动态段中的哪些文件可以读取捕获的 params？",
    "options": [
      "只有根布局",
      "只有通过 hook 的客户端组件",
      "只有 route.ts 文件",
      "该段的 page、layout 和 generateMetadata"
    ],
    "correctIndex": 3,
    "explanation": "按段限定的文件共享相同的参数上下文，使布局和元数据能够对捕获的值作出反应。",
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
    "question": "在当前版本中，捕获的值如何传递给页面组件？",
    "options": [
      "通过一个需要 await 的 params promise",
      "以普通字符串同步传递",
      "仅通过 useSearchParams",
      "作为由 next/link 注入的 props"
    ],
    "correctIndex": 0,
    "explanation": "promise 建模的是可能动态变化的值，因此 await params 是有类型支持的标准访问方式。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "typescript"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "动态段如何处理包含编码为 %20 的空格的值？",
    "options": [
      "完全匹配失败",
      "捕获解码后包含空格的 \" \" 值",
      "把 %20 当作新的段",
      "自动重定向到经过 slug 化的 URL"
    ],
    "correctIndex": 1,
    "explanation": "URL 解码在捕获之前进行，因此编码字符会以真实值出现在 params 中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "为什么在把动态参数用作数据库键之前要先验证它？",
    "options": [
      "因为路由检查过，params 总是可信的",
      "params 从服务器加密到达",
      "路由只捕获形状；攻击者可以提供任意值",
      "验证会改变 URL 结构"
    ],
    "correctIndex": 2,
    "explanation": "动态段会匹配任何人的输入，因此是否存在的检查和授权检查仍然应该放在页面中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "data-fetching"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "generateStaticParams 可以放在布局中，以预渲染子级动态页面吗？",
    "options": [
      "不可以，只能放在 page 文件中",
      "只能放在路由处理器中",
      "只能放在客户端组件中",
      "可以，布局可以为动态子级导出它"
    ],
    "correctIndex": 3,
    "explanation": "静态生成参数可以在祖先处声明，从而覆盖布局下方嵌套的页面。",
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
    "question": "必需的捕获所有参数在页面中是什么类型？",
    "options": [
      "包含整个剩余部分的单个字符串",
      "记录段数量的数字",
      "始终为 undefined",
      "捕获到的段字符串组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "捕获多个片段自然会得到列表，因此页面通常会对数组进行 join 或 map。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "可选的捕获所有参数在父路径处有何不同？",
    "options": [
      "没有额外段时为 undefined",
      "它是空数组",
      "它是父文件夹名称",
      "匹配失败并返回 404"
    ],
    "correctIndex": 0,
    "explanation": "可选性通过缺失来表示，因此代码必须为裸父级 URL 处理 undefined。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "捕获所有段可以出现在路由处理器路由中吗？",
    "options": [
      "仅限 Pages Router 的 API 文件",
      "可以，捕获所有文件夹下的 route.ts 会收到数组参数",
      "不可以，处理器不能是动态的",
      "仅限 POST 请求"
    ],
    "correctIndex": 1,
    "explanation": "处理器遵循相同的段模型，因此通配 API 端点会像页面一样捕获剩余部分。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "route-handlers"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "对于捕获所有段，generateStaticParams 必须返回什么？",
    "options": [
      "每个路径一个扁平字符串",
      "完整的 URL 路径",
      "参数值为段字符串数组的对象",
      "带数字索引的对象"
    ],
    "correctIndex": 2,
    "explanation": "每个生成的组合都会提供整个数组，与运行时参数形状一致。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "static-generation"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "[...name] 中的名称是由框架固定的吗？",
    "options": [
      "它必须始终命名为 slug",
      "它必须与父文件夹匹配",
      "它在运行时被忽略",
      "任何合法的标识符名称都可以，并会成为参数键"
    ],
    "correctIndex": 3,
    "explanation": "文件夹名称由开发者选择，params 会以完全相同的键暴露捕获的值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "必需的捕获所有段与可选的捕获所有段在匹配上有何不同？",
    "options": [
      "必需的需要至少一个尾部段；可选的还能匹配裸父路径",
      "必需的匹配更少的 URL，但速度更快",
      "可选的仅适用于路由组",
      "它们是同义词"
    ],
    "correctIndex": 0,
    "explanation": "双方括号使尾部部分变为可选，这是唯一的匹配差异。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "捕获所有段在其文件夹层级中位于哪里？",
    "options": [
      "它后面可以跟普通子段",
      "作为终端文件夹，其子级不会被单独路由",
      "仅在应用根目录",
      "仅在路由组内部"
    ],
    "correctIndex": 1,
    "explanation": "因为它会消耗剩余部分，其下方的任何内容都无法再匹配，所以它是叶子约定。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "如果索引页面和可选的捕获所有段都声明父路径，会发生什么？",
    "options": [
      "可选的捕获所有段总是胜出",
      "索引页面会被静默忽略",
      "两者都声明 /docs，产生冲突，必须由开发者解决",
      "路由会在请求之间交替"
    ],
    "correctIndex": 2,
    "explanation": "一个 URL 对应两个终端页面会产生歧义，因此项目会为父路径选择其中一个。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "routing"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "编码的片段在捕获所有数组中如何传递？",
    "options": [
      "原始的百分号编码字符串",
      "一个拼接后的解码字符串",
      "仅第一个片段被解码",
      "解码后的段字符串"
    ],
    "correctIndex": 3,
    "explanation": "解码在捕获前按段进行，因此数组元素包含可读的值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "可选的捕获所有段在文档路由中的典型用途是什么？",
    "options": [
      "用一个组件提供文档索引和所有嵌套主题页面",
      "仅匹配 API 动词",
      "替换根布局",
      "处理静态资源请求"
    ],
    "correctIndex": 0,
    "explanation": "一个页面可以在 params 缺失时渲染索引，并在 params 存在时解析嵌套路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "路由组文件夹的主要用途是什么？",
    "options": [
      "在不影响 URL 的情况下组织路由和布局",
      "添加一个写在括号中的 URL 段",
      "使其页面变为私有",
      "将路由标记为 Edge Runtime"
    ],
    "correctIndex": 0,
    "explanation": "路由组会为了结构和布局作用域而划分路由树，同时保持地址不变。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "路由组与下划线私有文件夹有什么区别？",
    "options": [
      "路由组会隐藏其页面；私有文件夹则发布它们",
      "路由组的子项仍可路由；下划线文件夹则被排除在路由之外",
      "它们是可以互换的名称",
      "私有文件夹改为创建插槽"
    ],
    "correctIndex": 1,
    "explanation": "括号用于组织而不会退出路由，而下划线前缀则有意将整个子树从路由表中移除。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "project-structure"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "为什么路由组能够启用多个根布局？",
    "options": [
      "根布局会按文件夹自动复制",
      "路由组会禁用默认根布局",
      "每个组在共享同一 URL 空间的同时形成独立的根",
      "仅在组内部允许多个根"
    ],
    "correctIndex": 2,
    "explanation": "按组划分使得互不相交的 URL 区域各自终结于自己的文档外壳。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "当同一层级的两个组为相同的 URL 定义页面时会发生什么？",
    "options": [
      "按字母顺序排在最前的组会静默胜出",
      "两个页面会堆叠渲染",
      "请求会在两者之间交替",
      "出现路由冲突错误，因为一个 URL 将对应两个页面"
    ],
    "correctIndex": 3,
    "explanation": "URL 唯一性是不变的前提，因此重叠的组页面会被拒绝，而不是含糊地解析。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "路由组可以嵌套在其他文件夹或动态段内部吗？",
    "options": [
      "可以，路由组能出现在任意层级，以限定组织和布局的作用域",
      "不可以，路由组只存在于应用根目录",
      "仅存在于并行插槽内部",
      "仅存在于根布局旁边"
    ],
    "correctIndex": 0,
    "explanation": "路由组是适用于任意段的命名约定，因此只要结构有帮助，就能对大型子树进行分段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "在没有任何其他修改的情况下，将现有页面移入路由组会发生什么变化？",
    "options": [
      "其 URL 会增加组名",
      "其 URL 保持不变，但该组的祖先布局现在可能生效",
      "它不再可路由",
      "它变成一个并行插槽"
    ],
    "correctIndex": 1,
    "explanation": "这种移动对 URL 是中性的，但具有结构性，正因如此它能在不破坏链接的情况下重新限定布局的作用域。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "路由组可以包含自己的加载和错误边界吗？",
    "options": [
      "不可以，边界必须位于根目录",
      "组内只允许存在错误文件",
      "可以，共享回退可以限定到分组子树的作用域内",
      "组内的边界会应用于整个应用"
    ],
    "correctIndex": 2,
    "explanation": "段约定会在组内组合，因此回退 UI 可以按区域定制。",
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
    "question": "为什么要给组取描述性的名称，例如 (marketing) 和 (dashboard)？",
    "options": [
      "这些名称会成为读者看到的 URL 段",
      "名称决定渲染模式",
      "括号要求使用描述性名称才能路由",
      "它们向开发者记录意图，同时不会泄漏到面向用户的路径中"
    ],
    "correctIndex": 3,
    "explanation": "由于组在 URL 中不可见，有意义的名称只向维护者传达结构。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "路由组文件夹本身会响应对其父路径的请求吗？",
    "options": [
      "不会，仍由子段中的 page 文件提供该 URL",
      "会，它将其布局作为页面渲染",
      "仅当它包含布局时",
      "它会重定向到其第一个子项"
    ],
    "correctIndex": 0,
    "explanation": "组是透明的容器，因此其中的终端页面决定 URL 提供的内容。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "当各个区域需要不同的共享外围界面时，路由组如何提供帮助？",
    "options": [
      "通过为每个页面复制根布局",
      "通过让每个区域在 URL 中性的文件夹下拥有自己的布局",
      "通过全局禁用布局",
      "通过强制每个区域使用客户端组件"
    ],
    "correctIndex": 1,
    "explanation": "按组限定布局作用域是主要的结构收益，使公开与私有的外壳保持分离。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "带插槽的布局中特殊的 children 属性代表什么？",
    "options": [
      "插槽文件夹名称的列表",
      "主页面内容的默认插槽",
      "仅限客户端组件的子项",
      "匹配到的 route.ts 响应"
    ],
    "correctIndex": 1,
    "explanation": "children 是隐式的主插槽，而 @ 文件夹则作为额外的具名属性与之并存。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "default.tsx 在并行插槽文件夹内起什么作用？",
    "options": [
      "它成为插槽的 URL 页面",
      "它永久禁用该插槽",
      "当没有子路由匹配该插槽时，它提供回退 UI",
      "它为插槽导出元数据"
    ],
    "correctIndex": 2,
    "explanation": "回退文件会填充其 URL 未匹配的插槽，从而防止硬导航出现空缺。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "每个并行插槽都可以有独立的加载和错误文件吗？",
    "options": [
      "不可以，插槽共享同一个边界",
      "只有 children 插槽可以优雅地失败",
      "只允许错误文件，绝不允许加载文件",
      "可以，插槽是拥有各自约定的独立子树"
    ],
    "correctIndex": 3,
    "explanation": "每个插槽独立导航意味着独立的回退，因此一个缓慢的面板不必阻塞整个页面。",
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
    "question": "为什么要把并行路由与拦截路由结合起来实现模态框？",
    "options": [
      "为了在不同插槽中同时渲染页面及其模态覆盖层",
      "为了完全禁用 URL 变化",
      "因为模态框不能是组件",
      "为了避免需要布局"
    ],
    "correctIndex": 0,
    "explanation": "页面插槽保留底层内容，而被拦截的插槽显示对话框，这与照片流用户体验相符。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "在硬导航时，如果某个插槽既没有匹配的子页面也没有 default.tsx，会发生什么？",
    "options": [
      "之前的插槽内容会被永久保留",
      "该插槽会渲染其回退要求，通常会导致未匹配状态返回 404",
      "URL 会增加插槽名称",
      "该插槽会静默克隆 children 页面"
    ],
    "correctIndex": 1,
    "explanation": "没有回退时，框架无法为请求的 URL 填充该插槽，因此会发出未找到的信号。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "not-found"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "插槽文件夹名称如何才能在父布局中使用？",
    "options": [
      "通过直接导入文件夹路径",
      "通过 useSearchParams",
      "作为以该文件夹命名、但不含 @ 符号的属性",
      "作为页面上的 CSS 类"
    ],
    "correctIndex": 2,
    "explanation": "@ 前缀会被去除以形成属性名，按约定将文件夹接入布局组合。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "并行插槽可以包含自己的嵌套布局和页面吗？",
    "options": [
      "不可以，插槽只容纳单个组件",
      "只允许加载文件",
      "插槽不能包含页面",
      "可以，每个插槽都是一个拥有自身约定的完整子树"
    ],
    "correctIndex": 3,
    "explanation": "插槽的行为类似独立的路由树，包括自己的页面、布局和边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "在软导航中，插槽独立导航意味着什么？",
    "options": [
      "每个插槽都可以更改其子页面而不干扰其他插槽",
      "所有插槽必须一起导航",
      "插槽会被普通锚点替换",
      "只有浏览器 URL 变化"
    ],
    "correctIndex": 0,
    "explanation": "每个插槽各自维持状态，使得模态框打开时主信息流的滚动位置和内容保持不变。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "navigating"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "每个具名插槽都必须由父布局渲染吗？",
    "options": [
      "是的，未渲染的插槽会导致构建错误",
      "不，布局自行选择要放置哪些插槽属性",
      "只有 children 可以省略",
      "插槽会自动渲染在 children 上方"
    ],
    "correctIndex": 1,
    "explanation": "属性是可选的组合点，因此布局在某些视口下可以完全忽略某个插槽。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "在斜杠后输入插槽文件夹名称能直接访问插槽页面吗？",
    "options": [
      "能，/@team 就是它的 URL",
      "仅在开发环境中",
      "不能，@ 文件夹在任何层级都不是 URL 段",
      "仅对 GET 请求"
    ],
    "correctIndex": 2,
    "explanation": "插槽是为布局内部的组合而存在的，因此其名称永远不会出现在浏览器地址中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "在拦截文件夹名称中，(.) 前缀是什么意思？",
    "options": [
      "匹配应用根",
      "匹配向上两级",
      "匹配同一路由层级的段",
      "匹配所有剩余的段"
    ],
    "correctIndex": 2,
    "explanation": "点号约定从当前段开始计算相对层级，因此 (.) 指向它自己所在的层级。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "(..) 前缀指向什么？",
    "options": [
      "同一层级的段",
      "仅限根段",
      "捕获所有剩余部分",
      "当前文件夹上一层级的段"
    ],
    "correctIndex": 3,
    "explanation": "每多一个 .. 就会先上升一个层级，再进入指定的段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "从深度嵌套的文件夹出发，(..)(..) 指向什么？",
    "options": [
      "当前段之上两级",
      "同一层级",
      "同时指向每个父级",
      "根布局文件"
    ],
    "correctIndex": 0,
    "explanation": "重复上升会组合出相对定位，从而到达向上两个祖先的段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "无论嵌套多深，(...) 前缀指向什么？",
    "options": [
      "仅同级段",
      "应用根处的段",
      "最近的动态段",
      "任意位置所有同名的段"
    ],
    "correctIndex": 1,
    "explanation": "三个点表示绝对目标，无需再数祖先层级。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "拦截在什么时候生效？",
    "options": [
      "在硬加载和软导航中同样生效",
      "仅在构建期间",
      "仅在客户端软导航时",
      "仅在 Pages Router 中"
    ],
    "correctIndex": 2,
    "explanation": "服务器在冷加载时无法知道用户想要打开模态框，因此拦截是一种客户端导航行为。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "被拦截的文件夹会替换其 URL 对应的规范页面吗？",
    "options": [
      "会，它会删除真实路由",
      "仅在生产构建中",
      "它在所有地方都会替换",
      "不会，规范页面仍会服务硬加载；拦截只在软导航时叠加"
    ],
    "correctIndex": 3,
    "explanation": "可分享、可收藏的 URL 必须在冷加载时完整渲染，因此两条路由在设计上共存。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "哪些前缀是相对于包含拦截路由的文件夹的？",
    "options": [
      "(.) 和 (..) 从所在的段开始计算",
      "(...) 也从所在的段开始计算",
      "所有前缀都是绝对 URL",
      "前缀从根布局开始计算"
    ],
    "correctIndex": 0,
    "explanation": "相对前缀基于文件夹所在的位置解析，这决定了规范目标。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "拦截路由为模态框解决了什么用户体验问题？",
    "options": [
      "模态框无法更新 URL",
      "打开模态框时可以保留底层页面及其状态，同时显示可分享的 URL",
      "模态框需要独立的应用",
      "对话框不能包含链接"
    ],
    "correctIndex": 1,
    "explanation": "拦截会保留普通导航会破坏的背景上下文，同时保持深链接有效。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "在插槽布局中，被拦截的内容通常渲染在哪里？",
    "options": [
      "取代根布局的位置",
      "公共文件夹内部",
      "@modal 并行插槽内部",
      "作为 route.ts 响应"
    ],
    "correctIndex": 2,
    "explanation": "具名插槽是挂载点，使页面插槽能够保持背景路由不受影响。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "当用户通过软导航返回关闭被拦截的模态框时会发生什么？",
    "options": [
      "浏览器卸载应用",
      "规范页面替换背景信息流",
      "URL 被清除到根路径",
      "底层页面保留，其状态完好无损"
    ],
    "correctIndex": 3,
    "explanation": "因为背景从未卸载，返回时会恢复此前完全相同的上下文。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "为什么 next/link 渲染的是真正的 anchor 元素？",
    "options": [
      "因为 React 要求使用宿主元素",
      "为了完全避免客户端导航",
      "仅用于样式目的",
      "为了让链接在无 JavaScript 时、中键点击时以及辅助技术下都能正常工作"
    ],
    "correctIndex": 3,
    "explanation": "渐进增强意味着 href 仍作为普通文档链接工作，而 JavaScript 会将其升级为软导航。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "生产环境中静态路由和动态路由的预取有什么不同？",
    "options": [
      "静态路由会完整预取；动态路由只预取到最近的加载边界",
      "两者都从不预取",
      "动态路由预取得更激进",
      "预取只在开发环境中发生"
    ],
    "correctIndex": 0,
    "explanation": "预取深度与渲染成本相对应，因此动态页面预热的是外壳，而不是过期数据。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "performance"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "通过 Link 导航到新页面后，默认的滚动行为是什么？",
    "options": [
      "滚动位置被精确保留",
      "新页面从顶部开始",
      "页面滚动到页脚",
      "生产环境中禁用滚动"
    ],
    "correctIndex": 1,
    "explanation": "回到页面顶部符合人们对文档的常见预期，同时为类似标签页的界面提供了可选项来关闭该行为。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "现代 Link 组件如何处理它的子 anchor？",
    "options": [
      "开发者必须手动嵌套 a 元素",
      "除非设置 legacyBehavior，否则子元素会被忽略",
      "Link 在提供的内容外自行渲染 anchor",
      "Link 改为渲染一个 button"
    ],
    "correctIndex": 2,
    "explanation": "当前的 Link 负责渲染 anchor，因此手动嵌套 <a> 既无必要，还可能导致无效的标记。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Link 的 href 属性可以取哪些形式？",
    "options": [
      "只能是绝对的外部 URL",
      "只能是动态模式",
      "返回路径的函数",
      "字符串路径，或带有 pathname 和 query 的对象"
    ],
    "correctIndex": 3,
    "explanation": "对象形式会根据模式和结构化的查询值构建 URL，并对它们进行安全的编码。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "对于内部路由，为什么优先使用 Link 而不是普通 anchor？",
    "options": [
      "Link 支持客户端导航、预取和共享布局复用",
      "anchor 无法指向内部路径",
      "anchor 渲染更慢",
      "Link 会加密目标地址"
    ],
    "correctIndex": 0,
    "explanation": "这些框架特性依附于 Link，因此内部导航避免了整页重载，并复用已挂载的布局。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "当 Link 指向外部绝对 URL 时会发生什么？",
    "options": [
      "它会被重写为内部路由",
      "它渲染指向该 URL 的普通 anchor，不进行客户端路由",
      "预取会下载该外部页面",
      "外部链接会导致构建失败"
    ],
    "correctIndex": 1,
    "explanation": "外部目标会绕过路由器，表现得像普通 anchor，而内部目标则获得软导航。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Server Component 能否在不变成客户端文件的情况下渲染 Link？",
    "options": [
      "不能，Link 会强制导入方使用 use client",
      "只能在 route handler 中使用",
      "可以，Link 是框架提供给服务端树使用的客户端构建块",
      "只能在 Pages Router 文件中使用"
    ],
    "correctIndex": 2,
    "explanation": "框架提供的客户端组件可以被服务端组件导入，因此导航链接无需改变边界。",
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
    "question": "什么时候 Link 更适合使用 replace？",
    "options": [
      "对于应当堆叠历史记录的页脚链接",
      "仅适用于外部 URL",
      "只要目标是静态的就适用",
      "在登录或登出之后，此时返回不应重新进入认证页面"
    ],
    "correctIndex": 3,
    "explanation": "替换历史记录条目所建模的是一次状态转换，而不是用户选择访问的新位置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "对象形式 href 中的查询值必须以什么形式编码？",
    "options": [
      "由路由器为你序列化和编码的结构化值",
      "把带空格的原始字符串直接拼进 URL",
      "一个 JSON 数据块",
      "每个参数一个单独的 Link"
    ],
    "correctIndex": 0,
    "explanation": "结构化的 href 消除了手动编码的错误，包括值中保留字符带来的问题。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "App Router 的导航对象暴露了哪些方法？",
    "options": [
      "push、replace、back、forward、refresh 和 prefetch",
      "只有 push 和旧式的 reload",
      "getInitialProps 和浅层路由",
      "静态参数生成的控制手段"
    ],
    "correctIndex": 0,
    "explanation": "该钩子返回一个小巧的命令式接口，涵盖历史记录移动、缓存刷新和手动预取。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "在悬停时调用 router.prefetch 能达到什么效果？",
    "options": [
      "在点击之前没有任何作用",
      "它会预热目标路由，使之后的导航更快",
      "它会提交所有待处理的表单",
      "它会清空路由器缓存"
    ],
    "correctIndex": 1,
    "explanation": "手动预取用提前消耗的带宽换取可预期的下一步操作中的感知速度。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "router.refresh 与整页重载有何不同？",
    "options": [
      "它只清除浏览器缓存",
      "它会重新构建生产包",
      "它为当前路由重新请求服务端数据，同时保留客户端状态",
      "它会导航到首页"
    ],
    "correctIndex": 2,
    "explanation": "刷新会使过期的服务端载荷失效，而不会像文档重载那样卸载客户端树。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "为什么 App Router 中没有与 router.events 等价的机制？",
    "options": [
      "事件被移除了，且没有替代方案",
      "导航总是即时的",
      "事件只是碰巧仅存在于 Pages Router 文件中",
      "进度改用过渡、待定状态和 pathname 副作用来建模"
    ],
    "correctIndex": 3,
    "explanation": "并发渲染通过 React 原语而非单例路由器上的生命周期回调来暴露待定界面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "pages-router"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "在 App Router 中，筛选界面应如何在不重载文档的情况下更新搜索参数？",
    "options": [
      "调用 router.replace 并传入新的查询，同时禁用滚动",
      "修改 window.location.search",
      "仅通过表单 GET 编辑地址栏",
      "将参数存入 cookie"
    ],
    "correctIndex": 0,
    "explanation": "编程式 replace 会触发软导航，让服务端组件以新的 searchParams 重新渲染，同时保留滚动位置。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "data-fetching"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "useSearchParams 返回什么，它可以用在哪里？",
    "options": [
      "一个可在服务端组件中使用的可变 URL 对象",
      "在 Client Component 内返回 ReadonlyURLSearchParams，静态页面最好放在 Suspense 之下",
      "完整的请求头",
      "参数组成的 Promise"
    ],
    "correctIndex": 1,
    "explanation": "客户端钩子读取当前 URL，而静态生成需要一个边界，以便周围内容能预渲染。",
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
    "question": "前进和后退的历史导航会采用什么滚动行为？",
    "options": [
      "总是像新的 push 一样重置到顶部",
      "永久禁用滚动",
      "恢复该历史记录条目之前的位置",
      "滚动到页脚"
    ],
    "correctIndex": 2,
    "explanation": "历史记录恢复符合浏览器的预期，不同于默认从顶部开始的崭新导航。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "为什么导航钩子必须放在 Client Component 中？",
    "options": [
      "服务端组件无法渲染链接",
      "钩子是布局专用的",
      "路由器只存在于构建时",
      "钩子会读取浏览器位置和路由器状态，这些在服务端不可用"
    ],
    "correctIndex": 3,
    "explanation": "当前 URL 和命令式导航属于客户端关注点，因此服务端父组件改为传递回调或渲染 Link。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "在缓慢的软导航过程中，导航进行中的界面依赖什么？",
    "options": [
      "过渡以及让旧界面保持到准备就绪的分段加载边界",
      "来自 Pages Router 的路由器事件订阅",
      "window load 事件",
      "手动轮询 pathname"
    ],
    "correctIndex": 0,
    "explanation": "React 在下一分段流式传输时保持当前屏幕可交互，因此加载指示来自边界而非回调。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "loading-ui"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "usePathname 如何帮助实现活动链接的样式？",
    "options": [
      "它在导航前返回下一个预期路径",
      "它返回当前 pathname，让链接可以自我比较",
      "它会在不导航的情况下修改 URL",
      "它还会提供查询参数"
    ],
    "correctIndex": 1,
    "explanation": "将实时 pathname 与链接目标进行比较，是标记活动路由的可靠方式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "在 App Router 服务端代码中，redirect() 和 permanentRedirect() 使用哪些状态码？",
    "options": [
      "两者都用 301",
      "redirect 使用临时的 307，permanentRedirect 使用永久的 308",
      "两者都用 302",
      "200 并附带一个 Location 脚本"
    ],
    "correctIndex": 1,
    "explanation": "保留方法语义对表单提交很重要，因此 Next.js 的默认值区分了临时重定向和永久重定向。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "redirect() 是如何在 Server Component 中停止渲染的？",
    "options": [
      "通过返回一个特殊元素",
      "通过设置 window.location",
      "通过抛出控制流信号，框架将其转换为重定向响应",
      "通过结束 Node 进程"
    ],
    "correctIndex": 2,
    "explanation": "抛出异常让调用代码自然地中止；不加区分地捕获它会破坏导航约定。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-components"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "配置中的重写相对于文件系统的应用顺序是什么？",
    "options": [
      "所有重写都在每次文件检查之后运行",
      "文件系统总是优先于每个阶段",
      "阶段只影响外部 URL",
      "beforeFiles 在文件系统之前，afterFiles 在其之后，fallback 最后"
    ],
    "correctIndex": 3,
    "explanation": "这些阶段让较早的规则可以覆盖真实页面，或干净地回退到它们，从而实现有意的优先级控制。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "外部重写目标会对浏览器 URL 做什么？",
    "options": [
      "在代理内容的同时保持可见 URL 不变",
      "将其改为外部主机",
      "总是把主机追加为查询参数",
      "在开发环境之外会失败"
    ],
    "correctIndex": 0,
    "explanation": "重写是透明的服务端映射，这正是它们适合在一方路径背后代理 API 的原因。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "为什么 NextResponse.redirect 在 Route Handler 中需要绝对 URL？",
    "options": [
      "相对响应是无效的 HTTP",
      "该辅助函数会基于请求来源，从 URL 对象构建 Location 响应头",
      "重定向只在跨域时有效",
      "处理程序无法得知当前路径"
    ],
    "correctIndex": 1,
    "explanation": "传入 new URL(path, request.url) 可明确且安全地将目标锚定到传入请求的来源。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "为什么 Server Action 常在成功的变更之后进行重定向？",
    "options": [
      "为了自动重新提交表单",
      "为了隐藏 action 端点",
      "为了遵循 Post/Redirect/Get，使刷新不会重复变更",
      "为了绕过重新验证"
    ],
    "correctIndex": 2,
    "explanation": "PRG 将变更请求与查看请求分离，防止刷新时意外重复提交。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-actions"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "在配置的重定向目标中如何使用捕获的值？",
    "options": [
      "只能复用数字索引",
      "捕获内容会自动作为查询追加",
      "目标必须与来源完全相同",
      "来源中的名称会被替换到匹配的目标占位符中"
    ],
    "correctIndex": 3,
    "explanation": "模式参数会延续，从而以声明式的方式实现类似从 /old/:slug 到 /new/:slug 的迁移。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "对浏览器和缓存而言，临时重定向与永久重定向的实际区别是什么？",
    "options": [
      "永久重定向可能被激进地缓存，并可能变得难以撤销",
      "没有区别；浏览器对二者一视同仁",
      "临时重定向从不通过 HTTPS 发送",
      "永久重定向只保留 GET"
    ],
    "correctIndex": 0,
    "explanation": "缓存会遵循永久性，因此一个错误设置的永久重定向可能在配置修复很久之后仍然存在。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "代理代码可以在路由之前的哪里进行重定向？",
    "options": [
      "只在页面渲染之后",
      "在请求到达其路由之前，于代理执行期间",
      "只在 Client Component 中",
      "仅在构建时"
    ],
    "correctIndex": 1,
    "explanation": "代理在路由器之前运行，因此适合放置认证网关和语言环境规范化重定向。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "middleware"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "重写与代理到外部 API 的 route handler 有何区别？",
    "options": [
      "重写会改变可见 URL",
      "处理程序无法返回外部内容",
      "重写是声明式的配置映射；处理程序是带请求处理逻辑的代码",
      "重写需要认证请求头"
    ],
    "correctIndex": 2,
    "explanation": "对简单的映射选择配置重写、对逻辑选择处理程序，可以让关注点分离且更易读。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "服务端组件子树由服务器发送什么内容？",
    "options": [
      "仅发送它的 JavaScript 打包文件",
      "用于水合的源文件",
      "渲染后的 HTML，以及供客户端边界使用的序列化组件负载",
      "用于后续渲染的 WebSocket 连接"
    ],
    "correctIndex": 2,
    "explanation": "服务端组件负载描述了整棵组件树，使客户端组件能在正确的位置挂载，而无需把服务端代码发送到浏览器。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "为什么服务端组件处理自身数据时不需要基于副作用的加载状态？",
    "options": [
      "该框架禁止使用副作用",
      "数据总是通过 props 传入",
      "浏览器会预加载它们的查询",
      "它们在组件主体中用 await 等待数据解析完成后再运行"
    ],
    "correctIndex": 3,
    "explanation": "异步服务端渲染在渲染期间获取数据，因此由 Suspense 边界负责处理等待，而不是客户端副作用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "跨边界时哪种导入方向是有效的？",
    "options": [
      "服务端组件导入客户端组件",
      "客户端组件导入服务端数据库模块",
      "两个方向始终都有效",
      "服务端组件导入路由处理程序"
    ],
    "correctIndex": 0,
    "explanation": "服务端的父级可以渲染客户端的叶子节点，但客户端代码不得把仅限服务端的模块带入浏览器打包文件。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "server-only 包在被导入时能起到什么作用？",
    "options": [
      "它为浏览器 API 提供兼容实现",
      "如果被误导入客户端代码，它会抛出错误",
      "它加密数据库凭据",
      "它取代 use client 指令"
    ],
    "correctIndex": 1,
    "explanation": "这种防护性导入会把边界错误变成构建错误，而不是泄漏服务端代码。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "哪些值可以作为 props 从服务端组件传到客户端组件？",
    "options": [
      "任意类实例和打开的连接",
      "DOM 节点",
      "可序列化的数据，函数方面只有服务端操作是例外",
      "带有套接字的请求对象"
    ],
    "correctIndex": 2,
    "explanation": "props 会通过网络序列化，因此只有数据形状能保留下来；操作由框架以特殊方式引用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "服务端渲染的内容怎样才能出现在客户端包装组件内部？",
    "options": [
      "在客户端模块中导入服务端文件",
      "通过编译器标志转换它",
      "从 public 资源中加载它",
      "由服务端父级作为 children 传入"
    ],
    "correctIndex": 3,
    "explanation": "通过 children 组合，执行仍留在服务器上，而客户端包装组件在其周围提供交互式外壳。",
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
    "question": "动态服务端组件何时渲染？",
    "options": [
      "取决于路由：在服务器上按请求渲染，或在静态生成期间渲染",
      "只在浏览器中水合之后",
      "在 npm install 时",
      "只在 service worker 内部"
    ],
    "correctIndex": 0,
    "explanation": "两种模型下的渲染位置都在服务端；静态生成只是把这项工作前移到构建时。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "static-generation"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "服务端组件内部无法使用哪种浏览器能力？",
    "options": [
      "等待 fetch 结果",
      "读取 window.location 或 localStorage",
      "导入 CSS",
      "渲染 Link 组件"
    ],
    "correctIndex": 1,
    "explanation": "服务器上不存在浏览器全局对象，因此仅限客户端的 API 应放在客户端组件中。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "为什么服务端组件可以导入大型服务端库而不会使浏览器膨胀？",
    "options": [
      "打包器会把它们从所有打包文件中摇树移除",
      "大型库会自动从 CDN 提供",
      "它们的代码永远不会进入客户端打包文件",
      "导入默认是惰性的"
    ],
    "correctIndex": 2,
    "explanation": "被排除在客户端依赖图之外是架构上的保证，这让直接访问数据库的模式成为可能。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "performance"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "服务端组件可以通过直接导入来渲染另一个服务端组件吗？",
    "options": [
      "不能，组合需要客户端包装组件",
      "只能通过路由处理程序",
      "只能在页面路由器的页面中",
      "可以，服务端组件树在服务器上就像普通 React 一样组合"
    ],
    "correctIndex": 3,
    "explanation": "同一环境内的组合不受限制，这正是数据密集的子树能自然地嵌套在页面之下的原因。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "把客户端组件导入服务端组件会对导入方产生什么影响？",
    "options": [
      "它也会把导入方变成客户端文件",
      "它强制整个页面进行水合",
      "它禁用父级的服务端数据获取",
      "没有影响；只有被导入的模块及其自身的导入会加入客户端依赖图"
    ],
    "correctIndex": 3,
    "explanation": "边界是有方向的：该指令标记的是被导入的子树，而不是导入它的服务端父级。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "在应用路由器中，哪些能力需要客户端组件？",
    "options": [
      "钩子、事件处理程序和浏览器 API",
      "从数据库获取数据",
      "渲染静态标记",
      "导入 CSS 模块"
    ],
    "correctIndex": 0,
    "explanation": "交互性和浏览器状态存在于浏览器运行时，而这正是该边界选择加入的内容。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "页面请求时，客户端组件最初是如何交付的？",
    "options": [
      "只作为 JavaScript 交付，没有初始 HTML",
      "作为在服务器上渲染的 HTML，然后在浏览器中水合",
      "作为 public 中的静态文件",
      "由 service worker 在加载后交付"
    ],
    "correctIndex": 1,
    "explanation": "服务端渲染客户端叶子节点能带来即时的首次绘制，随后水合再补充交互性。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "为什么要把指令放在小的叶子节点上而不是大的父级上？",
    "options": [
      "叶子节点不能持有状态",
      "该指令只在叶子文件中有效",
      "更低的边界能让组件树中更多的部分留在服务端渲染，并排除在打包文件之外",
      "父级不能导入子级"
    ],
    "correctIndex": 2,
    "explanation": "最小化客户端子树是主要的打包优化，因此交互性被隔离在真正需要的地方。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "客户端组件导入的普通模块会怎样？",
    "options": [
      "它们保持仅限服务端",
      "它们从 CDN 加载",
      "它们在两端同等执行",
      "它们成为客户端依赖图和打包文件的一部分"
    ],
    "correctIndex": 3,
    "explanation": "客户端依赖图从边界开始是传递的，这就是为什么不能在那里导入服务端工具。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "客户端组件可以直接导入并渲染服务端组件模块吗？",
    "options": [
      "不能；服务端内容必须作为 children 或 props 从服务端父级传入",
      "可以，导入不受限制",
      "只有当它是异步的时候",
      "只用于布局"
    ],
    "correctIndex": 0,
    "explanation": "直接导入会把服务端代码拉进浏览器依赖图，因此组合改为把渲染好的内容向内传递。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "为什么服务端父级不能把普通的 onClick 函数传给客户端子级？",
    "options": [
      "函数总是可序列化的",
      "跨边界的 props 必须可序列化；服务端函数不是普通数据",
      "客户端子级禁止回调",
      "React 禁止内联处理程序"
    ],
    "correctIndex": 1,
    "explanation": "传输格式携带的是数据和操作引用，而不是来自服务器的任意闭包。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "在子级软导航期间，客户端组件布局中的状态会怎样？",
    "options": [
      "它会重置，因为布局会随页面一起重新挂载",
      "它会被复制到新页面",
      "它会保留，因为共享布局保持挂载",
      "它会被存储在 URL 中"
    ],
    "correctIndex": 2,
    "explanation": "持久化的祖先组件正是交互式外壳能在路由变化后继续存在的机制。",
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
    "question": "在组件库中，指令文件的导出边界对其导入意味着什么？",
    "options": [
      "包内的指令会被忽略",
      "库中的每个文件都需要该指令",
      "包必须改标记为仅限服务端",
      "带有该指令的库组件会被视为客户端入口点"
    ],
    "correctIndex": 3,
    "explanation": "发布出去的客户端组件带有该指令，因此使用方可以安全地从服务端组件树中导入它们。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "为什么页面路由器中的组件不需要该指令？",
    "options": [
      "页面路由器模型默认就是客户端渲染的页面，没有需要声明的服务端边界",
      "它们不能使用钩子",
      "在那里指令会导致构建错误",
      "页面始终是静态文件"
    ],
    "correctIndex": 0,
    "explanation": "该指令的作用是在默认服务端的组件树中选择加入客户端渲染，这是旧版路由器所没有的区别。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "pages-router"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "自动的 fetch 记忆化与数据缓存有何不同？",
    "options": [
      "记忆化在一次服务端渲染中去除相同 GET 请求的重复；数据缓存则跨请求持久化",
      "它们是同一个缓存",
      "记忆化持续一天",
      "数据缓存只适用于变更操作"
    ],
    "correctIndex": 0,
    "explanation": "请求范围内的去重可防止组件树中的重复工作，而持久缓存则完全服务于后续的渲染。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "预加载模式借助已缓存的 fetch 函数能实现什么？",
    "options": [
      "它为该资源禁用缓存",
      "它提前发起 fetch 而不等待，这样子级稍后可以等待同一个进行中的 Promise",
      "它把获取数据移到浏览器",
      "它强制动态渲染"
    ],
    "correctIndex": 1,
    "explanation": "提前调用加上稍后的等待，让网络时间与其他渲染工作重叠，从而消除人为的瀑布流。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "在应用路由器中，为什么要在渲染数据的组件内部获取数据？",
    "options": [
      "为了把所有数据获取集中到根布局",
      "因为页面无法接收 props",
      "这样加载边界就恰好作用于需要该数据的那个区块",
      "为了完全避开服务端组件"
    ],
    "correctIndex": 2,
    "explanation": "就近获取数据与按区块的 Suspense 天然配对，让较快的区块先于较慢的区块流式输出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "尽管有服务端获取，何时仍适合用 SWR 这类库进行客户端获取？",
    "options": [
      "始终用于公开的产品页面",
      "在 Next.js 应用中从不适用",
      "只用于页面路由器的 API 路由",
      "用于高度交互、按用户轮询或依赖浏览器状态的视图"
    ],
    "correctIndex": 3,
    "explanation": "新鲜度和交互性需求决定在哪一侧获取；两种方式都不是普遍正确的。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "服务端组件中，在信任响应体之前，代码在 fetch 之后必须做什么？",
    "options": [
      "检查 res.ok，并处理错误或抛出错误交给错误边界",
      "假定成功，因为 fetch 从不拒绝",
      "先解析 JSON，稍后再检查",
      "只在浏览器中重试"
    ],
    "correctIndex": 0,
    "explanation": "HTTP 错误会作为已完成的 fetch 结果返回，因此显式处理状态码可以防止把错误负载当作数据渲染。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "error-handling"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "服务端组件如何把 fetch 的 Promise 传给客户端组件？",
    "options": [
      "通过闭包捕获服务端的 fetch 函数",
      "在服务器上发起请求，并把 Promise 交给客户端的 use() 调用",
      "通过序列化 Response 对象",
      "通过在浏览器中加载服务端模块"
    ],
    "correctIndex": 1,
    "explanation": "流式传输 Promise 让请求时间与外壳渲染重叠，同时客户端在同一个结果上挂起等待。",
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
    "question": "何时顺序的 fetch 链是不可避免的，而不是瀑布流缺陷？",
    "options": [
      "当独立的调用用 await 一行行书写时",
      "从不；一切总能并行",
      "当第二个请求确实需要第一个结果作为输入时",
      "当组件是兄弟节点时"
    ],
    "correctIndex": 2,
    "explanation": "依赖关系决定顺序；被串行等待的独立兄弟请求才是需要修复的意外瀑布流。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "cache: \"no-store\" 让 fetch 选择退出什么？",
    "options": [
      "仅请求记忆化",
      "完全退出服务端渲染",
      "JSON 解析",
      "数据缓存和长期复用，将数据标记为按请求获取"
    ],
    "correctIndex": 3,
    "explanation": "no-store 是对必须在请求时读取的数据的显式新鲜度退出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "在应用路由器的数据模式中，变更操作相对于读取应放在哪里？",
    "options": [
      "读取放在服务端组件；变更放在服务端操作或路由处理程序中",
      "读取只放在路由处理程序；变更放在副作用中",
      "两者都只放在客户端组件中",
      "读取只放在中间件中"
    ],
    "correctIndex": 0,
    "explanation": "把读取与写入分离，能让渲染保持纯净，同时让变更拥有显式的服务端端点。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-actions"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "为什么在布局和页面之间共享一个已缓存的 getUser 函数，而不是获取两次？",
    "options": [
      "React 要求获取两次",
      "React cache() 让一次渲染中的重复调用共享同一个底层查询",
      "布局数据无法到达页面",
      "获取两次能提高一致性"
    ],
    "correctIndex": 1,
    "explanation": "对数据函数进行记忆化，使所有使用方在同一个结果上对齐，而无需重复查询。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "在 App Router 中，fetch 结果在概念上会依次经过哪些缓存层？",
    "options": [
      "仅浏览器 HTTP 缓存",
      "请求记忆化、Data Cache、Full Route Cache 和客户端 Router Cache",
      "仅 CDN 边缘缓存",
      "仅 React 状态"
    ],
    "correctIndex": 1,
    "explanation": "每一层优化的复用范围各不相同，从单次渲染过程一直到客户端导航。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "客户端 Router Cache 存储什么？",
    "options": [
      "服务器源文件",
      "数据库凭据",
      "用于软导航的路由负载，实现即时前进和后退",
      "仅图片变体"
    ],
    "correctIndex": 2,
    "explanation": "在客户端缓存已导航的路由，使历史记录回退感觉即时，而无需重新获取未变化的树。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "navigating"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "对 fetch 而言，Data Cache 条目的身份由什么构成？",
    "options": [
      "仅域名",
      "首个请求它的组件",
      "用户 IP 地址",
      "URL 以及相关 fetch 选项，例如标签和重新验证设置"
    ],
    "correctIndex": 3,
    "explanation": "选项会改变响应的新鲜度语义，因此必须参与条目的键控和失效方式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "对于静态路由，Full Route Cache 保存什么？",
    "options": [
      "构建时生成的渲染 HTML 和 RSC 负载",
      "仅 JavaScript 包",
      "实时的数据库连接",
      "客户端组件状态"
    ],
    "correctIndex": 0,
    "explanation": "存储整条已渲染的路由，使静态页面无需每次请求都重新渲染即可提供。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "诸如 \"hours\" 或 \"days\" 的 cacheLife 配置提供什么？",
    "options": [
      "缓存行的数据库索引",
      "打包了重新验证窗口和过期行为的命名预设",
      "仅客户端路由 TTL",
      "图片格式选择"
    ],
    "correctIndex": 1,
    "explanation": "预设用经过验证的陈旧窗口和过期窗口取代手工调整的数字，适配数据的波动性。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "\"use cache\" 指令可以放在哪里？",
    "options": [
      "任意同步客户端函数内部",
      "仅在 route.ts 的 GET 处理函数中",
      "服务器上异步函数或组件体的开头",
      "CSS 文件内部"
    ],
    "correctIndex": 2,
    "explanation": "缓存是一项服务器渲染特性，应用于异步工作产生可复用结果的地方。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "对于以不同参数调用的 \"use cache\" 函数，缓存键的差异由什么决定？",
    "options": [
      "参数被忽略，首个结果始终生效",
      "只有函数名重要",
      "每次调用条目都会过期",
      "序列化后的参数为每次不同调用形成不同条目"
    ],
    "correctIndex": 3,
    "explanation": "感知参数的键让一个缓存辅助函数安全地服务多种参数值。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "为什么 headers() 之类的动态 API 会让路由退出静态 Full Route 缓存？",
    "options": [
      "它们的值每次请求都不同，构建时渲染无法代表每位访问者",
      "它们只存在于开发环境",
      "它们会在全局禁用 Data Cache",
      "它们在生成环境中被禁止"
    ],
    "correctIndex": 0,
    "explanation": "每请求的输入与单一共享的预渲染负载冲突，因而被迫采用动态渲染。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "缓存数据上的标签与重新验证有何关系？",
    "options": [
      "标签只是装饰性标记",
      "revalidateTag 可在一次操作中使共享该标签的每个条目失效",
      "标签仅对图片有效",
      "标签名必须与路由名一致"
    ],
    "correctIndex": 1,
    "explanation": "基于标签的失效把跨页面的相关数据分组，避免逐路径的簿记。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "若缓存依赖当前用户的 \"use cache\" 结果，会带来什么风险？",
    "options": [
      "没有风险，用户安全地共享结果",
      "缓存会自动禁用自身",
      "若键忽略身份，一个用户的数据可能被提供给另一个用户",
      "用户必须按请求逐次选择加入"
    ],
    "correctIndex": 2,
    "explanation": "共享缓存要求键和作用域尊重每个用户的差异，否则私有数据会在访问者之间泄漏。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "调用 revalidatePath 实际上会对缓存内容做什么？",
    "options": [
      "立即在浏览器中重建每个页面",
      "删除路由文件",
      "将目标缓存条目标记为陈旧，使下一次请求重新生成它们",
      "强制所有用户硬刷新"
    ],
    "correctIndex": 2,
    "explanation": "失效是惰性的：昂贵的重新生成发生在下一次访问时，而不是在变更请求内部。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "fetch 级与段级重新验证的范围有何不同？",
    "options": [
      "它们是相同的设置",
      "段级 revalidate 只影响图片",
      "Fetch 级 revalidate 仅在构建时生效",
      "fetch 的 next.revalidate 使单个响应老化；导出的 revalidate 使整个路由段老化"
    ],
    "correctIndex": 3,
    "explanation": "选择更窄的范围可避免重新生成未变化的同级数据。",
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
    "question": "revalidatePath(path, \"page\") 的作用范围是什么？",
    "options": [
      "该路径上的特定页面",
      "应用中的每条路由",
      "仅该路径下的布局",
      "仅 API 路由处理函数"
    ],
    "correctIndex": 0,
    "explanation": "页面范围的失效只刷新叶子，而不必要地丢弃周围已缓存的布局。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "为什么要在重新验证 webhook 端点上校验共享密钥？",
    "options": [
      "校验只是装饰",
      "能调用它的任何人都可能强制重新生成或探测内部端点",
      "Next.js 始终信任 webhook",
      "密钥能提高缓存命中率"
    ],
    "correctIndex": 1,
    "explanation": "未认证的失效会带来拒绝服务和完整性风险，因此 webhook 必须像其他管理操作一样进行认证。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "对 ISR 访问者而言，过期后的 stale-while-revalidate 行为意味着什么？",
    "options": [
      "首个陈旧请求会阻塞直到重新生成完成",
      "所有访问者看到加载页面",
      "陈旧内容即时提供，同时后台进行重新生成",
      "路由在重建前返回 404"
    ],
    "correctIndex": 2,
    "explanation": "提供陈旧内容保护了延迟，接受在短暂窗口内显示上一版本。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "对于共享数据，标签相比仅按路径失效有何改进？",
    "options": [
      "标签取代认证",
      "标签只标记 HTML 文件",
      "标签会禁用基于时间的过期",
      "标签把跨众多页面复用的数据归为一组失效目标"
    ],
    "correctIndex": 3,
    "explanation": "共享组件在许多路由上渲染，因此按数据而非路径分组更符合依赖结构。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "用户要看到变化时，除了服务器重新验证，操作何时还应调用 router.refresh？",
    "options": [
      "当当前客户端路由负载已被缓存且必须重新请求时",
      "从不；服务器失效会自动更新已打开的客户端",
      "仅在编辑 CSS 之后",
      "仅适用于 Pages Router 页面"
    ],
    "correctIndex": 0,
    "explanation": "服务器的新鲜度不会重写已挂载的客户端树，因此显式刷新会获取新的负载。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "navigating"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "对 /blog/[slug] 这类动态模板，带 type \"page\" 的 revalidatePath 会做什么？",
    "options": [
      "只使包含方括号的字面 URL 失效",
      "重新生成所有匹配的已生成博客页面",
      "删除动态段",
      "只影响首页"
    ],
    "correctIndex": 1,
    "explanation": "模板匹配已生成页面的整个家族，这就是一次调用能刷新每篇文章的方式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "哪种模式能让变更及其可见结果保持一致？",
    "options": [
      "变更并依赖浏览器重新获取",
      "仅在客户端状态中变更",
      "变更后重新验证受影响的路径或标签",
      "在渲染后变更"
    ],
    "correctIndex": 2,
    "explanation": "使依赖该写入的读取失效，会在变更后立即关闭陈旧读取的窗口。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "按需重新验证是否消除了基于时间的重新验证的必要？",
    "options": [
      "是，标签使定时器过时",
      "定时器只存在于 Pages Router",
      "按需调用会按计划自动发生",
      "否；定时器覆盖你变更之外发生的变化，标签覆盖你自己的变化"
    ],
    "correctIndex": 3,
    "explanation": "外部编辑需要最终过期，而已知的写入可即时失效；两者相辅相成。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "在 Next.js 中静态生成期间会发生什么？",
    "options": [
      "页面在每位访问者的浏览器中渲染",
      "只生成 JavaScript 包",
      "路由在请求时由 CDN 生成",
      "HTML 在构建时预渲染并提供给请求"
    ],
    "correctIndex": 3,
    "explanation": "把渲染移到构建时消除了每请求的工作，这就是静态页面在 CDN 之后能廉价扩展的原因。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "哪种条件使路由保持可静态生成的资格？",
    "options": [
      "它只依赖构建时已知的数据，且没有每请求输入",
      "它为每位访问者使用 cookies",
      "它包含客户端组件",
      "它用 TypeScript 编写"
    ],
    "correctIndex": 0,
    "explanation": "静态输出对所有访问者必须是相同的，因此每请求的差异会强制动态渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "静态生成的页面仍然可以具有交互性吗？",
    "options": [
      "不可以，静态意味着没有 JavaScript",
      "可以，客户端组件在预渲染的外壳上进行水合",
      "只能通过单独的 SPA",
      "仅在部署之前"
    ],
    "correctIndex": 1,
    "explanation": "生成描述的是 HTML 从何而来；水合仍在浏览器中接通客户端的交互性。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "output: \"export\" 会从部署中移除什么？",
    "options": [
      "对 HTML 文件的需求",
      "客户端组件",
      "服务器特性，例如按需 ISR、动态路由处理函数和中间件行为",
      "静态生成本身"
    ],
    "correctIndex": 2,
    "explanation": "纯静态主机无法运行服务器代码，因此需要 Node 服务器的特性在导出中不可用。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "为什么在静态导出中 next/image 默认必须使用 unoptimized 模式？",
    "options": [
      "导出禁止 Image 组件",
      "CDN 无法提供图片",
      "静态页面无法引用远程文件",
      "优化器在请求时需要服务器"
    ],
    "correctIndex": 3,
    "explanation": "按需调整尺寸是服务器工作，因此导出的站点要么禁用它，要么自行处理图片。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "images"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "静态生成如何与个性化交互？",
    "options": [
      "个性化部分必须在静态外壳到达后于客户端获取或渲染",
      "个性化 HTML 为所有人预先烘焙",
      "静态页面在构建时读取 cookies",
      "每位用户获得单独的构建"
    ],
    "correctIndex": 0,
    "explanation": "一个共享外壳加客户端增量，是大部分为静态的页面的标准混合方案。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "在页面中读取 searchParams 会对其渲染模式产生什么影响？",
    "options": [
      "没有影响；查询字符串在构建时已知",
      "它使路由选择动态渲染，因为值在每次请求时到达",
      "它自动使路由成为客户端组件",
      "它要求 output export"
    ],
    "correctIndex": 1,
    "explanation": "依赖查询的输出无法在构建时完全确定，因此每次请求提供自己的值。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "navigating"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "为什么在自动检测之外还存在 force-static？",
    "options": [
      "为了禁用所有缓存",
      "为了把页面转换为客户端组件",
      "为了断言静态意图，缓存 fetch 并相应地对待动态 API",
      "为了跳过 TypeScript 检查"
    ],
    "correctIndex": 2,
    "explanation": "显式的静态意图能稳定那些即使触及 API、数据也应在构建时冻结的路由。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "output: \"export\" 的输出写入哪里？",
    "options": [
      "写入 .next 供服务器使用",
      "写入 public/ 与源资源并列",
      "写入 node_modules",
      "写入 out/ 作为可部署的静态文件"
    ],
    "correctIndex": 3,
    "explanation": "out 文件夹是静态主机直接提供的交付产物。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "当 generateStaticParams 返回 1,000 个 slug 时，构建数量会怎样？",
    "options": [
      "构建时生成 1,000 个预渲染页面",
      "所有 slug 共用一个页面",
      "页面仅在浏览器中生成",
      "在 slug 分页之前构建会失败"
    ],
    "correctIndex": 0,
    "explanation": "枚举是字面的：每种组合都会成为一个生成的路由，因此目录规模决定构建时间。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "增量静态再生成（ISR）的定义是什么？",
    "options": [
      "静态页面在过期后或按需在后台重新生成，无需完整重新构建",
      "每次请求都重新构建整个站点",
      "对预构建的 JSON 进行客户端渲染",
      "每次编辑内容都部署一次新构建"
    ],
    "correctIndex": 0,
    "explanation": "增量再生成按需更新单个过期的路由，既避免了持续重新构建，也避免了内容永远过期。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "static-generation"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "对路由导出 revalidate = false 意味着什么？",
    "options": [
      "它每秒都会重新生成",
      "它永不按时间过期；内容仅通过重新构建或按需失效而改变",
      "它会禁用该路由",
      "它会强制客户端渲染"
    ],
    "correctIndex": 1,
    "explanation": "false 会退出定时过期机制，同时保留主动失效的能力。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "对某个路由段来说，revalidate = 0 表示什么？",
    "options": [
      "在构建时永久冻结它",
      "只在周二重新生成",
      "退出静态缓存，使渲染变为动态",
      "仅使用路由缓存"
    ],
    "correctIndex": 2,
    "explanation": "零会禁用过期窗口，使每次请求都渲染新的服务器输出。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "哪些部署类型支持 ISR？",
    "options": [
      "仅托管文件的纯静态导出",
      "仅浏览器端的部署",
      "完全没有运行时的任意主机",
      "能够重新生成并缓存路由、具备服务器能力的部署"
    ],
    "correctIndex": 3,
    "explanation": "再生成是部署后触发的服务器工作，因此除静态文件之外必须存在运行时。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "deployment"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "按需触发与基于时间的 ISR 触发之间是什么关系？",
    "options": [
      "定时器捕获外部的漂移；标签和路径则立即失效已知的变更",
      "按需触发取代了设置定时器的必要",
      "按需触发只能通过重新构建实现",
      "定时器向 CMS 发送 webhook"
    ],
    "correctIndex": 0,
    "explanation": "两者叠加，既覆盖你已知的变更，也覆盖只有通过轮询过期才得知的变更。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "部署后才首次出现的动态值能否被 ISR 缓存？",
    "options": [
      "不能，未出现的值在重新部署前会返回 404",
      "能，按需生成会像其他 ISR 页面一样创建它，然后让它过期",
      "仅在 output export 时",
      "仅当它与某个静态同级项匹配时"
    ],
    "correctIndex": 1,
    "explanation": "惰性生成加上过期机制，对迟到的路由应用相同的生命周期。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "dynamic-routes"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "触发后台再生成的访问者是否一定能获得新内容？",
    "options": [
      "是，再生成会阻塞响应",
      "他们总是收到加载外壳",
      "否，该访问者通常会在再生成运行期间收到过期副本",
      "他们收到 503 重试页面"
    ],
    "correctIndex": 2,
    "explanation": "延迟保护正是提供过期内容的用意；新鲜度作用于后续请求。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "对于变化缓慢的目录，为什么倾向于较长的 revalidate 间隔？",
    "options": [
      "间隔越长总是意味着数据越新",
      "它会禁用 fetch 缓存",
      "它每小时强制完整重新构建",
      "它在近乎静态的服务成本与可接受的过期程度之间取得平衡"
    ],
    "correctIndex": 3,
    "explanation": "间隔的选择是一种新鲜度预算：罕见的变化只需罕见的再生成。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "在过期的确切那一秒，并发访问者会怎样？",
    "options": [
      "多数访问者继续获得过期内容，同时有一个再生成在后台进行",
      "所有人都会明显地被同一个重建锁阻塞",
      "该路由会短暂返回 404",
      "访问者被重定向到构建输出"
    ],
    "correctIndex": 0,
    "explanation": "后台再生成将刷新与面向用户的响应解耦。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "caching"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "ISR 与 SSR 有何区别？",
    "options": [
      "ISR 总是按请求渲染",
      "ISR 提供预生成的页面，并定期或按需刷新它们",
      "SSR 不能使用缓存",
      "ISR 只在浏览器中运行"
    ],
    "correctIndex": 1,
    "explanation": "两者都是服务器模式，但 ISR 在其新鲜度窗口内将渲染分摊到多个请求上。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "static-generation"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "对于 App Router 页面，流式传输会向浏览器发送什么？",
    "options": [
      "在每个组件完成之前什么都不发送",
      "先发送初始外壳，随后在挂起部分解析时发送分块",
      "仅发送 JavaScript 包",
      "总是以一个数据包发送完整文档"
    ],
    "correctIndex": 1,
    "explanation": "渐进式交付会尽早绘制已知外壳，稍后修补缓慢区域，从而提升感知速度。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "server-components"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "loading.tsx 与 Suspense 是什么关系？",
    "options": [
      "它完全取代 React",
      "它只在 Pages Router 中工作",
      "它自动将段页面包裹在 Suspense 边界中，并以该 UI 作为回退内容",
      "它会禁用流式传输"
    ],
    "correctIndex": 2,
    "explanation": "该文件约定是声明式的 Suspense 接线，作用域限于该段的页面内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "为什么要把 Suspense 边界放在靠近缓慢组件的位置？",
    "options": [
      "为了让获取开始得更晚",
      "为了缓存回退内容",
      "因为布局禁止边界",
      "这样只有缓慢区域回退，而快速的同级组件立即渲染"
    ],
    "correctIndex": 3,
    "explanation": "边界的粒度决定了页面中有多少内容要等待最慢的数据。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "如果总数据延迟不变，流式传输改善了什么？",
    "options": [
      "首字节时间和感知进度，而非总完成时间",
      "对用户而言没有可衡量的改善",
      "数据库查询速度",
      "打包体积"
    ],
    "correctIndex": 0,
    "explanation": "即便最后一个字节在同一时刻到达，早期绘制也会改变体验和 FCP 之类的指标。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "从流式传输的角度看，什么是部分预渲染？",
    "options": [
      "在客户端渲染每个路由",
      "预渲染静态外壳，并围绕它流式传输动态空洞",
      "禁用服务器缓存",
      "导出为静态文件"
    ],
    "correctIndex": 1,
    "explanation": "外壳从缓存中即时提供，而个性化或缓慢的空洞则按请求填充。",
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
    "question": "当流式组件在外壳已发送后抛出错误时会发生什么？",
    "options": [
      "整个文档中止，无法恢复",
      "浏览器自动重新加载",
      "最近的错误边界的流式替换内容会处理该区域",
      "头部已发送使得错误不可能发生"
    ],
    "correctIndex": 2,
    "explanation": "边界同样以流式传输，因此失败会被局部化，而不会使已刷出的内容失效。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "为什么缓慢的根布局会阻塞其下方页面的流式传输？",
    "options": [
      "布局总是最先流式传输",
      "Suspense 无法包裹布局",
      "页面会绕过布局",
      "嵌套在被等待的布局中的内容，在布局解析之前无法渲染"
    ],
    "correctIndex": 3,
    "explanation": "祖先先于后代渲染，因此缓慢的共享框架会拖慢一切，除非缓慢部分在内部获得自己的边界。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "layouts"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Suspense 回退内容本身可以是服务器组件子树吗？",
    "options": [
      "可以，回退 UI 像其他服务器内容一样渲染",
      "不可以，回退内容必须是字符串",
      "仅在 Pages Router 中",
      "仅在注水之后"
    ],
    "correctIndex": 0,
    "explanation": "回退内容是普通 React 元素，在与外壳相同的服务器渲染过程中生成。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "server-components"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "流式传输对传输层和服务器时序有什么要求？",
    "options": [
      "每个页面都使用 WebSockets",
      "在渲染继续进行时刷出的分块响应",
      "仅限 HTTP/1",
      "客户端轮询完成状态"
    ],
    "correctIndex": 1,
    "explanation": "可刷出的分块交付正是将并发渲染转化为渐进式绘制的关键。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "在软导航期间，loading.tsx 回退内容何时显示？",
    "options": [
      "仅在新页面完全加载之后",
      "在软导航时从不显示",
      "在目标段的页面流式传输时立即显示",
      "仅在浏览器后退时"
    ],
    "correctIndex": 2,
    "explanation": "即时加载状态正是该约定在客户端过渡中的意义所在。",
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
    "question": "Edge Runtime 提供什么样的环境？",
    "options": [
      "每个路由一个完整的 Node.js 进程",
      "服务器上的一个浏览器标签页",
      "在靠近用户的轻量级隔离环境中提供 Web 标准 API",
      "仅提供静态文件服务"
    ],
    "correctIndex": 2,
    "explanation": "隔离环境启动迅速并运行在访问者附近，以 Node API 的广度换取延迟优势。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Edge Runtime 代码的典型限制是什么？",
    "options": [
      "无法访问 fetch 或 Request 对象",
      "禁止使用异步函数",
      "无法进行流式响应",
      "诸如 fs 之类的 Node.js 内置模块不可用或受限"
    ],
    "correctIndex": 3,
    "explanation": "Web 标准接口有意排除了大多数 Node API，这决定了哪些工作适合放在边缘。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "如何让路由选择使用 Edge Runtime？",
    "options": [
      "从路由段导出 runtime = \"edge\"",
      "将文件命名为 edge.ts",
      "添加查询参数",
      "将其移入 public"
    ],
    "correctIndex": 0,
    "explanation": "段配置为该路由的处理程序和渲染选择运行时。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "为什么在边缘运行重定向和头部重写？",
    "options": [
      "它们需要数据库连接",
      "它们受益于贴近用户且冷启动成本极低",
      "它们必须在客户端渲染 React",
      "它们需要长期运行的进程"
    ],
    "correctIndex": 1,
    "explanation": "轻量的请求整形正是边缘的优势所在，可避免回源往返。",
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
    "question": "哪种隔离特性会影响边缘的全局变量？",
    "options": [
      "全局变量可在所有用户之间可靠持久化",
      "全局变量存储在 cookie 中",
      "隔离环境生命周期短暂，请求之间不能信任共享状态",
      "状态会即时复制到每个区域"
    ],
    "correctIndex": 2,
    "explanation": "短暂存在的隔离环境使模块级缓存在跨请求的正确性上不可靠。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "哪些工作通常应放在 Node.js 运行时而非边缘？",
    "options": [
      "设置重定向头部",
      "使用 Web Crypto 校验 JWT 签名",
      "从请求参数返回 JSON",
      "读取文件或使用 TCP 数据库驱动"
    ],
    "correctIndex": 3,
    "explanation": "文件系统和基于套接字的库需要边缘有意省略的 Node API。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "团队将重型代码迁移到边缘时会遇到什么令人意外的资源限制？",
    "options": [
      "有限的 CPU 和内存，适合短小轻量的工作",
      "每个请求的 CPU 时间不受限制",
      "不允许网络出口",
      "打包产物不能导入 React"
    ],
    "correctIndex": 0,
    "explanation": "边缘隔离环境优化的是启动速度与邻近性，而非长时间运行的计算。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "哪些 API 是 Edge Runtime 模型的原生 API？",
    "options": [
      "node:fs 和 child_process",
      "fetch、URL、Headers 和 Web Crypto",
      "Express 中间件",
      "仅 React DOM 服务器门户"
    ],
    "correctIndex": 1,
    "explanation": "标准 Web API 是与浏览器和 Web Worker 共享的受支持接口。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "对于突发流量，为什么边缘冷启动能胜过 Node 容器？",
    "options": [
      "边缘禁止使用容器",
      "边缘请求跳过 TLS",
      "隔离环境在毫秒级启动，无需引导完整进程",
      "Node 无法自动扩缩容"
    ],
    "correctIndex": 2,
    "explanation": "轻量级隔离是为突发且对延迟敏感的入口而设计的。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "deployment"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "在将 Node 路由处理程序迁移到边缘之前，必须检查什么？",
    "options": [
      "仅检查其导出名称",
      "其 CSS 导入",
      "其路由文件夹深度",
      "其依赖中是否使用了仅 Node 提供的 API 和原生模块"
    ],
    "correctIndex": 3,
    "explanation": "通常阻碍边缘迁移的是依赖兼容性，而非处理程序的形式。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "在 App Router 中，什么会创建 Route Handler 端点？",
    "options": [
      "名为 api.tsx 的组件",
      "返回 JSON 字符串的 page.tsx",
      "带有 export const GET 的 layout",
      "导出 HTTP 方法函数的 route.ts 文件"
    ],
    "correctIndex": 3,
    "explanation": "route.ts 上的方法导出就是端点契约，它与同一目录树中的页面渲染是不同的。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Route Handler 可以导出哪些 HTTP 方法？",
    "options": [
      "GET、POST、PUT、PATCH 和 DELETE 等",
      "永远只有 GET 和 POST",
      "只有以 P 开头的动词",
      "自定义动词需要 middleware"
    ],
    "correctIndex": 0,
    "explanation": "每个大写方法导出都对应那个动词，从而为每个路由段提供完整的 REST 接口。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "动态 Route Handler 如何接收路由段的值？",
    "options": [
      "来自全局路由单例",
      "通过第二个 context 参数中 await 后的 params",
      "仅来自查询字符串",
      "自动来自 cookie"
    ],
    "correctIndex": 1,
    "explanation": "Handler 与页面共用同一套路由段 params 模型，通过各自的 context 参数传递。",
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
    "question": "NextRequest 和 NextResponse 相比 Web 原生类型增加了什么？",
    "options": [
      "浏览器 DOM 访问",
      "自动的数据库客户端",
      "解析后的 nextUrl 辅助方法，以及 Web 类型上的 cookie 便捷操作",
      "客户端渲染"
    ],
    "correctIndex": 2,
    "explanation": "这些扩展简化了 URL 和 cookie 处理，而 handler 仍然是标准的服务端代码。",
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
    "question": "GET Route Handler 在什么情况下可以被静态缓存？",
    "options": [
      "从不；handler 永远是动态的",
      "仅在 Pages Router 中",
      "仅在配置 force-static 路由段时",
      "当它不使用 headers 或 cookies 之类的动态 API 时"
    ],
    "correctIndex": 3,
    "explanation": "可缓存性与页面遵循相同的动态 API 规则，并按每个 handler 单独评估。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "为什么 handler 是存放密钥和进行数据库写入的天然场所？",
    "options": [
      "它们在服务端运行，拥有完整的环境访问权限",
      "它们在每个访问者的浏览器中执行",
      "它们从 public 目录提供",
      "它们跳过身份验证"
    ],
    "correctIndex": 0,
    "explanation": "正是服务端执行，才让凭据和特权操作不会落到客户端。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "environment-variables"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "在控制流上，Route Handler 与 proxy middleware 有何不同？",
    "options": [
      "Handler 会自动继续到下一个路由",
      "Handler 为其路由段返回最终响应",
      "Middleware 渲染页面",
      "Handler 只在路由之前运行"
    ],
    "correctIndex": 1,
    "explanation": "区别在于终止与拦截：handler 给出应答，proxy 决定是否继续。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "middleware"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Route Handler 可以返回哪些响应类型？",
    "options": [
      "仅 React 元素",
      "仅重定向",
      "Web Response 对象，包括 JSON、文本和流",
      "仅 public 目录中的文件"
    ],
    "correctIndex": 2,
    "explanation": "Handler 首先是 HTTP 端点，因此标准的 Response 构造方式即可涵盖其输出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "为什么 route.ts 不能与 page.tsx 共存于同一路由段？",
    "options": [
      "文件大小限制",
      "TypeScript 禁止 JSON 页面",
      "Layout 会拒绝 handler",
      "一个路由段不能既是端点又是渲染页面"
    ],
    "correctIndex": 3,
    "explanation": "终态契约的冲突迫使每个路由段在 UI 与原始响应之间二选一。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "当一个请求的方法没有对应的导出 handler 时，会发生什么？",
    "options": [
      "Next.js 对该路由返回 405 Method Not Allowed",
      "它会落到 page.tsx",
      "它会被改写为 GET",
      "最近的 layout 会渲染"
    ],
    "correctIndex": 0,
    "explanation": "缺少的方法导出是明确的，因此不支持的动词会被拒绝，而不是被猜测。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Pages Router API 路由的 handler 签名是什么？",
    "options": [
      "一个默认导出的函数，接收 req 和 res",
      "具名的 GET 和 POST 导出",
      "一个接收 props 的 React 组件",
      "一个带 formData 的 Server Action"
    ],
    "correctIndex": 0,
    "explanation": "一个函数处理该文件的所有方法，因此方法分支要写在 handler 内部。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "在 Pages API 路由中，req.query 包含什么？",
    "options": [
      "仅动态路由段的值",
      "动态路由段的值与 URL 查询字符串合并后的结果",
      "解析为对象的 headers",
      "仅请求体"
    ],
    "correctIndex": 1,
    "explanation": "合并这两个来源很方便，但这也意味着需要小心路由段键与查询键之间的冲突。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Pages API handler 如何发送带自定义状态码的 JSON 响应？",
    "options": [
      "return Response.json(data, { status })",
      "通过渲染页面组件",
      "res.status(code).json(data)",
      "通过抛出一个对象"
    ],
    "correctIndex": 2,
    "explanation": "res 辅助方法链是 Pages Router 的惯用写法，与在 handler 中返回 Web Response 不同。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "Pages API 的请求体解析取决于什么？",
    "options": [
      "仅取决于客户端的 fetch 请求头",
      "handler 的文件扩展名",
      "什么都不取决于；请求体总是预先解析好",
      "请求的内容类型，除非将 bodyParser 配置为关闭"
    ],
    "correctIndex": 3,
    "explanation": "关闭解析器会暴露原始流，适用于 webhook 签名校验等场景。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Pages API 路由能把 React 组件作为响应渲染吗？",
    "options": [
      "不能，它通过 res 辅助方法返回 HTTP 数据",
      "能，JSX 是常见输出",
      "仅错误页面",
      "仅在使用 _app 包装时"
    ],
    "correctIndex": 0,
    "explanation": "API 文件是端点而非页面，因此输出是面向数据的响应。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "全捕获（catch-all）的 Pages API 文件如何暴露后续的路由段？",
    "options": [
      "作为 req.params 数组",
      "以全捕获名称作为数组放在 req.query 中",
      "仅第一个路由段",
      "完全不暴露；query 会排除它们"
    ],
    "correctIndex": 1,
    "explanation": "pages/api/docs/[...slug].ts 通过同一个合并后的 query 对象公开剩余部分。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "catch-all-routes"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "通常如何在 Pages API handler 中设置 cookie？",
    "options": [
      "通过 React 的 cookie hook",
      "在服务端的 localStorage 中设置",
      "通过在 res 上设置 Set-Cookie 响应头",
      "作为必需的 route.ts 导出"
    ],
    "correctIndex": 2,
    "explanation": "在 NextResponse 辅助方法出现之前，手动控制响应头是 Pages 的惯用做法。",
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
    "question": "哪个 config 导出可自定义 Pages API 路由的解析器行为？",
    "options": [
      "export const metadata",
      "export const runtime = \"edge\" only",
      "export const dynamicParams",
      "export const config = { api: { bodyParser: false } }"
    ],
    "correctIndex": 3,
    "explanation": "路由 config 是文档中给出的逃生通道，用于处理原始请求体或对大小敏感的端点。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "configuration"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "为什么 Pages API 路由中的方法处理是显式的？",
    "options": [
      "单个 handler 接收所有动词，因此分支处理和 405 响应由开发者负责",
      "框架会自动拒绝未知方法",
      "每种方法对应单独的文件",
      "GET handler 也会应答 PUT"
    ],
    "correctIndex": 0,
    "explanation": "与具名方法导出不同，默认函数这种形式把动词分发完全交给用户代码。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "将 Pages API 文件迁移为 Route Handler 会怎样改变其形态？",
    "options": [
      "handler 会变成 Client Component",
      "文件从 pages/api 移到 app 路由段，并导出方法函数",
      "req 和 res 辅助方法原样保留",
      "动态路由段会失效"
    ],
    "correctIndex": 1,
    "explanation": "迁移本质上是一次契约转换：从单个函数加辅助方法，转为返回 Response 的具名导出。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "当客户端代码导入 Server Action 时会发生什么？",
    "options": [
      "服务端函数会被复制进浏览器打包产物",
      "该导入会变成一个通过网络调用的远程引用",
      "客户端文件会变成服务端文件",
      "该函数会被内联为普通回调"
    ],
    "correctIndex": 1,
    "explanation": "Action 以可调用的引用形式跨边界传递，因此其实现得以保密在服务端。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Server Component 内联的 \"use server\" 函数能捕获什么？",
    "options": [
      "浏览器 DOM 节点",
      "客户端组件的状态 hook",
      "服务端作用域的变量，例如 props 和当前用户 id",
      "LocalStorage 的值"
    ],
    "correctIndex": 2,
    "explanation": "闭包在服务端形成，因此像实体 id 这样的绑定上下文无需经由客户端往返即可使用。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "如何为某一行的表单 action 提供额外参数？",
    "options": [
      "通过全局注册表",
      "仅从 URL 读取行数据",
      "为每一行导出一个 action",
      "在向下传递之前用 action.bind(null, id) 绑定参数"
    ],
    "correctIndex": 3,
    "explanation": "绑定会预设前置参数，使每一行的表单提交自己的标识。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "useOptimistic 与 Server Action 配合能实现什么？",
    "options": [
      "立即更新 UI，并在 action 失败或对账时回滚",
      "自动的数据库事务",
      "服务端缓存",
      "仅在服务端进行表单校验"
    ],
    "correctIndex": 0,
    "explanation": "乐观更新是位于 action 最终权威结果之上的客户端体验层。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "在 Server Action 内部，redirect 和 notFound 的行为是怎样的？",
    "options": [
      "它们会被静默忽略",
      "它们会抛出控制流信号，由框架作为导航处理",
      "它们返回 JSX 元素",
      "它们设置客户端状态"
    ],
    "correctIndex": 1,
    "explanation": "Action 共用服务端的导航原语，会以预期的响应中止执行。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "redirects-rewrites"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Server Action 可以向其客户端调用方返回哪些值？",
    "options": [
      "数据库连接",
      "DOM 元素",
      "可序列化的数据或校验状态",
      "打开的文件句柄"
    ],
    "correctIndex": 2,
    "explanation": "返回值像 props 一样跨线传输，因此 action 只能返回纯数据结果。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "在禁用 JavaScript 的情况下，渐进增强为 Server Action 表单带来了什么？",
    "options": [
      "什么也没有；表单无法提交",
      "客户端重载循环",
      "自动转换为 GET",
      "向 action 端点发出原生 POST，仍然能修改数据并得到响应"
    ],
    "correctIndex": 3,
    "explanation": "表单 action 是真正的 HTTP POST，因此无 JS 的流程虽然不够流畅，但仍可正常工作。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "\"use server\" 模块中哪些导出是有效的？",
    "options": [
      "仅异步函数，它们会变成 action 引用",
      "混合的常量和组件",
      "任意同步辅助函数",
      "React 组件"
    ],
    "correctIndex": 0,
    "explanation": "这个作用于整个模块的指令会把异步函数转换为端点；其他导出则没有线上的表示形式。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "为什么每个 Server Action 都必须执行自己的授权检查？",
    "options": [
      "因为 action 会无害地继承调用者页面的权限",
      "因为任何客户端都能直接调用该端点，绕过 UI 限制",
      "为了满足 TypeScript",
      "因为 action 在浏览器中运行"
    ],
    "correctIndex": 1,
    "explanation": "UI 限制只是表现形式，而端点才是信任边界，必须自行校验归属。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "在调用较慢的 Server Action 时，useTransition 如何提供帮助？",
    "options": [
      "它会缓存 action 的结果",
      "它对请求进行授权",
      "它会暴露 pending 标志，同时保持 UI 可响应",
      "它将其转换为 GET"
    ],
    "correctIndex": 2,
    "explanation": "Transition 会把服务端工作标记为非紧急，使当前界面在往返期间保持可交互。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "相对于渲染匹配的路由，proxy 代码在什么时候执行？",
    "options": [
      "在页面渲染完成之后",
      "仅在构建期间",
      "在请求完成之前，因此它可以重定向、重写或标记请求头",
      "仅在 Client Component 内部"
    ],
    "correctIndex": 2,
    "explanation": "在路由之前执行正是其全部价值所在：决策发生在昂贵的渲染或数据工作之前。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "matcher 配置控制什么？",
    "options": [
      "哪些路由获取数据",
      "生成的图片尺寸",
      "缓存标签名称",
      "proxy 究竟会为哪些请求路径运行"
    ],
    "correctIndex": 3,
    "explanation": "收窄 matcher 的范围，可以让从未需要拦截的路由免于承担每次请求的开销。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "configuration"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "在当前版本的 Next.js 中，什么取代了 middleware.ts 约定？",
    "options": [
      "一个导出 proxy 函数的 proxy.ts 文件",
      "app/api 中的 Route Handler",
      "布局级别的守卫",
      "仅构建时重定向"
    ],
    "correctIndex": 0,
    "explanation": "重命名是为了说明该文件会拦截并代理请求，而不是像 Express 中间件那样行事。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "proxy 如何在同一请求中把信息传递给下游的服务端代码？",
    "options": [
      "通过 localStorage",
      "在 NextResponse.next 上设置请求头",
      "通过 URL 哈希",
      "直接修改传入的请求对象"
    ],
    "correctIndex": 1,
    "explanation": "被覆盖的请求头是 proxy 通向页面和处理器的官方渠道。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "为什么要把 proxy 逻辑保持轻量？",
    "options": [
      "因为它运行在浏览器中",
      "为了减少 TypeScript 错误",
      "因为它会广泛地运行在匹配的请求上，繁重的工作会成倍增加延迟",
      "因为路由会缓存它的结果"
    ],
    "correctIndex": 2,
    "explanation": "缓慢的关卡会让每位访客在获得任何页面收益之前先付出代价，因此繁重的工作应放在路由中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "哪些请求头来源通常用于驱动 proxy 的区域设置或地区判断？",
    "options": [
      "仅 CSS 类名",
      "图片替代文本",
      "数据库行 id",
      "Accept-Language 以及转发的 host 或地区请求头"
    ],
    "correctIndex": 3,
    "explanation": "proxy 的决策正是建立在路由之前就可获得的请求元数据之上。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "为什么典型的 matcher 要排除 _next/static 和图片路径？",
    "options": [
      "对于不需要路由决策的静态资源，proxy 开销毫无意义",
      "这样静态资源就无法被提供了",
      "matcher 需要排除项才能解析",
      "图片必须绕过认证请求头"
    ],
    "correctIndex": 0,
    "explanation": "否定前瞻让从不需要把关的流量避开这道关卡。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "除了原样放行，proxy 还能对响应做什么？",
    "options": [
      "仅记录请求日志",
      "重定向、重写、设置 cookie 并添加响应头",
      "渲染 Client Component",
      "导出静态页面"
    ],
    "correctIndex": 1,
    "explanation": "返回精心构造的响应，是用于认证、i18n 和安全加固的拦截工具箱。",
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
    "question": "proxy 的重写在视觉上与它的重定向有何不同？",
    "options": [
      "无论哪种方式，用户看到的都没有变化",
      "重定向会隐藏目标主机",
      "重写保留可见的 URL；重定向会改变它",
      "重写在生产环境中总是失败"
    ],
    "correctIndex": 2,
    "explanation": "在两者之间做选择，就是选择地址栏是否如实反映目标地址。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "为什么在基于数据库的会话检查中要把 matcher 的范围收窄？",
    "options": [
      "matcher 能改善查询计划",
      "数据库要求 matcher 语法",
      "未匹配的路由会丢失它们的 cookie",
      "每个匹配的请求都要承担检查成本，宽泛的模式会让无关路由也付出代价"
    ],
    "correctIndex": 3,
    "explanation": "会话查询是每次请求都要付出的成本，只应为需要保护的区域把关。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "cookies"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "在 Next.js 中，向表单的 action 属性传入函数会启用什么？",
    "options": [
      "带查询参数的普通 GET 导航",
      "无需服务端调用的纯客户端校验",
      "自动的文件存储",
      "提交时调用接收 FormData 的 Server Action"
    ],
    "correctIndex": 3,
    "explanation": "函数形式的 action 会把原生提交变成 Server Action 的 POST，同时保留渐进增强。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "哪些 FormData 操作可以按输入名称获取已提交的字段？",
    "options": [
      "get 用于单个值，getAll 用于重复的名称，entries 用于迭代",
      "只能通过直接属性访问 formData.title",
      "在服务端使用 input.value",
      "cookies() 片段"
    ],
    "correctIndex": 0,
    "explanation": "按名称读取的方式与 HTML 表单的约定一致，也包括多值分组。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "既然客户端校验已经做得很完善，为什么仍然需要服务端校验？",
    "options": [
      "客户端校验是被禁止的",
      "直接请求可以完全绕过浏览器，因此端点必须重新检查",
      "服务端校验更快",
      "表单会自动序列化校验状态"
    ],
    "correctIndex": 1,
    "explanation": "浏览器能访问的任何端点，脚本也能访问，因此服务端检查才是权威的一层。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "useActionState 的 action 签名是什么？",
    "options": [
      "(formData) => 仅返回 result",
      "() => void，带有副作用",
      "(prevState, formData) => newState",
      "(event) => props"
    ],
    "correctIndex": 2,
    "explanation": "串联前一状态，可以让连续提交的错误或草稿连贯地累积起来。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "使用 useFormStatus 的组件必须位于何处才能观察某个表单？",
    "options": [
      "同一页面中的任意位置",
      "位于其上方服务端布局中",
      "在 Route Handler 中",
      "作为该表单内部的子级 Client Component"
    ],
    "correctIndex": 3,
    "explanation": "表单状态的作用域由表单嵌套决定，这就是提交按钮被抽取为子组件的原因。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "为什么在 Server Action 表单中更偏好带 defaultValue 的非受控输入？",
    "options": [
      "它们避免了每次按键都触发客户端重新渲染，并且在 hydration 之前也能工作",
      "受控输入不受支持",
      "它们会加密提交的值",
      "它们让 FormData 变得不必要"
    ],
    "correctIndex": 0,
    "explanation": "在提交之前，原生表单状态已经足够，这让输入保持轻量，也让无 JS 流程得以保留。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "action 应如何对待携带记录 id 的隐藏输入？",
    "options": [
      "作为完全可信的身份证明",
      "作为用户提供的数据，并据此校验归属",
      "自动视为仅服务端的值",
      "作为被忽略的元数据"
    ],
    "correctIndex": 1,
    "explanation": "隐藏字段在标记中可见，且可在传输途中被修改，因此归属检查始终是必需的。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "对于已选择文件的文件输入，formData.get 会返回什么？",
    "options": [
      "服务器磁盘上的字符串路径",
      "始终是 undefined",
      "一个包含名称、类型和字节的 File 对象，供校验和存储",
      "一个 base64 cookie"
    ],
    "correctIndex": 2,
    "explanation": "文件输入会以 File 条目出现，action 在将其持久化到任何地方之前必须先校验。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "同一表单中两个提交按钮的 name/value 对会怎样？",
    "options": [
      "始终只提交第一个按钮",
      "两个按钮始终都会提交",
      "按钮的值需要 JavaScript",
      "只包含被点击按钮的 name 和 value"
    ],
    "correctIndex": 3,
    "explanation": "提交者身份是原生表单编码的一部分，可区分保存还是删除之类的意图。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "为什么搜索框更偏好使用普通 HTML 表单而不是 Server Action？",
    "options": [
      "GET 表单会原生地以可分享的查询 URL 进行导航",
      "Action 无法接收文本",
      "搜索必须是纯客户端的",
      "Action 无法返回结果"
    ],
    "correctIndex": 0,
    "explanation": "让表单方法与用途相匹配（导航还是变更），可以在需要的地方保持 URL 可收藏。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "navigating"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "在 App Router 的服务端代码中如何访问 cookie 存储？",
    "options": [
      "通过 await 来自 next/headers 的 cookies()",
      "同步地从 window.document 读取",
      "在 Server Component 中通过 useCookies",
      "作为 route.ts 的导出"
    ],
    "correctIndex": 0,
    "explanation": "异步的 headers API 是服务端的入口，返回一个基于请求 cookie 的存储。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "headers"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "在哪些位置调用 cookies().set 才会生效？",
    "options": [
      "在 Server Component 渲染期间直接调用",
      "在会产生响应的 Route Handler 和 Server Action 中",
      "在 Client Component 中",
      "仅在布局文件中"
    ],
    "correctIndex": 1,
    "explanation": "设置 cookie 需要对响应的控制，而渲染 Server Component 并不具备这种控制。",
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
    "question": "httpOnly: true 会改变 cookie 的什么？",
    "options": [
      "它会加密值",
      "它会立即过期",
      "JavaScript 无法通过 document.cookie 读取它",
      "它只通过 HTTPS 发送"
    ],
    "correctIndex": 2,
    "explanation": "HttpOnly 是用于缓解 XSS 的会话 cookie 标志，使页面脚本无法读取它们。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "哪个选项会把 cookie 限制为安全传输？",
    "options": [
      "sameSite: \"lax\"",
      "httpOnly: true",
      "path: \"/shop\"",
      "secure: true"
    ],
    "correctIndex": 3,
    "explanation": "Secure 会把传输限制为 HTTPS，它是对 HttpOnly 的补充而非替代。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "在页面中读取 cookies() 会对静态渲染产生什么影响？",
    "options": [
      "它使该路由选择动态渲染",
      "没有影响",
      "它会在构建时缓存该值",
      "它会把页面转换为 Client Component"
    ],
    "correctIndex": 0,
    "explanation": "依赖请求的输入无法一次性为所有访客预渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "caching"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "如何可靠地让浏览器删除 cookie？",
    "options": [
      "仅删除服务端的存储条目",
      "通过以匹配的 name、path 和 domain 使其过期，例如 maxAge 0",
      "通过设置空的客户端变量",
      "通过清空 Router Cache"
    ],
    "correctIndex": 1,
    "explanation": "浏览器以 name 加上 path/domain 作为 cookie 的键，因此过期操作必须针对同一身份。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "sameSite 有助于缓解什么？",
    "options": [
      "缓慢的 DNS",
      "图片压缩开销",
      "通过限制跨站发送来缓解跨站请求伪造",
      "hydration 不匹配"
    ],
    "correctIndex": 2,
    "explanation": "站点作用域会限制浏览器在跨站请求中附带该 cookie 的时机。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "proxy 代码如何读写 cookie？",
    "options": [
      "仅通过 document.cookie",
      "它无法操作 cookie",
      "仅在构建时",
      "通过 Next 对象上的请求和响应 cookie 辅助方法"
    ],
    "correctIndex": 3,
    "explanation": "proxy 在服务端运行，被包装的请求/响应对象暴露了 cookie 访问能力。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "middleware"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "为什么大型认证载荷不适合放在单个 cookie 中？",
    "options": [
      "浏览器对每个 cookie 的大小限制约为 4KB，此外还有数量限制",
      "cookie 是未加密的文本",
      "cookie 每分钟都会过期",
      "服务器会拒绝 JSON cookie"
    ],
    "correctIndex": 0,
    "explanation": "大小和数量的上限，使会话设计倾向于小型令牌或服务端会话。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "对于不存在的名称，cookies().get 会返回什么？",
    "options": [
      "空对象",
      "undefined",
      "抛出的错误",
      "字符串 \"null\""
    ],
    "correctIndex": 1,
    "explanation": "可选语义让在读取 .value 之前检查是否存在变得自然。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "在 App Router 的服务端组件中，如何读取传入的请求头？",
    "options": [
      "从 document.head 的链接中读取",
      "通过 await next/headers 中的 headers()",
      "通过 usePathname",
      "仅从 cookies 存储中读取"
    ],
    "correctIndex": 1,
    "explanation": "异步的 headers API 将请求元数据暴露给服务端渲染代码。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "为什么服务端组件不能直接设置响应头？",
    "options": [
      "服务器上禁止使用头字段",
      "只有布局可以设置响应头",
      "渲染只返回内容，而不是响应控制；应使用配置、代理或处理程序的响应",
      "响应头必须是静态文件"
    ],
    "correctIndex": 2,
    "explanation": "修改响应头的正确层次是构造或拦截响应的位置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "next.config.js 中的 headers() 配置的是什么？",
    "options": [
      "页面读取的请求头",
      "客户端 fetch 的请求头",
      "图片响应格式",
      "应用于匹配路径的响应头"
    ],
    "correctIndex": 3,
    "explanation": "配置中的 headers 是按 URL 模式声明式地塑造响应。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "读取 headers() 会对页面的渲染产生什么影响？",
    "options": [
      "它使该路由进入动态渲染",
      "没有任何影响",
      "它使页面变成客户端组件",
      "它对路由进行静态优化"
    ],
    "correctIndex": 0,
    "explanation": "每次请求的元数据无法由单个构建时产物表示。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "为什么只在已知代理之后才信任 x-forwarded-* 请求头？",
    "options": [
      "它们是端到端加密的",
      "当没有可信代理覆盖它们时，客户端可以伪造这些头",
      "它们只存在于开发环境",
      "浏览器总是会移除它们"
    ],
    "correctIndex": 1,
    "explanation": "只有当基础设施本身追加这些信息时，转发的元数据才有意义。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "deployment"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "路由处理器在不使用 next/headers 的情况下如何访问请求头？",
    "options": [
      "无法访问",
      "通过 document.cookie",
      "通过 Web Request 上的 request.headers",
      "仅通过配置中的 headers()"
    ],
    "correctIndex": 2,
    "explanation": "处理程序收到的是原始请求，因此标准的请求头读取方式可直接使用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "headers() 返回的是什么类型的对象？",
    "options": [
      "一个普通的可变对象",
      "响应对象",
      "一个 cookies 的 Promise",
      "用于传入请求头的只读、类 Headers 对象"
    ],
    "correctIndex": 3,
    "explanation": "只读访问可防止传入的请求在渲染期间被意外修改。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "哪些响应头通常通过配置或代理集中设置？",
    "options": [
      "Cache-Control 以及 X-Content-Type-Options 等安全响应头",
      "对每位访问者都相同的 Set-Cookie",
      "流式页面的 Content-Length",
      "没有重定向的 Location"
    ],
    "correctIndex": 0,
    "explanation": "集中管理响应头策略，避免在每个路由处理器中重复配置缓存和安全加固。",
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
    "question": "内容协商如何利用请求头？",
    "options": [
      "通过检查图片的替代文本",
      "通过读取 Accept-Language 来选择本地化内容",
      "通过对 cookies 做哈希",
      "通过全局禁用静态生成"
    ],
    "correctIndex": 1,
    "explanation": "客户端能力相关的请求头让同一个端点可以提供适合该请求的变体。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "当请求头不存在时，h.get(name) 返回什么？",
    "options": [
      "空字符串",
      "字符串 \"undefined\"",
      "null",
      "抛出的错误"
    ],
    "correctIndex": 2,
    "explanation": "Web Headers 的语义对缺失的名称返回 null，调用方应处理这种情况。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "元数据如何在嵌套的段之间合并？",
    "options": [
      "只有根元数据保留",
      "子元数据会整体替换祖先的每个字段",
      "字段逐级继承，较近的段覆盖或扩展祖先",
      "按文件名首字母顺序合并"
    ],
    "correctIndex": 2,
    "explanation": "段继承让布局设置默认值，而页面可以细化具体字段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "除了路由参数，generateMetadata 还能接收什么？",
    "options": [
      "浏览器的本地存储",
      "客户端组件的状态",
      "仅静态字符串",
      "通过第二个参数接收父级已解析的元数据"
    ],
    "correctIndex": 3,
    "explanation": "访问父级元数据有助于基于祖先上下文构建一致的标题。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "对于使用相对社交图片路径的站点，为什么要设置 metadataBase？",
    "options": [
      "这样相对的 OG URL 就能解析为爬虫所需的绝对 URL",
      "为了压缩图片",
      "为了启用静态生成",
      "为了自动添加站点地图"
    ],
    "correctIndex": 0,
    "explanation": "社交分享抓取器需要绝对 URL，而 metadataBase 提供了用于解析的源。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "哪些元数据字段用于声明规范 URL 和替代语言 URL？",
    "options": [
      "openGraph.type 和 title",
      "alternates.canonical 和 alternates.languages",
      "icons.shortcut",
      "robots.index"
    ],
    "correctIndex": 1,
    "explanation": "alternates 块是存放规范化信号的结构化位置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "在当前 App Router 中，viewport 配置如何导出？",
    "options": [
      "作为 viewport 字符串放在 metadata 对象里",
      "仅通过 CSS 媒体查询",
      "作为独立的 viewport 导出，用于 width 和 theme-color",
      "放在 _document 的 head 标签中"
    ],
    "correctIndex": 2,
    "explanation": "viewport 相关关注点已从 metadata 中拆分出来，使每个关注点都有带类型的归属。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "robots 元数据控制什么？",
    "options": [
      "图片优化器指令",
      "路由处理器的缓存",
      "字体显示",
      "搜索引擎爬虫的索引指令，例如 index 和 follow"
    ],
    "correctIndex": 3,
    "explanation": "robots 字段会转换为爬虫针对某个段遵循的 meta 指令。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "如何为一个段生成多张社交图片？",
    "options": [
      "让 generateImageMetadata 为该约定文件返回多个图片描述符",
      "仅通过重复 openGraph.images 字符串",
      "通过 CSS 背景",
      "通过对 public 文件夹命名"
    ],
    "correctIndex": 0,
    "explanation": "图片约定可以从单个静态资源扩展到多个生成变体。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "当页面在设置了 description 的布局下仅设置 title 元数据时，会发生什么？",
    "options": [
      "整个布局的元数据被丢弃",
      "title 被覆盖，而继承的 description 保留",
      "父级的两个值总是胜出",
      "页面变成不被索引"
    ],
    "correctIndex": 1,
    "explanation": "合并是按字段进行的，这正是布局能提供持久默认值的原因。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "在 App Router 中，favicon 和图标声明来自哪里？",
    "options": [
      "仅来自 _document 中手写的 head 链接",
      "CSS @font-face 规则",
      "图标元数据字段以及 favicon.ico 或 icon 文件等文件约定",
      "路由处理器的响应"
    ],
    "correctIndex": 2,
    "explanation": "文件约定覆盖了常见图标，无需手写 link 标签。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "project-structure"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "为什么要缓存页面与其 generateMetadata 共享的数据？",
    "options": [
      "元数据无法获取数据",
      "页面和元数据总是在不同的进程中运行",
      "获取两次能提高新鲜度",
      "React cache() 可避免元数据与渲染之间的重复查询"
    ],
    "correctIndex": 3,
    "explanation": "两个使用方在同一次渲染中运行，因此带缓存的辅助函数能让它们保持一致且开销更低。",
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
    "question": "next/image 如何避免本地图片或已指定尺寸的图片产生布局偏移？",
    "options": [
      "它在加载后注入 CSS",
      "它延迟渲染直到字体加载完成",
      "它把每张图片裁剪成正方形",
      "已知的 width 和 height 会在像素到达前预留正确的宽高比空间"
    ],
    "correctIndex": 3,
    "explanation": "预留几何空间是防御 CLS 的手段，这也是普通模式下必须提供尺寸的原因。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "fill 属性对父元素有什么要求？",
    "options": [
      "父元素必须定位，图片才能填满其盒子",
      "没有要求；图片会自行定位",
      "父元素必须是客户端组件",
      "父元素需要在 JS 中设置固定的像素尺寸"
    ],
    "correctIndex": 0,
    "explanation": "绝对定位填充以最近的已定位祖先为参照，从而确定渲染尺寸。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "哪些图片应该设置 priority？",
    "options": [
      "页面上的每张图片",
      "首屏主视觉图片或 LCP 图片，应预加载而非懒加载",
      "仅页脚以下的图片",
      "仅远程图片"
    ],
    "correctIndex": 1,
    "explanation": "priority 把早期带宽用在首次绘制真正依赖的地方，而在其他地方则会造成浪费。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "何时 placeholder=\"blur\" 需要 blurDataURL？",
    "options": [
      "对于静态导入的图片",
      "从不需要",
      "对于优化器无法自动推导模糊哈希的远程图片",
      "仅在使用 fill 模式时"
    ],
    "correctIndex": 2,
    "explanation": "静态导入可以在构建时生成占位符，而任意远程 URL 则需要手动提供。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "quality 属性在哪些方面做权衡？",
    "options": [
      "图片尺寸与布局之间的取舍",
      "替代文本与文件格式之间的取舍",
      "priority 与懒加载之间的取舍",
      "压缩伪影与传输体积之间的取舍"
    ],
    "correctIndex": 3,
    "explanation": "较低的质量能减小对渐变不敏感内容的文件体积，但会在可见的保真度上付出代价。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "remotePatterns 条目可以约束哪些字段？",
    "options": [
      "protocol、hostname、port、pathname 和 search",
      "仅 hostname",
      "仅文件大小",
      "仅替代文本"
    ],
    "correctIndex": 0,
    "explanation": "细粒度的模式让团队可以只允许某个 CDN 子树，而不放开任意远程 URL。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "为什么 next/image 默认屏蔽 SVG？",
    "options": [
      "浏览器不支持 SVG",
      "SVG 中的脚本会带来 XSS 风险，因此需要显式启用并做净化",
      "SVG 无法调整大小",
      "布局不能包含矢量图"
    ],
    "correctIndex": 1,
    "explanation": "通过优化器提供用户上传的 SVG 是一个安全决策，而不只是格式问题。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "什么 alt 值表示图片对辅助技术而言只是装饰性的？",
    "options": [
      "完全省略 alt",
      "alt=\"image\"",
      "alt=\"\"，表示图片不传达任何信息",
      "在文本中重复出现的 alt=\"hero\""
    ],
    "correctIndex": 2,
    "explanation": "空的 alt 告诉屏幕阅读器跳过纯装饰性的媒体，而有意义的图片则应获得描述。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "浏览器如何为 next/image 在 srcset 候选中进行选择？",
    "options": [
      "它总是下载最大的",
      "服务器永久选定其中一个",
      "按文件名选择候选",
      "sizes 加上视口宽度和 DPR 共同指导选择合适候选"
    ],
    "correctIndex": 3,
    "explanation": "响应式提示将生成的宽度与渲染尺寸关联起来，避免在手机上下载过大的图片。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "默认的 loading=\"lazy\" 对首屏以下的图片有什么作用？",
    "options": [
      "它把屏幕外的图片推迟到接近时再加载，从而节省初始带宽",
      "它会阻塞所有渲染直到加载完成",
      "它会禁用优化",
      "它会紧急预加载这些图片"
    ],
    "correctIndex": 0,
    "explanation": "感知视口的懒加载让网络开销与访问者实际看到的内容相匹配。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "与 Google Fonts 的 CSS 链接相比，next/font 如何改变字体交付方式？",
    "options": [
      "它在构建时从应用自身的源托管经过优化的字体文件",
      "它在运行时仍然从 Google 请求字体",
      "它把字体转换成图片",
      "它禁用字体缓存"
    ],
    "correctIndex": 0,
    "explanation": "自托管消除了对第三方的请求和隐私依赖，同时启用了子集优化。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "为什么要在 Google 字体加载器上指定子集和字重？",
    "options": [
      "为了更改字体的族名",
      "为了把生成的文件限制在站点实际使用的字形和样式上",
      "为了启用客户端组件",
      "为了绕过字体文件的 TLS"
    ],
    "correctIndex": 1,
    "explanation": "载荷会遵循声明的需求，因此未使用的子集和字重永远不会被打包发送。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "next/font 结果上的 className 和 variable 有什么区别？",
    "options": [
      "它们是同义词",
      "variable 会下载额外的文件",
      "className 直接应用 font-family；variable 则暴露一个 CSS 自定义属性以便组合使用",
      "className 仅在 Pages Router 中有效"
    ],
    "correctIndex": 2,
    "explanation": "选择 variable 可以让 CSS 和工具类主题使用生成的字体族令牌。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "就交付体积和兼容性而言，首选哪种本地字体格式？",
    "options": [
      "EOT",
      "仅原始 TrueType",
      "SVG 字体",
      "WOFF2"
    ],
    "correctIndex": 3,
    "explanation": "WOFF2 在现代浏览器中压缩效果最好，因此本地配置通常交付它。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "adjustFontFallback 对其度量匹配的回退字体做了什么？",
    "options": [
      "调整回退字体的尺寸以匹配网页字体，减少切换时的偏移",
      "移除系统字体",
      "故意减慢字体加载",
      "禁用 preload"
    ],
    "correctIndex": 0,
    "explanation": "匹配回退字体的度量是针对切换期间的 CLS 的有针对性降低。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "在网页字体上设置 display: \"optional\" 会发生什么？",
    "options": [
      "文本会一直不可见，直到任意超时结束",
      "如果字体没有及时就绪，浏览器可能在该次浏览中使用回退字体",
      "字体会下载两次",
      "布局总是被阻塞"
    ],
    "correctIndex": 1,
    "explanation": "可选策略接受回退渲染，以在慢速网络上保护稳定性和速度。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "在模块中，字体加载器调用应该放在哪里？",
    "options": [
      "放在每个组件的渲染内部",
      "放在路由处理器内部",
      "放在模块作用域，以便共享同一个加载器实例",
      "放在 CSS 文件中"
    ],
    "correctIndex": 2,
    "explanation": "稳定的顶层初始化可以避免每次渲染都重建字体对象。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "可变字体的字重范围能给站点带来什么？",
    "options": [
      "每个字重一个单独文件",
      "失去粗体合成",
      "强制使用客户端组件",
      "用一个文件提供所声明轴范围内的所有字重"
    ],
    "correctIndex": 3,
    "explanation": "可变轴把许多静态文件合并为一个灵活的资源。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "哪些页面会下载仅在某个布局子树中使用的字体？",
    "options": [
      "仅包含该字体加载器样式的路由",
      "应用中的每个页面",
      "仅首页",
      "没有页面；字体从 CDN 缓存加载"
    ],
    "correctIndex": 0,
    "explanation": "字体交付会跟随引用它的组件，使未使用的路由保持精简。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "为什么 preload 的默认值适合主要正文字体？",
    "options": [
      "它会阻塞解析直到字体到达",
      "它提前获取关键字体文件，使首次绘制更早使用真实字形",
      "它禁用回退字体",
      "它把字体存储在 Cookie 中"
    ],
    "correctIndex": 1,
    "explanation": "提前获取符合常见的文本路径，而次要字体可以选择退出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "与 JSX 中普通的 script 标签相比，next/script 增加了什么？",
    "options": [
      "它在 SSR 渲染期间执行脚本",
      "它用策略调度第三方代码，并按 id 去重",
      "它消除了对 src URL 的需求",
      "它在 React 状态内部运行脚本"
    ],
    "correctIndex": 1,
    "explanation": "受管理的加载顺序和去重是该组件对外部脚本的核心价值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "默认的 Script 策略相对于水合在何时加载？",
    "options": [
      "总是在首次绘制之前",
      "仅在标签页关闭时",
      "在页面变为可交互之后，即水合开始时",
      "在静态生成期间"
    ],
    "correctIndex": 2,
    "explanation": "afterInteractive 在可见性与和应用程序自身关键 JavaScript 的竞争之间取得平衡。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "lazyOnload 策略用于什么？",
    "options": [
      "关键的内联主题代码",
      "水合前需要的脚本",
      "仅服务端的 SDK 调用",
      "将非必要的第三方脚本推迟到浏览器空闲时"
    ],
    "correctIndex": 3,
    "explanation": "空闲时加载使营销和分析标签远离关键路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "在 App Router 中，beforeInteractive 脚本可以放在哪里？",
    "options": [
      "放在根布局中，以便注入到初始 HTML 的 head 中",
      "任意页面组件",
      "放在路由处理器内部",
      "仅在错误边界中"
    ],
    "correctIndex": 0,
    "explanation": "水合前的注入必须发生在文档级别，而这只有根布局能控制。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "为什么内联的 Script 需要一个 id？",
    "options": [
      "id 为脚本设置样式",
      "框架按 id 对内联内容进行键控和去重",
      "id 加密内联代码",
      "浏览器要求所有脚本都有 id"
    ],
    "correctIndex": 1,
    "explanation": "没有稳定的标识，组件就无法区分同一个内联脚本和新的内联脚本。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "Script 上的 onLoad 回调可以用在哪里？",
    "options": [
      "直接在服务端组件中",
      "仅在 Pages Router 文档中",
      "在渲染该 Script 的客户端组件中",
      "哪里都不行；不支持回调"
    ],
    "correctIndex": 2,
    "explanation": "加载回调是浏览器事件处理器，因此承载它们的组件必须是客户端组件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Script 如何处理同一个 id 被渲染两次的情况？",
    "options": [
      "它会注入脚本两次",
      "它总是抛出重复键错误",
      "它合并脚本主体",
      "它去重，使该标识的脚本只加载一次"
    ],
    "correctIndex": 3,
    "explanation": "基于 id 的去重保护分析类标签免遭意外的双重执行。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "哪种策略适合必须在绘制前运行的一小段主题初始化代码？",
    "options": [
      "在根布局中内联使用 beforeInteractive",
      "lazyOnload",
      "afterInteractive",
      "不使用 Script 组件"
    ],
    "correctIndex": 0,
    "explanation": "避免错误主题的闪烁正是被限制在根布局中的交互前用例。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "css"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Script 上的 onReady 在 onLoad 之外还表示什么？",
    "options": [
      "服务端渲染已完成",
      "脚本在客户端导航时已加载，并已准备好交互",
      "构建已完成",
      "水合已全局成功"
    ],
    "correctIndex": 1,
    "explanation": "onReady 覆盖重复访问的场景，在这些场景中仅靠 onLoad 的语义会错过就绪状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "为什么在内容页面上把分析脚本移到 lazyOnload？",
    "options": [
      "为了保证在绘制前执行",
      "因为分析需要空闲回调",
      "为了让非关键跟踪远离关键渲染路径",
      "为了总是在 Worker 上运行它"
    ],
    "correctIndex": 2,
    "explanation": "推迟非必要的第三方脚本可以保护 LCP 和可交互性预算。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "在 App Router 中，真正的全局样式通常在哪里导入？",
    "options": [
      "分别在每个页面中",
      "仅在客户端组件内部",
      "在根布局中，以便应用到整个应用",
      "在 next.config.js 中"
    ],
    "correctIndex": 2,
    "explanation": "一次根导入即可建立共享基线，避免每个路由重复全局规则。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "CSS Modules 提供怎样的作用域保证？",
    "options": [
      "类名按约定保持全局唯一",
      "样式被内联到 JSX 中",
      "模块会禁用层叠",
      "生成的类名被限定在导入它的文件中"
    ],
    "correctIndex": 3,
    "explanation": "带哈希的本地名称可防止重用简短类标签的组件之间发生冲突。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "在 Next.js 项目中，哪个包能启用 Sass 样式？",
    "options": [
      "安装 sass 即可让 .scss 文件编译",
      "内置的 sass 编译器无需依赖",
      "Tailwind 完全取代 Sass",
      "仅靠 PostCSS 就能编译 SCSS"
    ],
    "correctIndex": 0,
    "explanation": "Sass 支持需通过其编译器包显式启用，之后文件遵循正常的导入规则。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Tailwind 如何与文档中描述的 App Router 最佳实践集成？",
    "options": [
      "通过指向 CDN 构建的 link 标签",
      "通过由根布局导入、包含 Tailwind 指令的全局样式表",
      "仅在 Pages Router 的 _document 中",
      "通过内联样式对象"
    ],
    "correctIndex": 1,
    "explanation": "一个全局入口即可为整个应用树提供工具类的生成。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "在 Next.js 的全局样式中，如何用 CSS 变量表达浅色和深色主题？",
    "options": [
      "仅通过 JavaScript 状态",
      "变量需要 CSS Modules 的哈希",
      "在 :root 上定义令牌，并在深色媒体查询或类下覆盖",
      "主题需要每页单独的全局样式"
    ],
    "correctIndex": 2,
    "explanation": "自定义属性让令牌级主题可供每个组件使用，而无需复制规则。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "在 App Router 中，可以从嵌套布局或组件导入全局 CSS 吗？",
    "options": [
      "永远不行；构建会拒绝它",
      "仅在 use client 下",
      "仅在 Pages Router 中",
      "可以，不过导入的全局样式仍会影响该打包产物渲染出的全部输出"
    ],
    "correctIndex": 3,
    "explanation": "这种灵活性是存在的，但为了清晰和可预测的顺序，更推荐放在根位置。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "第三方组件的 CSS 通常如何引入？",
    "options": [
      "在根布局或相关组件中从该包导入",
      "复制到 public 并手动链接",
      "作为内联样式对象嵌入",
      "由 next/image 获取"
    ],
    "correctIndex": 0,
    "explanation": "通过打包导入可使第三方 CSS 与 npm 依赖本身保持相同的版本。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "在 Next.js 的样式管道中，带 autoprefixer 的 PostCSS 贡献了什么？",
    "options": [
      "路由生成",
      "为编写的 CSS 添加厂商前缀并进行转换",
      "字体子集化",
      "服务端渲染"
    ],
    "correctIndex": 1,
    "explanation": "管道转换处理浏览器前缀这类作者不应手工维护的琐事。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "configuration"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "当特异性相同时，导入的样式表通常按什么顺序生效？",
    "options": [
      "总是按文件名首字母排序",
      "每次请求随机",
      "按打包层叠中导入的源码顺序",
      "CSS Modules 总是落败"
    ],
    "correctIndex": 2,
    "explanation": "层叠顺序是一种有意为之的工具，这就是为什么导入位置对覆盖很重要。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "为什么要把特定区块的全局样式隔离在路由组布局中？",
    "options": [
      "否则全局样式根本无法限定作用域",
      "路由组会让 CSS 仅在客户端生效",
      "根全局样式禁止区块存在",
      "为了把某个区块的重置样式和第三方样式限制在其子树打包产物中"
    ],
    "correctIndex": 3,
    "explanation": "在大型应用中，放置位置决定了哪些路由承载哪些全局载荷。",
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
    "question": "为什么 error.tsx 必须是客户端组件？",
    "options": [
      "客户端代码处理错误更快",
      "服务端组件无法抛出错误",
      "错误界面需要数据库",
      "错误边界是 React 的客户端概念，而且该文件会接收可交互的 retry 属性"
    ],
    "correctIndex": 3,
    "explanation": "边界组件存在于浏览器端的组件树中，因此这个约定文件会主动选择客户端渲染。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "某个分段自己的 error.tsx 会捕获哪些错误？",
    "options": [
      "来自页面以及该布局之下嵌套分段的错误",
      "来自其自身布局文件的错误",
      "根布局中的错误",
      "路由处理程序错误"
    ],
    "correctIndex": 0,
    "explanation": "该边界包裹的是布局内部的分段内容，因此布局本身不在它的保护范围之内。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "error.tsx 中的 retry 回调会尝试做什么？",
    "options": [
      "完整地重新加载浏览器",
      "重新渲染出错的分段，此时它可能会成功",
      "重新部署应用",
      "清除所有 cookie"
    ],
    "correctIndex": 1,
    "explanation": "重置该边界会重新执行该分段，从而为暂时性故障提供恢复途径。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "global-error.tsx 还承担了什么额外职责？",
    "options": [
      "它可以省略 html 和 body",
      "它处理 API 错误",
      "它必须自行渲染 html 和 body，因为根布局本身可能就是出错的地方",
      "它替代 not-found 页面"
    ],
    "correctIndex": 2,
    "explanation": "替代根布局意味着也要替代文档骨架。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "错误边界如何处理 redirect() 和 notFound() 信号？",
    "options": [
      "当作普通错误显示",
      "它们会变成警告横幅",
      "它们会让该分段变为空白",
      "它们会穿过导航处理，不会被当作故障捕获"
    ],
    "correctIndex": 3,
    "explanation": "控制流信号是框架的响应，而不是渲染失败，因此边界绝不能吞掉它们。",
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
    "question": "在生产环境中，遇到意外抛错时，错误对象包含什么？",
    "options": [
      "一个 digest 标识符，而敏感细节保留在服务器日志中",
      "向访客展示完整的服务器堆栈跟踪",
      "用于调试的数据库凭据",
      "什么都没有，错误会失去身份标识"
    ],
    "correctIndex": 0,
    "explanation": "生产环境只暴露一个 digest，而不会把内部细节泄露给浏览器。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "路由处理程序的故障与 error.tsx 有什么关系？",
    "options": [
      "error.tsx 会渲染它们的 JSON",
      "处理程序自己返回错误响应；页面边界只负责界面渲染",
      "处理程序会被最近的边界包裹",
      "处理程序中的错误会重定向到 /500 页面"
    ],
    "correctIndex": 1,
    "explanation": "不同种类的响应需要不同的故障处理面：一边是界面边界，一边是 HTTP 响应。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "route-handlers"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "instrumentation 的 onRequestError 钩子用来做什么？",
    "options": [
      "渲染错误界面",
      "捕获客户端点击",
      "将服务器请求错误上报给可观测性工具",
      "替代错误边界"
    ],
    "correctIndex": 2,
    "explanation": "集中式的请求错误上报为每个分段的界面补充了监控可见性。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "project-structure"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "为什么要把错误边界按分段划分，而不是用一个全局捕获？",
    "options": [
      "全局处理程序被禁止",
      "分段解析得更快",
      "否则错误无法跨越布局",
      "当某个分段出错时，局部后备界面能让无关的部分继续可用"
    ],
    "correctIndex": 3,
    "explanation": "细粒度的边界能限制影响范围，这正是嵌套对用户的实际收益。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "当某个分段的页面抛错并渲染其边界时，同级的其他页面会怎样？",
    "options": [
      "同级页面仍然可用，因为只有出错的分段被替换",
      "所有路由都失败",
      "导航会被锁定，直到 retry 成功",
      "布局会被全局卸载"
    ],
    "correctIndex": 0,
    "explanation": "边界的划分范围正是对路由级故障所作的隔离承诺。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "loading.tsx 如何与分段布局配合？",
    "options": [
      "它把布局内部的页面内容包裹在一个 Suspense 边界中",
      "它在加载时替代布局",
      "它在根布局之外渲染",
      "加载完成后它会变成页面"
    ],
    "correctIndex": 0,
    "explanation": "嵌套在布局内部，正是等待期间共享界面元素保持挂载的原因。",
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
    "question": "内容已经可用时，什么时候会跳过加载后备界面？",
    "options": [
      "首次访问时总是如此",
      "当路由负载已缓存或立即可用，因而不会出现挂起状态时",
      "仅在生产环境",
      "仅对客户端组件"
    ],
    "correctIndex": 1,
    "explanation": "后备界面只在任务挂起时显示；负载即时到达就无需过渡。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "caching"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "对于深层嵌套的路由，若多个祖先分段都定义了 loading 文件，哪一个会生效？",
    "options": [
      "始终只有根节点的那个",
      "全部叠加生效",
      "该子树中最近分段的 loading 文件",
      "按字母顺序排在最前的那个"
    ],
    "correctIndex": 2,
    "explanation": "按分段划分会选取最近的边界，这与文件夹层级的语义一致。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "routing"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "在触发 loading.tsx 的软导航过程中，URL 会怎样？",
    "options": [
      "在准备就绪之前停留在旧页面",
      "在加载完成前被清空",
      "仅在强制刷新时改变",
      "它立即更新，同时新分段显示其后备界面"
    ],
    "correctIndex": 3,
    "explanation": "即时加载状态把 URL 的更新与骨架屏反馈结合起来，以提升速度感。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "为什么骨架屏的尺寸要与即将到来的内容相匹配？",
    "options": [
      "为了在真实内容替换占位内容时尽量减少布局偏移",
      "为了节省带宽",
      "为了触发预取",
      "为了满足无障碍对比度要求"
    ],
    "correctIndex": 0,
    "explanation": "稳定的几何尺寸让替换在布局层面不可察觉。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "performance"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "loading.tsx 会处理页面抛出的错误吗？",
    "options": [
      "会，它会替代 error.tsx",
      "不会，错误会单独传播到错误边界",
      "仅处理网络错误",
      "仅在开发环境"
    ],
    "correctIndex": 1,
    "explanation": "挂起与失败是不同的状态，各有不同的约定文件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "加载状态能成为预取路由负载的一部分吗？",
    "options": [
      "不能，加载只在点击之后发生",
      "仅适用于静态导出",
      "能，即时加载状态可以随预取一起到达，用于软导航",
      "仅在 Pages Router 中"
    ],
    "correctIndex": 2,
    "explanation": "预取后备界面，正是数据到达之前导航显得即时的原因。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "linking"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "页面内部手动设置的 Suspense 边界与 loading.tsx 有何不同？",
    "options": [
      "它是相反的流式机制",
      "它无法渲染后备界面",
      "它仅在客户端生效",
      "它允许比整个分段更细的粒度"
    ],
    "correctIndex": 3,
    "explanation": "页面内的边界把等待范围限定到各个区块，而不是整个叶子分段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "并行插槽的 loading 文件会影响同级插槽吗？",
    "options": [
      "不会，每个插槽都在各自的边界后面流式渲染",
      "会，所有插槽一起等待",
      "只有 children 插槽可以加载",
      "各插槽共用一个 loading 文件"
    ],
    "correctIndex": 0,
    "explanation": "独立性正是并行区域的意义所在，包括它们的挂起状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "parallel-routes"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "当某个分段的 loading.tsx 显示时，什么仍然可以交互？",
    "options": [
      "页面上没有任何东西",
      "挂起分段周围的共享布局与导航",
      "只有浏览器的后退按钮",
      "挂起页面本身"
    ],
    "correctIndex": 1,
    "explanation": "持久存在的祖先分段保持活跃，是把边界放在布局内部的实际好处。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "当某个分段定义了自己的 not-found.tsx 时，其下未匹配的子级会渲染哪一个？",
    "options": [
      "永远只有根节点的那个",
      "沿分段树向上最近的 not-found 边界",
      "该分段的 loading 文件",
      "没有文件；框架默认值总是优先"
    ],
    "correctIndex": 1,
    "explanation": "与错误边界一样，not-found 边界会向上冒泡到最近的定义。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "当根目录没有自定义的 not-found.tsx 时会怎样？",
    "options": [
      "返回空白的 404 响应",
      "由首页替代",
      "使用框架默认的 404 界面",
      "请求会挂起"
    ],
    "correctIndex": 2,
    "explanation": "框架已有一个像样的默认实现，自定义文件是对该行为的完善，而不是启用它。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "notFound() 如何影响渲染？",
    "options": [
      "它返回一个 null 组件",
      "它记录一条警告后继续",
      "它重定向到首页",
      "它抛出一个信号，以 404 渲染最近的 not-found 边界"
    ],
    "correctIndex": 3,
    "explanation": "和 redirect 一样，notFound 是一种控制流，由框架转换成 not-found 响应。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "匹配到的 not-found 渲染通常带有哪个 HTTP 状态码？",
    "options": [
      "404",
      "200",
      "500",
      "302"
    ],
    "correctIndex": 0,
    "explanation": "资源缺失属于客户端错误，因此该状态码在语义上对爬虫和客户端都正确。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "布局与某个分段的 not-found.tsx 渲染是什么关系？",
    "options": [
      "not-found 会全局替代所有布局",
      "它和其他分段内容一样，在祖先布局内部渲染",
      "404 周围不允许有布局",
      "永远只有根布局保留下来"
    ],
    "correctIndex": 1,
    "explanation": "最近边界的渲染会保留周围的界面框架，除非根级或全局变体将其替换。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "为什么 catch 块必须重新抛出 notFound() 信号？",
    "options": [
      "为了改进日志记录",
      "TypeScript 要求如此",
      "吞掉该信号会渲染出一个错误成功的页面，而不是 404",
      "信号在捕获之后会过期"
    ],
    "correctIndex": 2,
    "explanation": "控制流异常就是其机制，因此通用的 catch 必须让它们通过。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "路由处理程序中遇到资源缺失时，应该如何表示？",
    "options": [
      "调用 notFound() 来渲染 HTML",
      "重定向到 /404 页面",
      "抛出到 error.tsx",
      "返回一个 404 Response，并附带该 API 的错误响应体"
    ],
    "correctIndex": 3,
    "explanation": "端点直接以 HTTP 表达；HTML 边界属于页面渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "route-handlers"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "实验性启用时，global-not-found 用于什么？",
    "options": [
      "处理完全不匹配任何路由的请求，即位于分段边界之外的情况",
      "替代所有分段的 not-found 文件",
      "为错误页面设置样式",
      "禁用默认的 404"
    ],
    "correctIndex": 0,
    "explanation": "真正未匹配的请求可能根本不会进入应用分段，因此可以由一个全局文件来处理。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "configuration"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "为什么在数据库查询未命中后调用 notFound()，而不是渲染空界面？",
    "options": [
      "空界面是 React 错误",
      "它能产生正确的 404 语义以及设计好的边界界面",
      "数据库要求如此",
      "它会触发 ISR 重新生成"
    ],
    "correctIndex": 1,
    "explanation": "为用户和爬虫提供正确的状态码，正是该信号的用途。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "data-fetching"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "Pages Router 的 404 处理与 App Router 的 not-found 如何对应？",
    "options": [
      "文件名和位置完全相同",
      "两者都不支持自定义",
      "Pages Router 使用 pages/404.tsx；App Router 使用分段的 not-found.tsx 边界",
      "App Router 需要一个 404.tsx 页面文件"
    ],
    "correctIndex": 2,
    "explanation": "随着路由模型的改变，该约定从一个页面文件变成了一个可冒泡的边界，名称也随之改变。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "pages-router"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "Next.js 测试指南推荐使用哪个工具来测试端到端的浏览器流程？",
    "options": [
      "仅在 jsdom 中使用 Jest",
      "只使用快照测试",
      "用 Playwright 驱动真实浏览器访问应用",
      "在单元测试中使用 curl"
    ],
    "correctIndex": 2,
    "explanation": "真实浏览器会检验路由、水合和网络行为，而 jsdom 对这些的模拟并不准确。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "什么样的环境适合 Next.js 组件的单元测试和组件测试？",
    "options": [
      "生产环境的浏览器集群",
      "只使用 Playwright 设备",
      "静态文件服务器",
      "对依赖 DOM 的客户端代码使用 Jest 或 Vitest 配合 jsdom"
    ],
    "correctIndex": 3,
    "explanation": "在模拟 DOM 中快速运行的测试可以覆盖组件逻辑，而浏览器中的真实表现则交给端到端测试。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "为什么要在 Node 环境中对 Route Handler 运行集成测试？",
    "options": [
      "Node 与服务器运行时一致，例如 fetch 和 headers API",
      "处理函数需要浏览器 DOM",
      "Vitest 总是需要 jsdom",
      "处理函数会渲染 React"
    ],
    "correctIndex": 0,
    "explanation": "让执行环境保持一致，就避免把被测的 API 本身用模拟替换掉。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "route-handlers"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "要对使用 next/navigation 钩子的组件做单元测试，必须模拟什么？",
    "options": [
      "手动模拟浏览器历史记录",
      "next/navigation 模块中的钩子，例如 usePathname",
      "服务器数据库",
      "Playwright 设备"
    ],
    "correctIndex": 1,
    "explanation": "这些钩子会读取路由上下文，而隔离渲染中并不存在该上下文，因此测试会对该模块进行打桩。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "navigating"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "为什么异步 Server Component 在普通的组件测试中会比较棘手？",
    "options": [
      "它们无法渲染文本",
      "测试库禁止异步",
      "它们会执行服务器端数据代码和框架上下文，而 jsdom 缺少这些",
      "React 要求必须使用 Playwright"
    ],
    "correctIndex": 2,
    "explanation": "Server Component 意味着需要 Next.js 运行时，因此许多场景更适合集成测试或端到端测试。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "server-components"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "Playwright 的 webServer 配置自动化了什么？",
    "options": [
      "类型检查",
      "图片优化",
      "只做数据库迁移",
      "在测试前启动应用服务器，并在本地复用它"
    ],
    "correctIndex": 3,
    "explanation": "生命周期管理让测试套件保持封闭独立，在 CI 中无需人工照看服务器。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "为什么端到端测试套件更倾向于使用 build 加 start，而不是 dev？",
    "options": [
      "生产模式与部署后的缓存、渲染和严格性行为一致",
      "开发服务器无法提供页面",
      "Playwright 只支持生产环境",
      "开发模式会禁用 JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "开发与生产之间的差异可能掩盖真实故障，也可能制造假故障，因此端到端测试应贴近部署环境。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "端到端测试用例之间应该如何隔离测试数据？",
    "options": [
      "在并行测试中共享一个可变账户",
      "为每个测试或工作进程播种全新的测试数据，或重置状态",
      "只读地使用生产数据",
      "禁用所有针对数据的断言"
    ],
    "correctIndex": 1,
    "explanation": "共享的可变状态会产生依赖执行顺序的不稳定失败，削弱对测试套件的信任。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "无障碍审计在 Next.js 测试策略中处于什么位置？",
    "options": [
      "只做人工审查",
      "完全无法自动化",
      "在组件测试和浏览器测试中使用 axe 断言之类的工具",
      "只在部署后用 Lighthouse"
    ],
    "correctIndex": 2,
    "explanation": "自动化审计能及早发现一类类违规问题，与人工的辅助技术审查互为补充。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "performance"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "在测试套件中，NODE_ENV=test 对变量的加载有什么影响？",
    "options": [
      "生产文件总是优先",
      "NEXT_PUBLIC_ 变量不再生效",
      "测试在浏览器中运行",
      ".env.test 文件会以测试专属的优先级参与加载"
    ],
    "correctIndex": 3,
    "explanation": "针对特定环境的 dotenv 文件为测试套件提供了自己的配置层。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "哪种部署目标支持完整的 Next.js 功能集？",
    "options": [
      "任意静态文件托管服务",
      "只有 CDN 边缘缓存",
      "只有浏览器存储",
      "具备 Node.js 能力、可运行生产服务器的服务器或平台"
    ],
    "correctIndex": 3,
    "explanation": "Server Actions、ISR 和动态路由都需要运行时，而静态托管无法提供。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "output: \"standalone\" 会生成什么？",
    "options": [
      "一个经过追踪的最小服务器包，只包含需要的文件和 server.js 入口",
      "源代码树打包后的压缩文件",
      "只有静态 HTML",
      "自动生成一个 Docker 镜像"
    ],
    "correctIndex": 0,
    "explanation": "追踪会把运行时产物缩减到生产服务器实际需要的部分。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "next-config"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "除了 standalone 输出之外，哪些文件夹常常需要复制到容器镜像中？",
    "options": [
      "只有 node_modules",
      ".next/static 和 public，用于存放被追踪服务器未打包的资源",
      "src/app 源码",
      "测试和测试数据"
    ],
    "correctIndex": 1,
    "explanation": "standalone 追踪涵盖服务器文件，而静态资源和 public 文件则另行处理。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "对于已部署的 Node 服务器，生产环境的密钥应该放在哪里？",
    "options": [
      "提交到仓库中的 .env.production",
      "NEXT_PUBLIC_ 变量",
      "平台环境变量，或运行时注入的密钥管理器",
      "放在 public 资源里"
    ],
    "correctIndex": 2,
    "explanation": "在运行时注入可以让密钥不进入构建产物，并且无需重新构建就能轮换密钥。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "什么情况下应该使用自定义服务器而不是 next start？",
    "options": [
      "对于标准部署，总是使用自定义服务器",
      "任何情况下都不要",
      "只用于静态导出",
      "需要集成现有 HTTP 服务器或中间件栈，而 Next.js 的代理无法表达时"
    ],
    "correctIndex": 3,
    "explanation": "在真正的混合架构中，自定义服务器用框架的便利换取与生态系统的集成。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "为什么带哈希的 _next/static 资源适合不可变缓存？",
    "options": [
      "基于内容的哈希文件名会随字节变化而变化，因此旧 URL 可以安全地永久缓存",
      "内容变化时它们的 URL 从不改变",
      "CDN 会忽略它们",
      "浏览器无法缓存 JS"
    ],
    "correctIndex": 0,
    "explanation": "不可变性之所以安全，正是因为新的构建会为变化的代码块生成新的 URL。",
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
    "question": "一个通过代理在 /portal 下提供服务的应用应如何配置？",
    "options": [
      "手动重命名路由",
      "设置 basePath \"/portal\"，让链接和资源都带上该前缀",
      "把文件移动到 portal 文件夹",
      "代理会自动剥离前缀，无需任何配置"
    ],
    "correctIndex": 1,
    "explanation": "在框架层面添加路径前缀，可以让生成的 URL 在挂载代理之后保持一致。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "在部署中，健康检查端点能为负载均衡器提供什么？",
    "options": [
      "更快的构建",
      "图片优化",
      "一条开销很小的路由，用于探测就绪状态而无需渲染繁重的页面",
      "自动扩缩容的保证"
    ],
    "correctIndex": 2,
    "explanation": "轻量级探测把进程是否存活与整页渲染的开销分离开来。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "route-handlers"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "为了静态托管的好处，output: \"export\" 牺牲了什么？",
    "options": [
      "静态生成本身",
      "TypeScript 支持",
      "客户端组件",
      "仅限服务器的功能，例如 Route Handler、ISR 重新生成和 Server Actions"
    ],
    "correctIndex": 3,
    "explanation": "选择静态文件托管，就意味着放弃所有在请求时执行服务器端的能力。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "为什么在部署中把生产构建视为不可变的产物？",
    "options": [
      "这样已验证可用的构建可以原样重新部署或回滚",
      "为了让回滚变慢",
      "因为 .next 必须在运行中编辑",
      "为了避免使用环境变量"
    ],
    "correctIndex": 0,
    "explanation": "产物不可变使发布可复现，回滚只需切换指针，而无需重新构建。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "Next.js 如何在各路由之间拆分 JavaScript 的加载？",
    "options": [
      "按路由自动进行代码分割，只发送页面需要的代码块",
      "用一个巨大的包服务所有路由",
      "所有代码都内联到 HTML 中",
      "按名称从 CDN 下载包"
    ],
    "correctIndex": 0,
    "explanation": "基于路由的分割让初始负载与所访问的页面范围成正比。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "对于首屏之外的一个繁重组件，next/dynamic 能实现什么？",
    "options": [
      "它会将该组件进行两次服务器渲染",
      "它在需要时才懒加载该代码块，而不是放进初始包",
      "它会移除其中的 TypeScript",
      "它会将该组件永久转换为静态 HTML"
    ],
    "correctIndex": 1,
    "explanation": "延迟加载的代码块用稍后的一次请求换取更精简的关键路径。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "client-components"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "为什么把数据密集的组件改为 Server Component 能改善客户端性能？",
    "options": [
      "服务器代码在浏览器中执行更快",
      "它会全局禁用客户端水合",
      "它繁重的依赖永远不会进入客户端包",
      "它会缓存到 localStorage 中"
    ],
    "correctIndex": 2,
    "explanation": "将这些依赖排除在包外，对交互式页面而言直接减少了下载和解析成本。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "LCP、INP 和 CLS 分别衡量什么？",
    "options": [
      "大绘制类型、网络数据包、缓存大小",
      "登录转化率、安装量、会话数",
      "包数量、路由数、字体数",
      "最大内容绘制的时间、交互响应性和布局偏移量"
    ],
    "correctIndex": 3,
    "explanation": "这三项核心指标分别对应加载、响应性和视觉稳定性这几种用户体验。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "打包分析能揭示哪些仅扫一眼 import 语句无法发现的信息？",
    "options": [
      "打包后究竟哪些实际依赖占据了绝大部分体积",
      "只统计文件名",
      "服务器响应时间",
      "Cookie 大小"
    ],
    "correctIndex": 0,
    "explanation": "通过实测代码块的构成，可以把优化指向真正影响负载的部分。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "为什么在做性能优化时要检查服务器端的 fetch 日志？",
    "options": [
      "日志可以取代性能剖析",
      "它们能暴露未命中缓存的调用和拖慢 TTFB 的串行瀑布",
      "它们只在开发环境中有意义",
      "fetch 从不影响核心指标"
    ],
    "correctIndex": 1,
    "explanation": "渲染延迟往往源于网络的编排方式，而这在 fetch 层面的证据中可见。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "data-fetching"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "把每个图片都标记为 priority 有什么危险？",
    "options": [
      "图片不再被优化",
      "替代文本会消失",
      "预加载之间的竞争可能让真正的 LCP 资源和关键资源得不到带宽",
      "路由变成动态的"
    ],
    "correctIndex": 2,
    "explanation": "priority 是对早期带宽的稀缺占用，而不是一个笼统的质量标记。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "哪些内置转换无需额外插件就能减小生产环境的负载体积？",
    "options": [
      "只有 CSS",
      "都不存在",
      "只有在处理函数中手动 gzip",
      "代码压缩、传输压缩，以及框架对图片、字体和脚本的优化"
    ],
    "correctIndex": 3,
    "explanation": "默认配置已经覆盖了常见的转换，因此精力应放在它们遗漏的例外情况上。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "optimizePackageImports 如何帮助大型图标库或工具库？",
    "options": [
      "它把 barrel 导入改写成直接路径，从而更好地进行 tree-shaking",
      "它更快地下载字体",
      "它禁用打包",
      "它缓存路由"
    ],
    "correctIndex": 0,
    "explanation": "当导入解析到实际使用的具体模块时，barrel 文件带来的开销就消失了。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "为什么除了实验室中运行 Lighthouse，还要测量真实用户的核心指标？",
    "options": [
      "实验室工具被禁止使用",
      "真实数据能捕捉实验室遗漏的设备、网络和缓存差异",
      "指标只因字体不同而不同",
      "真实用户总是与限速配置一致"
    ],
    "correctIndex": 1,
    "explanation": "生产环境的遥测数据能验证实验室中的收益在真实条件下是否仍然成立。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "一个 CI 任务在全新的克隆上依次执行以下命令。服务器在响应请求之前必须先完成什么？\n\n```\nnpm ci\nnpm run build\nnpm run start\n```",
    "options": [
      "不需要其他步骤；start 也会执行构建",
      "构建会生成 .next 输出，随后由 start 提供服务",
      "必须再次运行 create-next-app 脚手架",
      "start 脚本会按需编译 TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "next start 提供的是生产构建产物，因此它依赖前一步 next build 生成的输出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "开发者在空文件夹中运行 `npx create-next-app@latest billing --typescript`。与纯 JavaScript 脚手架相比，会多出什么？",
    "options": [
      "只有 pages 路由、没有 app 文件夹",
      "billing 的数据库结构",
      "tsconfig.json 以及支持 TypeScript 的初始文件",
      ".next 中的生产编译产物"
    ],
    "correctIndex": 2,
    "explanation": "该标志让模板启用 TypeScript，因此项目会包含编译 .ts 和 .tsx 模块所需的配置与带类型的入口文件。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "在一台新笔记本上，`npx next --version` 打印出一个版本号，但项目并未安装 next 依赖。这个版本号能告诉团队什么？",
    "options": [
      "它证明项目的依赖已经安装",
      "它是从 package.json 读取的",
      "它保证 npm ci 会通过",
      "它可能来自临时下载的包，并不能说明本项目的任何情况"
    ],
    "correctIndex": 3,
    "explanation": "npx 可以即时下载并运行包，因此它的输出并不能验证项目本身是否声明并安装了 next。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "一个项目只包含返回 \"Storefront\" 的 `app/page.tsx`，没有 pages 文件夹。执行 `npm run build` 之后，生产环境中哪个 URL 会提供该标题？",
    "options": [
      "/",
      "/page",
      "/app",
      "在添加路由文件之前没有任何 URL"
    ],
    "correctIndex": 0,
    "explanation": "app 目录中的根级 page.tsx 定义了根路由段，因此它在站点根路径上提供。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "开发者启动 `npm run dev`，发现 3000 端口已被一个旧的预览进程占用，Next.js 于是提供了另一个端口。关于这个新会话，下列哪项正确？",
    "options": [
      "它会失败，因为同一时间只能有一个开发服务器",
      "它在新选择的端口上提供相同的代码",
      "它会与旧的预览进程合并",
      "它会悄悄把流量转发到 3000 端口"
    ],
    "correctIndex": 1,
    "explanation": "每个开发进程都绑定自己的端口并监听自己的文件，因此新实例可通过启动时打印的端口访问。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "一个普通的 Vite React 项目在没有安装 Next.js 的情况下从 \"next/link\" 导入 `Link`。开发服务器启动时会发生什么？",
    "options": [
      "Next.js 组件可在任何 React 打包器中正常工作",
      "Vite 会自动下载 Next.js",
      "模块解析失败，因为 next/link 未安装",
      "该导入被忽略，渲染为 span 元素"
    ],
    "correctIndex": 2,
    "explanation": "next/link 随 next 包一同发布，因此导入它需要该依赖，它并不是独立的 React 组件。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "linking"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "在已包含自有 package.json 的文件夹中运行 `npx create-next-app@latest shop` 会提示确认。脚手架为什么要暂停？",
    "options": [
      "为了询问要部署到哪个托管服务商",
      "为了选择数据库驱动",
      "因为必须先启用遥测",
      "因为覆盖现有项目文件可能破坏已有工作"
    ],
    "correctIndex": 3,
    "explanation": "脚手架会检查冲突并在合并前询问，以避免误丢失现有项目。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "一个自托管容器用 `\"start\": \"next start\"` 启动应用，平台注入 PORT=8080。应如何调整 start 脚本使其监听该端口？\n\n```\n{ \"scripts\": { \"start\": \"next start -p 8080\" } }\n```",
    "options": [
      "-p 标志把生产服务器端口设为 8080",
      "next start 忽略端口，始终使用 3000",
      "必须把 PORT 变量写入 next.config.js",
      "无需修改脚本，因为 8080 是默认端口"
    ],
    "correctIndex": 0,
    "explanation": "-p 选项让生产服务器绑定到平台分配的端口，从而使外部流量能够到达该进程。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "同事克隆仓库后没有构建就直接运行 `npm run start`，服务器拒绝提供页面。缺少的前提是什么？",
    "options": [
      "一个 .env.production 文件",
      "一次成功的 `next build`，生成 .next 目录",
      "再次运行 create-next-app",
      "安装全局 next 可执行文件"
    ],
    "correctIndex": 1,
    "explanation": "next start 期望的是编译后的生产输出，而全新克隆中只有运行 next build 后才有。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "脚手架命令添加了 `--app`，但生成的目录树中仍有只包含 `api` 路由的 `pages` 文件夹。这种布局意味着什么？",
    "options": [
      "脚手架执行失败",
      "pages 文件总是覆盖 app 路由",
      "App Router 页面是主体，而 pages/api 保留旧的 API 端点",
      "两个路由同时渲染同一个首页"
    ],
    "correctIndex": 2,
    "explanation": "在迁移期间，应用可以同时承载 Pages Router 的 API 路由，而页面渲染由 app 目录负责，因为两个路由各管不同类型的文件。",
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
    "question": "存在如下目录树：app/dashboard/page.tsx 和 app/dashboard/components/Chart.tsx。Chart.tsx 本身响应哪个 URL？\n\n```\napp/dashboard/components/Chart.tsx  \"export default function Chart() { return <p>Chart</p>; }\"\n```",
    "options": [
      "/dashboard/components",
      "/chart",
      "没有；它没有 page 文件，只能被导入",
      "/dashboard/chart"
    ],
    "correctIndex": 2,
    "explanation": "该文件夹中没有 page，组件只是同目录下的代码，通过导入而非地址栏访问。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "开发者添加了 app/_internal/page.tsx，期望通过 /internal 访问。框架实际为它提供哪个 URL？",
    "options": [
      "/_internal",
      "/internal",
      "/internal/page",
      "没有，因为以下划线开头的文件夹被排除在路由之外"
    ],
    "correctIndex": 3,
    "explanation": "下划线前缀使该文件夹不参与路由，因此其中的 page 文件永远不会作为公开路由被匹配。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "给定 src/app/page.tsx、src/components/Nav.tsx 和 src/lib/format.ts，哪个文件创建首页路由？",
    "options": [
      "src/app/page.tsx",
      "src/components/Nav.tsx",
      "src/lib/format.ts",
      "三个文件共同创建"
    ],
    "correctIndex": 0,
    "explanation": "只有 app 根路由段中的 page 文件才定义路由；其他模块只是被导入的构建块。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "一个项目有导出 name 和 icons 的 src/app/manifest.ts。访问站点时会稳定包含什么？",
    "options": [
      "阻止所有爬虫的 robots.txt",
      "由该约定文件生成并已链接的 Web 应用清单",
      "Service Worker 注册",
      "什么都没有，因为清单必须放在 public 中"
    ],
    "correctIndex": 1,
    "explanation": "清单约定会生成清单响应并添加其 link 标签，因此无需在 public 中手动放文件或写入 head。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "app/blog/opengraph-image.tsx 渲染一张卡片图。博客页面的社交图片生成后由哪个 URL 提供？",
    "options": [
      "始终是 /blog/opengraph-image.png",
      "/opengraph-image",
      "由 opengraph-image 路由段约定推导出的 URL",
      "路由段页面 URL 加上 ?og=1"
    ],
    "correctIndex": 2,
    "explanation": "该约定为其所在路由段生成图片，元标签会引用它，因此分享时能解析到生成的资源。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "一个使用 src 目录的项目把 proxy.ts 放在 src/app 内。请求显示没有任何代理逻辑运行。问题出在哪？",
    "options": [
      "proxy.ts 必须导出默认组件",
      "代理还必须放在 public 中",
      "必须先配置匹配器，代理才会运行",
      "它必须位于 src 根目录、与 app 同级，而不是在某个路由段内"
    ],
    "correctIndex": 3,
    "explanation": "框架只在项目根目录或 src 根目录查找代理，埋在路由段中的副本会被忽略。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "middleware"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "页面中使用了如下导入：\n\n```\n\nimport hero from \"../assets/hero.png\"\n\n```\n\n与 public 中的文件相比，hero.png 位于哪里？",
    "options": [
      "在源码树中，作为模块资源被处理和导入",
      "在 public 中，通过 /hero.png 提供",
      "在 next.config.js 中配置的远程 CDN 上",
      "首次请求后位于 .next 中"
    ],
    "correctIndex": 0,
    "explanation": "被导入的资源会经过打包器，打包器可以输出带哈希的文件并推断尺寸，而不是从固定路径提供。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "根布局崩溃时仍需显示备用界面。在它自行渲染 html 和 body 的前提下，新增哪个位置的文件可以捕获该错误？\n\n```\napp/global-error.tsx\n```",
    "options": [
      "public/global-error.html",
      "根路由段的 app/global-error.tsx",
      "app/dashboard/global-error.tsx",
      "app 之外的 src/global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "只有 app 根目录下的全局错误文件才能替换出错的根布局，这也是它自带文档标签的原因。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "error-handling"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "在这棵目录树中，下列哪个文件会创建可路由的 URL？\n\n```\napp/reports/route.ts\napp/reports/ExportButton.tsx\napp/reports/page.tsx\napp/reports/format.ts\n```",
    "options": [
      "ExportButton.tsx 和 format.ts",
      "仅 route.ts",
      "page.tsx 和 route.ts，但路由段冲突规则使二者无法共存",
      "都不是"
    ],
    "correctIndex": 2,
    "explanation": "page 和 route 才是创建路由的约定，而同一路由段中同时存在二者是非法的；组件和辅助函数只是被导入的模块。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "开发者把 app 文件夹从根目录移入 src（`src/app`）并删除原来空的 app 文件夹。现有路由会有什么变化？",
    "options": [
      "每个 URL 都加上 /src 前缀",
      "所有 page 文件都必须重写",
      "public 文件夹必须移入 src",
      "没有变化；框架会把 src/app 识别为同一个路由根"
    ],
    "correctIndex": 3,
    "explanation": "Next.js 会在两个位置查找 app 目录，而所选的根目录依然不是一个 URL 路由段。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "对于 /account/settings，页面标题按什么顺序被包裹？\n\n```\napp/layout.tsx        renders <div>Root {children}</div>\napp/account/layout.tsx renders <div>Account {children}</div>\napp/account/settings/page.tsx renders <h1>Settings</h1>\n```",
    "options": [
      "Root 在 Account 内，Account 在 Settings 内",
      "只有 Account，因为嵌套布局会替换父布局",
      "只有 Settings；布局与页面并列",
      "Settings 在 Account 内，Account 在 Root 内"
    ],
    "correctIndex": 3,
    "explanation": "布局从根到叶层层嵌套，因此每个父布局包裹其下一路由段渲染的子内容。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "一个计数器位于叶子页面组件中。用户将其自增，然后软导航到同级页面，再通过浏览器历史返回。返回时会看到什么值？",
    "options": [
      "全新挂载的值，因为离开页面会卸载它",
      "自增后的值，因为页面把状态保存在历史记录中",
      "一个错误，因为后退导航被禁用",
      "共享布局计数器的值"
    ],
    "correctIndex": 0,
    "explanation": "与共享布局不同，页面在离开其路由段时会被卸载，因此叶子组件的状态在导航时重置。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "navigating"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "两个顶级路由组各自定义了根布局，其中一个带有营销页头。访问 /pricing 时显示的是营销外壳。哪种结构能解释这一点？",
    "options": [
      "app/pricing/layout.tsx 充当第二个根布局",
      "app/(site)/layout.tsx 为 pricing 路由段提供根布局",
      "营销布局由页面导入",
      "按字母顺序选中了带页头的布局"
    ],
    "correctIndex": 1,
    "explanation": "路由组划分 URL 空间，因此包含 pricing 的组提供自己的根布局和外壳。",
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
    "question": "在导航到加载缓慢的 /reports 页面时，目标 URL 立即更新，并出现来自 reports/loading.tsx 的骨架屏。屏幕上保留了什么？",
    "options": [
      "整个旧页面冻结，没有任何导航",
      "旧页面被空白文档替换",
      "共享布局保持可交互，同时新路由段流式加载",
      "只有浏览器界面更新"
    ],
    "correctIndex": 2,
    "explanation": "即时加载状态加上局部渲染让共享 UI 保持挂载，因此即使叶子路由段仍在等待，反馈也是即时的。",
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
    "question": "app/billing/page.tsx 在渲染时抛出错误，且旁边存在 app/billing/error.tsx。访问者会看到什么，什么仍然可用？",
    "options": [
      "全局 not-found 页面；导航失效",
      "空白页面，因为错误会逃逸出路由段",
      "营销首页",
      "该路由段显示 billing 错误界面，而外层布局仍正常渲染"
    ],
    "correctIndex": 3,
    "explanation": "作用域限于该路由段的错误边界只替换该子树，因此周边布局和无关路由仍然可用。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "error-handling"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "一个请求命中导出 GET 的 app/api/stock/route.ts。哪种行为使它区别于同样文件夹风格的 page？",
    "options": [
      "它直接返回 HTTP 响应，不经过布局包裹",
      "它把 JSX 渲染进根布局",
      "它必须由客户端组件导入",
      "它只能响应浏览器导航"
    ],
    "correctIndex": 0,
    "explanation": "路由处理器完全绕过页面渲染，直接向调用方返回 JSON 之类的响应。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-handlers"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "app/profile/page.tsx 中一个异步子服务端组件在等待慢查询，而页面页头是静态的。在子组件外层有 Suspense 边界时，会先发送什么？",
    "options": [
      "查询完成前什么都不发送",
      "先发送页头和后备内容，就绪后再发送个人资料页面",
      "整个路由的错误页面",
      "不带页头的子组件"
    ],
    "correctIndex": 1,
    "explanation": "流式渲染会立即发送外壳，稍后再替换被挂起部分，这正是边界位置很重要的原因。",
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
    "question": "对于 /teams/alpha/members/7，这个页面会收到哪些 params？\n\n```\napp/teams/[team]/members/[member]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.team}-{p.member}</p>;\n}\n```",
    "options": [
      "{ slug: \"alpha/members/7\" }",
      "{ team: \"members\", member: \"7\" }",
      "{ team: \"alpha\", member: \"7\" }",
      "{ id: \"7\" }"
    ],
    "correctIndex": 2,
    "explanation": "每个方括号文件夹按名称捕获自己的路由段，因此嵌套的动态路由段会作为独立的 params 属性传入。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "dynamic-routes"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "从 /feed 进行软导航时，通过拦截文件夹把 /feed/photo/9 以模态框打开，随后用户强制刷新。会发生什么变化？",
    "options": [
      "模态框保留，因为 URL 未变",
      "信息流页面消失并显示 404",
      "路由回退到 Pages Router",
      "在 /feed/photo/9 渲染完整的照片页面，而不是覆盖层"
    ],
    "correctIndex": 3,
    "explanation": "拦截依赖软导航上下文；强制加载会直接解析规范路由。",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "intercepting-routes"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "app/docs/layout.tsx 是一个使用 useState 管理侧边栏的客户端组件，包裹着 app/docs/a/page.tsx。从 /docs/a 导航到 /docs/b 时，侧边栏状态会怎样？",
    "options": [
      "保持不变，因为共享布局保持挂载",
      "被重置，因为布局会随每个子页面重新挂载",
      "抛出错误，因为布局中禁止使用客户端状态",
      "被复制到新的页面组件中"
    ],
    "correctIndex": 0,
    "explanation": "共享布局在子页面导航之间保持存在，这正是交互式外壳应放在布局而非叶子页面的原因。",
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
    "question": "访问 /posts/42 时，这个组件在首次客户端渲染时会输出什么？\n\n```\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const router = useRouter();\n  if (router.isFallback) return <p>Loading…</p>;\n  return <p>Post {router.query.slug}</p>;\n}\n```",
    "options": [
      "对于回退页面，在 router.query 尚未填充时显示的回退文本",
      "在任何情况下都立即显示 Post 42",
      "由于 query 为空而显示 404 页面",
      "每次从服务器得到的都是 undefined"
    ],
    "correctIndex": 0,
    "explanation": "在回退渲染期间，路由参数是有意缺失的，因此检查 isFallback 能让 UI 进入一个明确的加载分支。",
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
    "question": "getStaticPaths 返回 fallback: true，并且只预渲染了 slug \"shoes\"。对 /products/hats 的首次请求会收到什么？",
    "options": [
      "立即返回 404，因为 hats 没有被枚举",
      "先返回回退外壳，等 props 生成完成后显示生成的页面",
      "重定向到 /products/shoes",
      "在 hats 的 URL 下显示 shoes 页面"
    ],
    "correctIndex": 1,
    "explanation": "fallback 为 true 时会立即提供回退状态，并按需为后续请求生成缺失的页面。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "这个数据方法针对 slug \"gone\" 运行：\n\n```\nexport async function getStaticProps({ params }) {\n  const item = await db.find(params.slug);\n  if (!item) return { notFound: true };\n  return { props: { item } };\n}\n```\n\n/gone 会产生什么？",
    "options": [
      "一个 item 为 undefined 的页面",
      "重定向到首页",
      "带 404 状态码的自定义 404 页面",
      "仅产生一个构建错误"
    ],
    "correctIndex": 2,
    "explanation": "从数据方法返回 notFound 会触发 404 约定，而不是用缺失的 props 渲染页面。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "not-found"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "当不存在会话 cookie 时，某个 getServerSideProps 实现会返回重定向到 /login。未认证的请求会收到什么？",
    "options": [
      "用空 props 渲染的页面",
      "水合之后的一次客户端 Link 导航",
      "带警告横幅的 200 响应",
      "在任何页面 HTML 渲染之前返回的重定向响应"
    ],
    "correctIndex": 3,
    "explanation": "服务端数据方法可以用重定向目标提前短路，因此受保护的页面绝不会把 HTML 发送给匿名访问者。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "redirects-rewrites"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "在 _app 中，组件把 pageProps 展开到 Component 上。由 getStaticProps 获取的 title 是从哪里来的？",
    "options": [
      "从数据方法的结果出发，经过 pageProps，进入页面组件",
      "来自路由设置的全局 window 变量",
      "来自 URL 查询字符串",
      "来自 CSS 自定义属性"
    ],
    "correctIndex": 0,
    "explanation": "数据方法返回 props，再由 _app 转发，这条链路把服务端获取的值送到渲染的页面。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "对于 GET /api/users/7，pages/api/users/[id].ts 读取到的是哪个值？\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```",
    "options": [
      "undefined，因为 API 路由没有参数",
      "\"7\"，来自合并进 req.query 的动态片段",
      "完整路径 \"/api/users/7\"",
      "从 URL 解析出的数字 7"
    ],
    "correctIndex": 1,
    "explanation": "在 API 路由中，动态文件名片段会以字符串形式出现在 req.query 中，与真正的查询参数并列。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "api-routes"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "某个 Pages Router 项目添加了带首页链接的 pages/404.tsx。哪些请求会渲染它？",
    "options": [
      "每个组件抛出异常的页面",
      "仅方法不正确的 API 路由",
      "仅不匹配任何页面路由的 URL",
      "所有导航，包括有效页面"
    ],
    "correctIndex": 2,
    "explanation": "404 页面专用于未匹配的路径，与匹配页面时的错误处理不同。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "not-found"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Pages Router 中的一个组件订阅 routeChangeStart 以显示进度条。该处理器何时触发？",
    "options": [
      "只在新页面完成水合之后",
      "在每个静态页面的构建时",
      "从不；路由事件仅属于 App Router",
      "在客户端导航开始时，目标页面渲染之前"
    ],
    "correctIndex": 3,
    "explanation": "在 Pages Router 中，路由事件包裹了导航生命周期，因此加载器会在目标内容替换当前页面之前挂载。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "navigating"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "这个 Link 在 Pages Router 页面中使用了对象形式的 href。会生成哪个 URL？\n\n```\nimport Link from \"next/link\";\n<Link href={{ pathname: \"/blog/[slug]\", query: { slug: \"hello\" } }}>Read</Link>\n```",
    "options": [
      "/blog/hello",
      "/blog/[slug]?slug=hello",
      "/hello",
      "/blog?slug=hello"
    ],
    "correctIndex": 0,
    "explanation": "查询值会填充 pathname 模式中的方括号片段，从而得到具体的博客 URL。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "linking"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "getStaticPaths 对未预渲染的 /guides/intro 使用 fallback: \"blocking\"。第一位访问者会经历什么？",
    "options": [
      "先是回退加载 UI，然后客户端替换",
      "等待页面生成的时间，然后在同一个响应中得到完成的页面",
      "永远立即返回 404",
      "重定向到 guides 索引页"
    ],
    "correctIndex": 1,
    "explanation": "阻塞式回退会一直保持响应直到生成完成，用首次访问的延迟换取从不显示占位符。",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "在 `next start` 运行期间，开发者把 poweredByHeader 改为 false 并刷新页面。要让改动生效必须发生什么？",
    "options": [
      "什么都不用做；生产环境会按请求读取配置",
      "重启生产服务器，让它重新加载配置",
      "重新构建每个页面组件",
      "只清除浏览器缓存"
    ],
    "correctIndex": 1,
    "explanation": "运行中的服务器在启动时已加载配置，因此只有重启才能读到新值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "这个配置函数在终端中 BASE_PATH=/portal 的情况下运行。服务器使用哪个基准路径？\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n```",
    "options": [
      "基准路径为空，因为环境变量不可用",
      "字面量 process.env.BASE_PATH",
      "/portal，在加载时从服务器环境读取",
      "/undefined"
    ],
    "correctIndex": 2,
    "explanation": "异步配置在 Node.js 中运行，并在返回选项之前读取环境，因此服务器采用 /portal。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "某个配置文件存在尾随逗号的语法错误。`next build` 停止。该失败属于哪里？",
    "options": [
      "浏览器打包产物中",
      "仅在首次客户端导航中",
      "图片优化中",
      "在配置加载阶段，编译继续之前"
    ],
    "correctIndex": 3,
    "explanation": "Next.js 会先求值配置模块，因此解析错误会立即中止命令。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "当 distDir 设为 \"build-output\" 时，`next build` 把生成的文件写到哪里？",
    "options": [
      "build-output，而不是默认的 .next 文件夹",
      ".next，保持不变",
      "用于对外服务的 public/build-output",
      "按照选项名称的惯例写到 dist"
    ],
    "correctIndex": 0,
    "explanation": "distDir 会迁移构建产物，部署脚本之后必须到重命名后的文件夹中查找。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "某个项目把 pageExtensions 设为 [\"tsx\", \"mdx\"] 并添加了 app/guide/page.mdx。什么会变得可路由？",
    "options": [
      "什么都不会，因为 MDX 不是页面",
      "该 MDX 文件作为 /guide 页面，因为它的扩展名现在被识别",
      "只有 .tsx 文件，无论该设置如何",
      "/guide/page.mdx 处的路由"
    ],
    "correctIndex": 1,
    "explanation": "路由器会扫描已配置的扩展名，因此注册 mdx 会把内容文件变成页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "在已经对响应做 gzip 的 CDN 后面设置了 compress: false。会有什么变化？",
    "options": [
      "JavaScript 不再被压缩",
      "图片不再被优化",
      "Next.js 不再做 gzip，因为代理负责压缩",
      "页面变为动态"
    ],
    "correctIndex": 2,
    "explanation": "该选项只禁用 Next.js 的响应压缩，在边缘已经压缩时避免重复工作。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "performance"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "headers() 为 /api/version 返回了一条 Cache-Control 配置。对该路径的 GET 请求会收到什么？",
    "options": [
      "带该响应头重定向到 /api/version",
      "只有响应头，没有响应体",
      "仅在开发模式下有该响应头",
      "配置的响应头与处理器的响应体一起返回"
    ],
    "correctIndex": 3,
    "explanation": "配置的响应头会在响应到达客户端之前附加到匹配的响应上，与处理器返回的内容互补。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "headers"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "该配置函数检查\n\n```\nphase === PHASE_DEVELOPMENT_SERVER\n```\n\n并返回重写到本地 API 的规则。在生产环境中，同一个 URL 的解析结果不同，因为：",
    "options": [
      "生产阶段不返回这样的重写规则，因此适用正常路由",
      "重写规则在开发环境之外会被忽略",
      "阶段常量始终是 development",
      "重写规则无法读取环境变量值"
    ],
    "correctIndex": 0,
    "explanation": "基于阶段分支使配置能感知环境，因此仅开发用的规则在生产配置中根本不存在。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "在 next.config.js 中启用了某个实验性开关，随后团队升级了 Next.js。最稳妥的预期是什么？",
    "options": [
      "开关的结构从不会跨版本变化",
      "该开关可能被重命名或移除，因此必须重新检查其用法",
      "实验性键由 lockfile 冻结",
      "升级会自动重写配置文件"
    ],
    "correctIndex": 1,
    "explanation": "实验性选项没有稳定性承诺，因此升级可能改变它们，配置必须经过审查。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "在全新的生产构建中设置 poweredByHeader: false 之后，响应仍然显示 X-Powered-By: Next.js。最可能的原因是什么？",
    "options": [
      "该选项只影响 Pages Router",
      "该响应头由浏览器添加",
      "一个较旧的服务器进程仍在用旧配置运行",
      "团队使用的选项名把 powerByHeader 拼错了"
    ],
    "correctIndex": 2,
    "explanation": "生产服务器在启动时缓存配置，因此残留的进程会一直发出该响应头，直到重启。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "当 images.formats 限制为 [\"image/webp\"] 时，优化器对 JPEG 源图可能返回什么？\n\n```\nmodule.exports = { images: { formats: [\"image/webp\"] } };\n```",
    "options": [
      "只有原始 JPEG，保持不变",
      "一个 AVIF 变体，因为它更小",
      "为请求协商出的 WebP 变体",
      "因格式不受支持而构建报错"
    ],
    "correctIndex": 2,
    "explanation": "formats 列表限定了优化器能输出的格式，因此只向支持的客户端提供 WebP 输出。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "deviceSizes 被裁剪为 [390, 768, 1200]，但某个布局要在 1600px 宽度显示主视觉图。代价是什么？",
    "options": [
      "图片永远不会生成",
      "主视觉图变成客户端组件",
      "构建因尺寸不匹配而失败",
      "最宽的候选图在大屏幕上可能被放大或尺寸不足"
    ],
    "correctIndex": 3,
    "explanation": "响应式候选图来自配置的尺寸，因此去掉大断点会让宽布局缺少合适的变体。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "某个流水线设置 eslint.ignoreDuringBuilds: true，然后部署了一个满是警告的文件。团队牺牲了什么？",
    "options": [
      "构建时的 ESLint 反馈，被移到单独的 CI 步骤",
      "构建期间的类型检查",
      "静态生成",
      "图片优化"
    ],
    "correctIndex": 0,
    "explanation": "只有在别处仍执行代码检查时，构建中忽略 ESLint 才能加快部署；否则问题会在未被察觉的情况下发布。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "```\nenv: { API_URL: \"https://config.example.com\" }\n```\n\n已被设置，而 .env.local 以不同的值定义了同一个键。打包后的客户端代码看到的是哪个值？",
    "options": [
      ".env.local 的值，因为文件总是优先",
      "构建时内联的配置 env 值",
      "都不是；env 键需要 NEXT_PUBLIC_ 前缀",
      "每次请求时的运行时查找"
    ],
    "correctIndex": 1,
    "explanation": "env 选项在编译期间替换值，因此客户端打包产物看到的是构建时固化进去的配置值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "environment-variables"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "reactStrictMode 为 true，某个副作用在开发环境中每次挂载会打印两次日志。在生产环境中同一个副作用只打印一次。为什么？",
    "options": [
      "生产环境会缓存副作用",
      "该副作用被 React cache 去重了",
      "双重调用是仅开发环境才有的严格模式行为",
      "生产构建中禁用了日志"
    ],
    "correctIndex": 2,
    "explanation": "严格模式在开发环境中重复执行副作用以暴露清理缺陷，而生产环境会正常挂载组件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "client-components"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "productionBrowserSourceMaps: true 被部署给最终用户。浏览器会额外收到什么负载？",
    "options": [
      "更大的 HTML 文档",
      "额外的图片变体",
      "重复的 CSS 框架",
      "把压缩后的打包产物映射回源码的源码映射文件"
    ],
    "correctIndex": 3,
    "explanation": "浏览器源码映射与打包产物一起发送，使 DevTools 能还原原始代码，同时增加了总下载体积。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "performance"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "assetPrefix 指向 https://cdn.example.com/_next，而 basePath 未设置。访问 /docs 时资源从何处提供？",
    "options": [
      "https://cdn.example.com/_next/...，因为资源使用该前缀",
      "/_next/...，因为 basePath 管资源",
      "https://cdn.example.com/docs/...",
      "应用服务器上的 public 文件夹"
    ],
    "correctIndex": 0,
    "explanation": "assetPrefix 独立地迁移静态构建资源，因此 CDN 托管代码块，而页面 URL 仍是 /docs。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "在代理后面，skipTrailingSlashRedirect: true 与 trailingSlash: true 一起使用。什么被跳过了？",
    "options": [
      "应用中的所有重定向",
      "框架添加尾随斜杠的重定向",
      "静态导出生成",
      "图片 URL 的尾随斜杠"
    ],
    "correctIndex": 1,
    "explanation": "禁用自动纠正后，代理可以在没有框架生成的重定向跳转的情况下规范化斜杠。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "onDemandEntries 在开发环境中把 maxInactiveAge 设为几秒。休息一段时间后重新访问一个未改动的路由会导致什么？",
    "options": [
      "一次生产构建",
      "一次缓存标签失效",
      "开发服务器重新编译该页面，因为其条目已过期",
      "静态优化永久丢失"
    ],
    "correctIndex": 2,
    "explanation": "过期条目会被释放以腾出内存，因此下次访问要付出重新编译的代价，且仅在开发环境。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "在调试一个缓慢的页面时启用了 logging.fetches.fullUrl。终端现在显示了它之前隐藏的哪些内容？",
    "options": [
      "数据库连接池发出的 SQL 查询",
      "来自浏览器的客户端 fetch 调用",
      "只有图片优化器的请求",
      "每次渲染时完整的已获取 URL，包括动态片段"
    ],
    "correctIndex": 3,
    "explanation": "完整 URL 的 fetch 日志会暴露渲染期间实际发出的服务端请求，让未被命中的缓存变得可见。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "data-fetching"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "在 `next dev` 期间，API_URL=https://local.example.com 位于 .env.local 中，而 https://shared.example.com 位于 .env 中。服务端代码读取哪个值？",
    "options": [
      "https://shared.example.com",
      "关于重复定义的错误",
      "两个值用逗号连接",
      "https://local.example.com，因为 .env.local 具有优先级"
    ],
    "correctIndex": 3,
    "explanation": "本地文件会覆盖共享文件，因此开发服务器使用针对本机的值。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "客户端组件渲染 process.env.DATABASE_URL。数据库 URL 也在服务端设置。页面中会出现什么？",
    "options": [
      "undefined，因为该名称缺少 NEXT_PUBLIC_ 前缀",
      "数据库 URL",
      "指出该变量名称的构建错误",
      ".env.example 中的值"
    ],
    "correctIndex": 0,
    "explanation": "只有带前缀的名称才会为浏览器内联，因此该密钥在客户端代码中求值为 undefined。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "client-components"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "部署后在 .env.local 中修正了 NEXT_PUBLIC_API_URL=https://v9.example.com，但没有重新构建。现有浏览器会继续请求哪个 URL？",
    "options": [
      "立即使用 https://v9.example.com",
      "先前内联的 URL，直到应用重新构建并重新部署",
      "没有 URL；fetch 会抛出异常",
      "每次请求时读取的服务端值"
    ],
    "correctIndex": 1,
    "explanation": "带前缀的值在构建时被固化进打包产物，因此仅编辑文件无法改变已发布的代码。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "路由处理程序在请求时读取 process.env.PAYMENTS_KEY。运维轮换密钥并使用新值重启容器。浏览器代码不受影响，因为：",
    "options": [
      "该密钥从未进入客户端打包产物",
      "重启会清除浏览器存储",
      "路由处理程序在服务端运行并读取实时的进程环境",
      "NEXT_PUBLIC_ 在运行时读取"
    ],
    "correctIndex": 2,
    "explanation": "仅服务端使用的名称按进程求值，因此轮换密钥并重启即可更新处理程序，而无需改动客户端打包产物。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "route-handlers"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "NODE_ENV=production，而 MODE 仅在 .env.development 中定义。服务端组件记录的 MODE 为：",
    "options": [
      "开发环境的值",
      "从开发环境复制的 .env 值",
      "空的生产环境默认值",
      "undefined，因为开发环境文件不会在生产环境加载"
    ],
    "correctIndex": 3,
    "explanation": "特定环境的文件只在匹配的 NODE_ENV 下加载，因此仅用于开发的值在生产环境中不存在。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "队友提交了包含支付密钥的 .env.local。该文件和密钥应如何处理？",
    "options": [
      "将其从版本控制中移除，并轮换已泄露的密钥",
      "什么也不做；.env.local 在 git 中是安全的",
      "将其重命名为 NEXT_PUBLIC_.env.local",
      "将其移入 public 文件夹"
    ],
    "correctIndex": 0,
    "explanation": "已提交的密钥会被永久泄露，因此除了今后忽略该文件外，还必须轮换密钥。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "启动模块用模式解析 process.env，并在 API_URL 缺失时抛出异常。容器在启动时以清晰的错误信息崩溃。校验为团队带来了什么？",
    "options": [
      "更快的页面渲染",
      "快速失败的报错，而不是请求稍后因 URL 为 undefined 而失败",
      "自动生成密钥",
      "客户端打包产物的内联"
    ],
    "correctIndex": 1,
    "explanation": "以无效配置启动会把故障提前到部署阶段，那时定位问题成本更低、也更容易。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "NEXT_PUBLIC_REGION=eu 位于 .env.local 中，而 =us 位于 .env.production.local 中。生产构建会内联哪个区域？",
    "options": [
      "eu，因为本地文件总是优先",
      "都不是；带前缀的变量无法被覆盖",
      "us，因为生产环境中生产专用文件的优先级高于通用的本地文件",
      "undefined，因为生产环境忽略这些文件"
    ],
    "correctIndex": 2,
    "explanation": "优先级综合了环境特定性和本地性，因此生产构建时生产环境的本地文件胜出。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "页面在服务端组件中获取 process.env.NEXT_PUBLIC_API_URL，并将其传给客户端的 fetch。访客之后发现请求失败，此时变量已从 .env.local 中删除，但尚未重新构建。为什么？",
    "options": [
      "服务器继续提供旧的已内联客户端值",
      "fetch 改为读取 .env.example",
      "浏览器会无限期缓存 fetch URL",
      "删除只在下次构建时生效；已部署的打包产物仍包含旧字符串"
    ],
    "correctIndex": 3,
    "explanation": "客户端可见的值是编译期替换，因此已发布的打包产物保留其构建时的值。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": ".env 文件被放在 public/ 中，并被浏览器代码以 /.env 引用。最先出什么问题？",
    "options": [
      "它作为可读取的静态文件被提供，从而泄露其内容",
      "框架将其作为配置以最高优先级加载",
      "浏览器拒绝获取纯文本文件",
      "变量自动变为仅服务端可用"
    ],
    "correctIndex": 0,
    "explanation": "public 下的所有内容都可被下载，因此即使框架不把它们当作配置，放在其中的密钥也会被暴露。",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "project-structure"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "app/page.tsx 将字符串赋给数字变量，并且 `next build` 以默认设置运行。会发生什么？\n\n```\nconst count: number = \"three\";\n```",
    "options": [
      "类型检查因该赋值而使构建失败",
      "字符串被强制转换，构建通过",
      "SWC 静默移除注解和所有检查",
      "只有编辑器中的下划线出现，CI 中从不出现"
    ],
    "correctIndex": 0,
    "explanation": "类型校验是构建的一部分，因此除非设置了 ignoreBuildErrors，否则普通的类型不匹配会阻止部署。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "导入 `@/lib/format` 无法解析，而相对导入可以正常工作。tsconfig 的 paths 配置块被删除了。如何修复该别名？",
    "options": [
      "添加一个 NEXT_PUBLIC_ 变量",
      "恢复 paths 映射，例如 \"@/*\": [\"./src/*\"]",
      "将文件移入 public",
      "禁用严格模式"
    ],
    "correctIndex": 1,
    "explanation": "编译器通过 paths 表解析 @，因此删除它会让所有别名导入同时失效。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "在当前版本中，页面读取 slug 时没有等待 params：\n\n```\nexport default function Page({ params }: { params: Promise<{ slug: string }> }) {\n  return <h1>{params.slug}</h1>;\n}\n```",
    "options": [
      "可以工作，因为 Promise 具有 slug 属性",
      "Next.js 会为同步页面自动等待 params",
      "TypeScript 报告 Promise 上不存在 slug，且该值会是 undefined",
      "注解被剥离，从而在生产环境隐藏该缺陷"
    ],
    "correctIndex": 2,
    "explanation": "在当前版本中 params 以 Promise 形式到达，因此代码必须先 await 才能读取段值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "路由处理程序被标注为 `(request: NextRequest)` 并读取 request.nextUrl.pathname。与普通的 Request 相比，哪个类型错误消失了？",
    "options": [
      "pathname 必须像 params 一样被 await",
      "nextUrl 需要客户端组件",
      "Headers 变得不可用",
      "标准 Request 类型上不存在 nextUrl"
    ],
    "correctIndex": 3,
    "explanation": "NextRequest 增加了已解析的 nextUrl 属性，因此访问它无需类型断言即可通过类型检查。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "route-handlers"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "服务端操作的类型为 `(id: string)`，但客户端传入数字 42。在编译期什么保护了用户？",
    "options": [
      "客户端调用处报错，因为参数与声明的类型不匹配",
      "没有保护；类型在打包前被擦除",
      "服务端将数字强制转换为字符串",
      "序列化会自动转换"
    ],
    "correctIndex": 0,
    "explanation": "调用方与操作之间共享的类型会在编辑器和构建阶段捕获不匹配，早于运行时。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "server-actions"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "next-env.d.ts 被意外删除，随后 `npm run dev` 正常启动。最可能发生了什么？",
    "options": [
      "开发服务器完全忽略了 TypeScript",
      "Next.js 在启动期间重新生成了声明文件",
      "tsconfig.json 被删除作为补偿",
      "SWC 为该文件创建了路由"
    ],
    "correctIndex": 1,
    "explanation": "生成的类型引用会由工具重新创建，因此缺失的 next-env.d.ts 会自动恢复。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "启用 strict 后，这段代码无法通过类型检查：\n\n```\nconst user: { name: string } | undefined = maybeUser();\nreturn <p>{user.name}</p>;\n```",
    "options": [
      "因为 JSX 无法读取对象属性",
      "因为 maybeUser 是服务端操作",
      "因为 user 可能为 undefined，而严格空值检查会标记 user.name",
      "因为注解使用了联合类型"
    ],
    "correctIndex": 2,
    "explanation": "严格空值检查强制对可能为 undefined 的值做防护，从而在运行时之前捕获崩溃。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "一个遗留的 .js 辅助文件通过 checkJs: true 和 JSDoc 类型进行检查。现在 .tsx 调用方中错误的参数类型会产生什么？",
    "options": [
      "仅在运行时崩溃",
      "静默强制转换为 JSDoc 类型",
      "一个 CSS 警告",
      "构建期间在调用处出现类型错误"
    ],
    "correctIndex": 3,
    "explanation": "启用 checkJs 会让 JavaScript 接受同一个检查器，因此带类型的调用方会提前暴露不匹配。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "已设置 ignoreBuildErrors: true，并且之前那个字符串赋给数字的代码被部署。生产环境的风险是什么？",
    "options": [
      "有缺陷的代码可能被发布，因为安全网被有意移除",
      "没有风险，因为 SWC 也会校验类型",
      "TypeScript 在运行时重写该值",
      "只有编辑器停止显示下划线"
    ],
    "correctIndex": 0,
    "explanation": "转译会剥离类型而不检查它们，因此忽略错误是用安全网换取构建速度。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "metadata 导出被标注为 Metadata 类型，并提供了一个数字类型的 title。会发生什么？",
    "options": [
      "数字会被转换为字符串用于 title",
      "类型检查会拒绝为字符串字段提供数字 title",
      "title 在运行时被静默丢弃",
      "Next.js 生成一个客户端组件"
    ],
    "correctIndex": 1,
    "explanation": "为 metadata 添加类型可让检查器在页面渲染前强制执行预期结构。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "metadata"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "app/blog/about/page.tsx 和 app/blog/[slug]/page.tsx 同时存在。哪个页面响应 /blog/about？",
    "options": [
      "slug 为 \"about\" 的 [slug] 页面",
      "静态的 about 页面，因为字面量段优先",
      "都不是；构建会拒绝这一对",
      "布局最后导入的那个"
    ],
    "correctIndex": 1,
    "explanation": "精确的静态匹配优先于动态捕获，把参数化页面留给没有专用文件夹的值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "app/shop/shoes/page.tsx 渲染 \"Shoes\"，而 app/shop/[category]/page.tsx 渲染捕获到的 category。/shop/hats 显示什么？",
    "options": [
      "Shoes 页面",
      "404，因为 hats 没有对应文件夹",
      "category 为 \"hats\" 的动态页面",
      "重定向到 /shop/shoes"
    ],
    "correctIndex": 2,
    "explanation": "未匹配的字面量值会落到动态同级路由，它把 hats 捕获为段参数。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "只存在 app/reports/layout.tsx 和 app/reports/Summary.tsx，没有 page。对 /reports 的请求会收到什么？",
    "options": [
      "在布局内渲染的 Summary",
      "仅布局作为完整页面",
      "重定向到 /",
      "not-found 响应，因为该段没有终端页面"
    ],
    "correctIndex": 3,
    "explanation": "布局只是包裹页面而不是替代页面，因此没有 page 文件时该路由没有叶子界面，会落到 not-found。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "layouts"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "app/docs/_drafts/page.tsx 与 app/docs/page.tsx 并列存在。drafts 页面响应哪些 URL？",
    "options": [
      "没有；下划线文件夹对路由是私有的",
      "/docs/_drafts",
      "/drafts",
      "同时响应 /docs 和 /docs/_drafts"
    ],
    "correctIndex": 0,
    "explanation": "以下划线开头的文件夹即使包含 page 文件，也会被排除在路由表之外。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "访问 app/(store)/cart/page.tsx 和 app/checkout/page.tsx。它们的 URL 分别是什么？",
    "options": [
      "/(store)/cart 和 /checkout",
      "/cart 和 /checkout",
      "/store/cart 和 /checkout",
      "/cart/store 和 /checkout"
    ],
    "correctIndex": 1,
    "explanation": "带括号的分组不贡献任何路径文本，而普通文件夹名会成为路径段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "app/api/stock/route.ts 导出返回 JSON 的 GET。浏览器导航到 /api/stock 并期望一个页面。会发生什么？",
    "options": [
      "根布局用 HTML 包裹该 JSON",
      "编译器错误阻止部署",
      "JSON 响应被作为文档显示",
      "Next.js 渲染一个空页面外壳"
    ],
    "correctIndex": 2,
    "explanation": "路由处理程序直接以自身的响应作答，因此导航到那里会显示原始 JSON 载荷。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "app/a/b/c/page.tsx 渲染 \"Deep\"。哪个请求能到达它？",
    "options": [
      "/c",
      "/a/c",
      "/a/b",
      "/a/b/c"
    ],
    "correctIndex": 3,
    "explanation": "每个普通文件夹贡献一个路径段，因此嵌套文件夹会拼接成完整的深层路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "一次重构后，某个路径段同时拥有 page.tsx 和 route.ts。`next build` 会怎么做？",
    "options": [
      "因该段冲突而报错失败",
      "对浏览器提供页面，对 fetch 调用提供 JSON",
      "自动合并两种约定",
      "选择 route.ts，因为它排序更靠后"
    ],
    "correctIndex": 0,
    "explanation": "框架在构建时拒绝这种歧义，而不是猜测请求想要哪种约定。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "在 /files/report.pdf 处请求 app/files/[name]/page.tsx。params.name 是什么？",
    "options": [
      "\"report\"",
      "\"report.pdf\"",
      "[\"files\", \"report.pdf\"]",
      "undefined，因为点号会破坏路径段"
    ],
    "correctIndex": 1,
    "explanation": "单个动态段会捕获斜杠之间的整个片段，包括文件名中的任何点号。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "app/@panel/page.tsx 和 app/page.tsx 在 app/layout.tsx 下共存。访问 / 时会显示 panel 吗？",
    "options": [
      "在 /@panel 处显示",
      "不显示，因为插槽需要路由组",
      "在名为 panel 的布局插槽属性内显示，且不改变 URL",
      "仅在强制刷新到 /panel 之后"
    ],
    "correctIndex": 2,
    "explanation": "@ 开头的文件夹填充布局插槽而非路径段，因此其内容会就地显示，而 URL 仍停留在父路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "parallel-routes"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "对于 /shop/cart，这些内容的渲染顺序是什么？\n\n```\napp/layout.tsx renders Root{children}\napp/shop/layout.tsx renders Shop{children}\napp/shop/cart/page.tsx renders Cart\n```",
    "options": [
      "Root 位于 Shop 内部，Shop 位于 Cart 内部",
      "只有 Shop；根布局不会嵌套",
      "Cart 位于 Shop 内部，Shop 位于 Root 内部",
      "Cart 位于 Root 内部，Shop 在它旁边"
    ],
    "correctIndex": 2,
    "explanation": "祖先布局包裹后代内容，因此叶子页面位于最内层。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "一个针对团队 id 的布局读取 params 来显示团队名称。对于 /teams/alpha/settings，它会接收到什么？\n\n```\nexport default async function Layout({ children, params }) {\n  const { id } = await params;\n  return <section>{id}{children}</section>;\n}\n```",
    "options": [
      "{ id: \"settings\" }，来自叶子页面",
      "没有 params；布局从不接收它们",
      "完整的 URL 字符串",
      "{ id: \"alpha\" }，来自它自己的动态段"
    ],
    "correctIndex": 3,
    "explanation": "动态布局会捕获自己所在段的值，因此团队 id 对共享外壳可用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "dynamic-routes"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "一个计数器位于 app/catalog/template.tsx 中。从 /catalog/shoes 导航到 /catalog/hats 会对计数产生什么影响？",
    "options": [
      "重置计数，因为模板在每次子级导航时重新挂载",
      "像布局一样保留它",
      "把它移入页面组件",
      "抛出错误，因为模板不能持有状态"
    ],
    "correctIndex": 0,
    "explanation": "与持续存在的布局不同，模板在每次同级导航时都会收到一个新实例。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "根布局只返回\n\n```\n<div>{children}</div>\n```\n\n而没有 html 或 body。构建时会报告什么？",
    "options": [
      "什么也不报告；框架会注入文档",
      "一个错误，指出根布局必须定义 html 和 body",
      "一个警告，在生产环境中可以安全忽略",
      "页面会作为片段渲染，没有文档"
    ],
    "correctIndex": 1,
    "explanation": "根布局取代了文档模板，因此缺少文档标签属于结构性错误。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "app/shell.tsx 是一个客户端组件布局，从服务器页面接收 children，而子组件在服务器上获取数据库行。这个获取在何处运行？",
    "options": [
      "在浏览器中，因为布局是客户端的",
      "任何地方都不运行；客户端布局的子组件无法获取数据",
      "在子组件中的服务器上，作为已渲染的 children 传递过来",
      "在自动创建的路由处理程序中"
    ],
    "correctIndex": 2,
    "explanation": "作为 children 传递的服务器内容会在客户端布局包裹它之前于服务器端执行。",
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
    "question": "在 /orders/invoice 加载时，app/orders/loading.tsx 显示骨架屏，但其布局中的订单侧边栏仍然可见。为什么？",
    "options": [
      "loading 文件会替换整个文档",
      "侧边栏由浏览器缓存渲染",
      "loading 只对硬导航生效",
      "边界位于布局内部，因此共享外壳得以保留"
    ],
    "correctIndex": 3,
    "explanation": "段级回退嵌套在布局内部，在叶子内容流入时保留祖先 UI。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "loading-ui"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "app/(marketing)/layout.tsx 提供一个带页眉的根布局，app/(app)/layout.tsx 提供一个带侧边栏的根布局。访问定义在 (marketing) 下的 /pricing 会显示什么？",
    "options": [
      "仅 (marketing) 分组的页眉",
      "两个页眉叠加",
      "侧边栏，因为 app 目录树优先于分组",
      "没有布局，因为分组不能持有根布局"
    ],
    "correctIndex": 0,
    "explanation": "每个分组提供自己的根布局，因此 pricing 只继承其所在分组的外壳。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "route-groups"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "一个异步布局等待当前用户，并在每个设置页面之上渲染其名称。同级页面避免重复获取，因为：",
    "options": [
      "页面会神奇地继承布局变量",
      "共享的获取在共同祖先布局中只发生一次",
      "异步页面根本无法获取",
      "用户存储在 URL 中"
    ],
    "correctIndex": 1,
    "explanation": "在祖先中获取会使结果通过渲染输出和共享辅助函数对整个子树可用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "一个用于 /docs/[section] 的布局使用 section 参数渲染面包屑。从 /docs/guides/intro 导航到 /docs/guides/advanced 会对该布局产生什么影响？",
    "options": [
      "首次导航后永久卸载",
      "接收到 section \"advanced\"，因为它是叶子段名称",
      "重新挂载，section 仍为 \"guides\"，只更新页面",
      "抛出错误，因为布局无法读取 params"
    ],
    "correctIndex": 2,
    "explanation": "对于共享相同 section 值的子级，布局保持挂载，而叶子页面槽位发生变化。",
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
    "question": "app/dashboard/layout.tsx 渲染一个导航加上 {children}。从 /dashboard/home 点击到 /dashboard/billing 时导航保持不变，因为：",
    "options": [
      "布局被原样缓存在浏览器中",
      "导航被复制到每个页面中",
      "Next.js 重新加载文档但恢复滚动位置",
      "共享布局在客户端导航期间保持挂载"
    ],
    "correctIndex": 3,
    "explanation": "部分渲染保留共同祖先，因此导航只替换不同的子段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "对于 /authors/mina/books/42，此页面会接收到什么？\n\n```\napp/authors/[author]/books/[bookId]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.author}:{p.bookId}</p>;\n}\n```",
    "options": [
      "{ slug: \"mina/books/42\" }",
      "{ author: \"books\", bookId: \"42\" }",
      "{ id: \"42\" }",
      "{ author: \"mina\", bookId: \"42\" }"
    ],
    "correctIndex": 3,
    "explanation": "每个带方括号的文件夹贡献一个命名字段，因此两个捕获值都可分别获取。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "generateStaticParams 返回\n\n```\n[{ slug: \"red\" }, { slug: \"blue\" }]\n```\n\n并且 dynamicParams 为 false。/colors/green 会产生什么？",
    "options": [
      "404，因为 green 未被枚举",
      "一个生成后缓存的页面",
      "green URL 下的 red 页面",
      "重定向到 /colors/blue"
    ],
    "correctIndex": 0,
    "explanation": "在禁用按需生成的情况下，只存在构建时枚举的值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "在默认 dynamicParams 下，/colors/green 首次被请求并成功生成。第二次请求如何被提供？",
    "options": [
      "每次都从头重新生成",
      "来自缓存的生成输出",
      "在重新部署前返回 404",
      "由最近的静态同级页面提供"
    ],
    "correctIndex": 1,
    "explanation": "按需生成会缓存其结果，因此后续请求复用已实体化的页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "caching"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "app/teams/[team] 中的布局从 params 渲染团队名称。对于 /teams/blue/members，该布局显示什么？",
    "options": [
      "\"members\"",
      "undefined",
      "\"blue\"",
      "叶子页面标题"
    ],
    "correctIndex": 2,
    "explanation": "布局捕获自己所在段的值，对于其下所有子级该值都保持为 \"blue\"。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "layouts"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "generateMetadata 等待 params 并将 slug 转为大写。对于 /notes/hello-world，输出的标题是什么？",
    "options": [
      "\"hello-world\"",
      "\"Notes\"",
      "undefined",
      "\"HELLO-WORLD\""
    ],
    "correctIndex": 3,
    "explanation": "元数据生成接收相同的已捕获 params，因此转换应用于捕获到的 slug。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "metadata"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "一个针对 /products/gaming%20laptop 的请求到达 app/products/[name]/page.tsx。params.name 是什么？",
    "options": [
      "\"gaming laptop\"",
      "\"gaming%20laptop\" 字面值",
      "[\"gaming\", \"laptop\"]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "路由在捕获之前解码该段，因此页面接收到人类可读的值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "一个页面在数据库中查找 params.id，什么也没找到，于是调用 notFound()。对于 /items/missing，访问者会看到什么？",
    "options": [
      "一个空的产品页面",
      "最近的 not-found UI，状态为 404",
      "重定向到 items 索引",
      "之前查看过的条目"
    ],
    "correctIndex": 1,
    "explanation": "缺失的实体是动态路由的正常结果，应由 notFound() 处理，而不是渲染空 UI。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "not-found"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "父布局中的 generateStaticParams 为 app/[lang]/page.tsx 返回\n\n```\n[{ lang: \"en\" }, { lang: \"fr\" }]\n```\n\n哪些 URL 会预渲染？",
    "options": [
      "/lang/en 和 /lang/fr",
      "仅 /en",
      "/en 和 /fr",
      "所有可能的语言"
    ],
    "correctIndex": 2,
    "explanation": "父级声明的参数在构建时为后代页面枚举动态值。",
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
    "question": "app/shop/[category]/page.tsx 存在，但 app/shop/page.tsx 不存在。访问 /shop 会产生什么？",
    "options": [
      "带有空 category 的动态页面",
      "重定向到第一个分类",
      "会话中最后访问的分类",
      "not-found 响应，因为父段没有页面"
    ],
    "correctIndex": 3,
    "explanation": "单段动态子级无法满足其父路径，因此 /shop 没有终端页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "routing"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "捕获两个段，页面为 /geo/eu/paris 返回 `${p.region}-${p.city}`。渲染出的文本是什么？",
    "options": [
      "\"eu-paris\"",
      "\"paris-eu\"",
      "\"geo-eu-paris\"",
      "\"undefined-undefined\""
    ],
    "correctIndex": 0,
    "explanation": "命名捕获按文件夹顺序保留为不同字段，因此 region 是 eu，city 是 paris。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "对于 /files/a/b/c.txt，匹配 app/files/[...parts]/page.tsx，params.parts 是什么？",
    "options": [
      "[\"a\", \"b\", \"c.txt\"]",
      "\"a/b/c.txt\"",
      "[\"files\", \"a\", \"b\", \"c.txt\"]",
      "\"c.txt\""
    ],
    "correctIndex": 0,
    "explanation": "必需的捕获所有段会把所有剩余段收集到所选名称下的数组中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "当 path 为 undefined 时，app/wiki/[[...path]]/page.tsx 渲染 \"Index\"。访问 /wiki 会显示什么？",
    "options": [
      "404，因为可选捕获所有段会跳过父级",
      "\"Index\"，因为可选段匹配零个片段",
      "首页",
      "针对 undefined params 的错误页面"
    ],
    "correctIndex": 1,
    "explanation": "可选捕获所有段以 undefined params 匹配其父路径，页面据此分支。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "对于 /wiki/react/hooks，匹配 app/wiki/[[...path]]/page.tsx，页面会接收到什么？",
    "options": [
      "path = \"react/hooks\"",
      "path = \"hooks\"",
      "path = [\"react\", \"hooks\"]",
      "path = undefined"
    ],
    "correctIndex": 2,
    "explanation": "即使采用可选形式，存在的段也以数组形式传入；只有裸父路径才产生 undefined。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "单独请求 /assets 时命中 app/assets/[...name]/page.tsx。会发生什么？",
    "options": [
      "它以空数组渲染",
      "它从捕获所有段渲染 assets 索引",
      "它重定向到 /assets/name",
      "它不匹配；父级没有页面"
    ],
    "correctIndex": 3,
    "explanation": "必需的捕获所有段至少需要一个后续段，因此裸父路径会落空。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "generateStaticParams 返回。\n\n```\n\n[{ parts: [\"a\", \"b\"] }, { parts: [\"a\"] }]\n\n```\n\n哪些路径会预渲染？",
    "options": [
      "/x/a/b 和 /x/a，针对 files 段",
      "/x/a 和 /x/b",
      "仅 /x/a/b",
      "每个两段路径"
    ],
    "correctIndex": 0,
    "explanation": "每个返回的数组在父段下拼接后，成为一个具体的后续路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "static-generation"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "app/api/proxy/[...path]/route.ts 中的处理程序为 /api/proxy/img/logo.png 读取 params.path。它持有什么？",
    "options": [
      "\"img/logo.png\"",
      "[\"img\", \"logo.png\"]",
      "undefined",
      "[\"api\", \"proxy\"]"
    ],
    "correctIndex": 1,
    "explanation": "路由处理程序接收相同的捕获所有段数组，从而实现通配符代理端点。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "route-handlers"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "对于 /docs/getting%20started，匹配 app/docs/[...slug]/page.tsx，拼接后的 slug 会渲染成什么？",
    "options": [
      "\"getting%20started\"",
      "\"docs/getting started\"",
      "\"getting started\"",
      "针对编码段的错误"
    ],
    "correctIndex": 2,
    "explanation": "各片段在捕获前被解码，因此拼接后得到可读的主题路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "开发者把 [...slug] 重命名为 [...topic]，但页面代码仍然读取 params.slug。对于 /guides/react，会渲染出什么？",
    "options": [
      "旧键下的 \"react\"",
      "一个强制修复重命名的构建错误",
      "两个键具有相同的值",
      "undefined 的主题文本，因为捕获现在位于 params.topic 下"
    ],
    "correctIndex": 3,
    "explanation": "文件夹名称就是参数键，因此重命名会移动该值，过时的读取会变成 undefined。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "typescript"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "app/blog/[[...slug]]/page.tsx 和 app/blog/page.tsx 同时存在。访问 /blog 会有问题，因为：",
    "options": [
      "两个页面都以有歧义的方式占用 /blog URL",
      "捕获所有段不能有静态同级",
      "blog 文件夹需要先有一个布局",
      "可选捕获所有段要求 dynamicParams 为 false"
    ],
    "correctIndex": 0,
    "explanation": "一个 URL 只需要一个终端页面，因此重叠的占用必须通过移除其中一个来解决。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "routing"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "app/shop/[[...category]]/page.tsx 用 \"/\" 拼接 params.category，或显示 \"All\"。对于 /shop/shoes/red，它会显示什么？",
    "options": [
      "\"All\"",
      "\"shoes/red\"",
      "\"shoes\"",
      "[\"shoes\", \"red\"] 作为原始文本"
    ],
    "correctIndex": 1,
    "explanation": "拼接捕获到的数组可重建后续路径，用于显示或查找。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "app/(help)/faq/page.tsx 渲染 \"FAQ\"。它由哪个 URL 提供？",
    "options": [
      "/(help)/faq",
      "/faq",
      "/help/faq",
      "/faq/help"
    ],
    "correctIndex": 1,
    "explanation": "带括号的文件夹不会添加任何路径文本，因此 URL 中只出现 faq 段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "app/(a)/pricing/page.tsx 和 app/(b)/pricing/page.tsx 同时存在。启动应用会产生什么结果？",
    "options": [
      "a 版本胜出",
      "两者依次渲染",
      "发生冲突，因为 /pricing 会有两个页面",
      "其中一个仅通过 HTTPS 提供"
    ],
    "correctIndex": 2,
    "explanation": "路由组不会区分相同的 URL，因此重复的终端页面会在构建时产生冲突。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "把 app/about/page.tsx 移动到 app/(company)/about/page.tsx 而不移动它的布局，页面会怎样变化？",
    "options": [
      "URL 变为 /company/about",
      "它变得无法路由",
      "它变成并行插槽",
      "URL 保持 /about；路由组祖先现在会包裹它"
    ],
    "correctIndex": 3,
    "explanation": "路由组对 URL 透明，但在结构上仍然存在，因此只有布局继承关系会改变。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "访问 /42 时命中 app/(shop)/[id]/page.tsx。页面会收到什么？",
    "options": [
      "{ id: \"42\" }，路由组不可见",
      "{ group: \"shop\", id: \"42\" }",
      "什么都没有，因为路由组会阻止动态段",
      "{ slug: \"shop/42\" }"
    ],
    "correctIndex": 0,
    "explanation": "路由组内的动态段行为正常；只有组名会从路径中消失。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "dynamic-routes"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "app/(admin)/layout.tsx 显示一个侧边栏，并且存在 app/(admin)/users/page.tsx。访问 /users 会显示什么？",
    "options": [
      "什么都没有，因为 admin 路由组是私有的",
      "侧边栏包裹 /users 处的 users 页面",
      "在 /(admin)/users 处的侧边栏",
      "重定向到 /admin/users"
    ],
    "correctIndex": 1,
    "explanation": "路由组布局会应用于其后代，而组名不会出现在地址中。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "开发者把 (_internal) 重命名为 (internal)，以为这样能保持私密。原本隐藏的页面现在会怎样？",
    "options": [
      "仍然隐藏，因为括号也会排除路由",
      "变成并行插槽",
      "在其内部路径上变得可路由",
      "按设计返回 404"
    ],
    "correctIndex": 2,
    "explanation": "括号只用于组织，并不会排除路由；这与重命名前存在的下划线前缀不同。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "project-structure"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "app/(public)/page.tsx 渲染落地页，并且 app/page.tsx 已被删除。访问 / 会显示什么？",
    "options": [
      "404，因为根页面被移动了",
      "仅 (public) 布局",
      "重定向到 /public",
      "路由组页面，因为路由组可以承载根段"
    ],
    "correctIndex": 3,
    "explanation": "顶层路由组内直接放置的页面仍然定义根 URL，因为路由组不会添加路径段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "app/docs/(guides)/install/page.tsx 和 app/docs/(reference)/api/page.tsx 共存。它们的 URL 是什么？",
    "options": [
      "/docs/install 和 /docs/api",
      "/docs/guides/install 和 /docs/reference/api",
      "只有其中一个可路由",
      "/install 和 /api"
    ],
    "correctIndex": 0,
    "explanation": "嵌套的路由组同样是透明的，因此 docs 前缀加上叶子段构成各自的地址。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "app/(one)/layout.tsx 和 app/(two)/layout.tsx 是不同的根布局。(two) 中的页面会在哪个布局下渲染？",
    "options": [
      "两个根布局嵌套",
      "仅 (two) 根布局",
      "按字母顺序排在最前的根布局",
      "没有根布局；路由组不能作为根"
    ],
    "correctIndex": 1,
    "explanation": "每个路由组提供自己的根布局，路由会选择包含该页面的路由组对应的外壳。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "app/(help)/loading.tsx 显示 help 专用的骨架屏。导航到 help 页面时会显示该骨架屏吗？",
    "options": [
      "对应用中的每个路由都显示",
      "从不显示；loading 文件不能放在路由组中",
      "仅在该路由组段加载时显示",
      "仅在硬刷新时显示"
    ],
    "correctIndex": 2,
    "explanation": "回退约定只作用于其子树，即使这些约定是由路由组定义的也是如此。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "loading-ui"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "app/layout.tsx 解构了 { children, sidebar, footer }。哪个 prop 接收 app/@sidebar/page.tsx？",
    "options": [
      "children",
      "footer",
      "sidebar",
      "都不是，除非手动导入"
    ],
    "correctIndex": 2,
    "explanation": "文件夹名去掉 @ 后成为布局的 prop，因此 sidebar 由该插槽子树填充。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "app/@modal/default.tsx 返回 null，被拦截的照片在软导航时打开。关闭模态框会软导航回 feed。此时 @modal 由什么填充？",
    "options": [
      "再次显示照片对话框",
      "404 页面",
      "children 插槽的内容",
      "default.tsx 返回的 null，feed 页面保持不变"
    ],
    "correctIndex": 3,
    "explanation": "在 feed URL 下没有匹配的 modal 子页面时，插槽回退不会渲染任何内容。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "硬加载 /feed/photo/4 时，@modal/default.tsx 返回空面板，而 children 中有完整的照片页面，会显示什么？",
    "options": [
      "完整的照片页面，modal 插槽使用其回退内容",
      "模态对话框覆盖在空白的 feed 上",
      "两者各堆叠两次",
      "并行路由冲突错误"
    ],
    "correctIndex": 0,
    "explanation": "直接加载无法知道原本想要的是模态框，因此 children 渲染规范页面，而插槽使用回退内容。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "app/@analytics/loading.tsx 存在，而 app/@team/page.tsx 加载缓慢。导航到仪表盘时会发生什么？",
    "options": [
      "整个页面被 analytics 数据阻塞",
      "在 analytics 插槽中显示骨架屏，同时 team 内容单独流式加载",
      "把两个 loading 文件合并显示",
      "失败，因为插槽不能独立加载"
    ],
    "correctIndex": 1,
    "explanation": "插槽边界相互独立，因此每个区域会按自己的节奏流式加载或使用回退内容。",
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
    "question": "某个布局接收了一个插槽 prop 但从不渲染它。插槽页面位于 @filters 下。访问者会看到什么？",
    "options": [
      "filters 内容自动显示在页面之上",
      "因未使用的 prop 而构建报错",
      "该插槽什么也不显示，因为是否渲染由布局决定",
      "filters 内容出现在地址栏中"
    ],
    "correctIndex": 2,
    "explanation": "插槽 prop 是组合点；省略其中一个就会从结果中去掉该区域。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "app/@panel/settings/page.tsx 与 app/page.tsx 并存。哪个 URL 能到达设置面板？",
    "options": [
      "/@panel/settings",
      "/panel/settings",
      "没有；面板只在 children 变化时渲染",
      "/settings，且其布局中的 panel 插槽处于激活状态"
    ],
    "correctIndex": 3,
    "explanation": "父路由决定 URL，而布局路由在匹配的子路径下填充 panel 插槽。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "app/@modal/(.)photo/[id]/page.tsx 与 app/feed/photo/[id]/page.tsx 配对。从 /feed 软导航到 /feed/photo/7 会显示什么？",
    "options": [
      "feed 页面，照片对话框显示在 modal 插槽中",
      "仅完整的照片页面",
      "两个堆叠的 feed",
      "404，因为路由冲突"
    ],
    "correctIndex": 0,
    "explanation": "拦截在软导航时填充插槽，而 children 保留底层的 feed。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "app/@sidebar/error.tsx 存在。侧边栏页面抛出错误，而主页面正常。会渲染什么？",
    "options": [
      "整个应用的错误页面",
      "侧边栏插槽中的错误界面，主内容保持不变",
      "空白文档",
      "/ 的 not-found 页面"
    ],
    "correctIndex": 1,
    "explanation": "每个插槽的错误边界会把故障限制在其区域内，这与独立导航相匹配。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "error-handling"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "用户在地址栏输入 /@team，期望打开 team 插槽页面。结果是？",
    "options": [
      "team 插槽全屏渲染",
      "布局，且 team 被强制放入 children",
      "404，因为 @team 不是 URL 段",
      "重定向到 /team"
    ],
    "correctIndex": 2,
    "explanation": "插槽名称永远不会构成路径段，因此该地址不匹配任何路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "app/@chart/default.tsx 渲染 \"No chart\"，而当前仪表盘 URL 没有 chart 子页面。图表区域会显示什么？",
    "options": [
      "未匹配插槽错误",
      "重复的主页面",
      "什么都不显示，直到手动添加子页面",
      "来自回退文件的 \"No chart\""
    ],
    "correctIndex": 3,
    "explanation": "default.tsx 是为在当前 URL 下没有匹配路由的插槽指定的填充内容。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "app/feed/(.)photo/[id]/page.tsx 拦截哪个规范路由？",
    "options": [
      "/photo/[id]",
      "/feed/[id]",
      "/[id]",
      "/feed/photo/[id]"
    ],
    "correctIndex": 3,
    "explanation": "(.) 指向与 feed 相同的层级，因此被拦截的段解析到 /feed 下。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "在 app/feed/gallery 内部，(..)photo/[id] 指向哪个规范路由？",
    "options": [
      "/feed/photo/[id]",
      "/feed/gallery/photo/[id]",
      "/photo/[id]",
      "/gallery/photo/[id]"
    ],
    "correctIndex": 0,
    "explanation": "从 gallery 向上爬一级到达 feed 层级，然后再进入 photo。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "在 app/a/b/c 内部，(..)(..)item/[id] 拦截哪个路由？",
    "options": [
      "/a/b/c/item/[id]",
      "/a/item/[id]",
      "/item/[id]",
      "/b/item/[id]"
    ],
    "correctIndex": 1,
    "explanation": "从 c 向上爬两级到达 a 层级，然后追加 item。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "在 app/deep/nested/view 内部，(...)photo/[id] 拦截哪个路由？",
    "options": [
      "/deep/nested/view/photo/[id]",
      "/deep/photo/[id]",
      "/photo/[id]",
      "/nested/photo/[id]"
    ],
    "correctIndex": 2,
    "explanation": "三个点表示绝对路径，从任意深度都指向根级的 photo 段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "用户从 /feed 软点击到 /feed/photo/3，然后刷新。刷新后会看到什么？",
    "options": [
      "模态框仍然覆盖在 feed 上",
      "没有任何照片的 feed",
      "来自拦截文件夹的 404",
      "/feed/photo/3 处的完整照片页面"
    ],
    "correctIndex": 3,
    "explanation": "硬加载会绕过拦截，直接解析规范的照片页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "关闭照片模态框会回到 /feed。feed 的滚动位置会怎样？",
    "options": [
      "保持不变，因为背景页面从未卸载",
      "重置到顶部",
      "丢失，因为 URL 改变了",
      "由框架从 localStorage 恢复"
    ],
    "correctIndex": 0,
    "explanation": "底层的 children 内容一直挂载在插槽后面，因此其界面状态在覆盖层关闭后仍然保留。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "app/@modal/(.)login/page.tsx 位于 app 下。从 /pricing 点击登录链接会软导航到哪里？",
    "options": [
      "/pricing/login",
      "/login，作为覆盖在 pricing 上的模态框",
      "/(.)login",
      "无处可去；拦截需要一个 feed 段"
    ],
    "correctIndex": 1,
    "explanation": "从根插槽进行的同级拦截会把登录页作为覆盖层，而 pricing 仍是背景页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "朋友在新标签页中打开了指向 /feed/photo/9 的可分享链接。他们会看到什么？",
    "options": [
      "模态框覆盖在别人的 feed 上",
      "强制打开对话框的 feed",
      "独立的照片页面",
      "重定向到 /feed"
    ],
    "correctIndex": 2,
    "explanation": "冷加载没有可保留的背景上下文，因此规范页面才是正确的结果。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "放置 app/feed/modal/(..)photo/[id] 的本意是 /feed/photo/[id]。多出的 modal 文件夹使 (..) 向上爬到？",
    "options": [
      "根级的 /photo/[id]",
      "/feed/modal/photo/[id]",
      "布局文件",
      "/feed/photo/[id]"
    ],
    "correctIndex": 3,
    "explanation": "计数是相对于所在文件夹的，因此从 feed/modal 向上爬一级先到达 feed，再进入 photo。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "被拦截的对话框中包含一个指向规范照片页面的链接。通过普通锚点以硬导航的方式跟随它会怎样？",
    "options": [
      "加载完整的照片页面，因为这是一个文档请求",
      "仍然被自动拦截",
      "与插槽发生 409 冲突",
      "完全移除 URL"
    ],
    "correctIndex": 0,
    "explanation": "拦截与客户端软路由绑定；文档请求会解析规范路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "登录表单提交成功并渲染：\n\n```\n\n<Link href=\"/dashboard\" replace>\n\n```\n\n用户按下“返回”。会出现什么？",
    "options": [
      "登录之前的页面，因为 replace 覆盖了表单条目",
      "来自历史记录的登录页面",
      "又是 /dashboard",
      "空白的历史记录状态"
    ],
    "correctIndex": 0,
    "explanation": "replace 会替换当前历史条目，因此“返回”会跳过临时的登录界面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "商品网格中的链接使用了对象形式的 href。\n\n```\n\n{ pathname: \"/item/[id]\", query: { id: \"kb-9\", ref: \"sale\" } }\n\n```\n\n会生成哪个 URL？",
    "options": [
      "/item/[id]?id=kb-9&ref=sale",
      "/item/kb-9?ref=sale",
      "/kb-9?ref=sale",
      "/item?id=kb-9"
    ],
    "correctIndex": 1,
    "explanation": "id 会填充方括号段，而其余的查询值则成为搜索参数。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "在生产环境中，页脚里指向静态 /pricing 页面的链接滚动进入视口。在任何点击之前，Link 会做什么？",
    "options": [
      "等待点击，然后获取所有内容",
      "在悬停之前拒绝导航",
      "通过 prefetch 在后台下载 pricing 资源",
      "仅在提交之后才预取"
    ],
    "correctIndex": 2,
    "explanation": "在生产环境中，可见的静态链接会被预取，因此随后的导航感觉是即时的。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "performance"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "一个服务端渲染的文章列表把文章映射为 Link 组件，且没有任何 use client 文件。点击其中一个仍然会软导航，因为：",
    "options": [
      "整个页面秘密地变成了客户端组件",
      "在 React 中锚点总是软导航",
      "浏览器缓存了目标地址",
      "Link 由框架作为客户端组件提供"
    ],
    "correctIndex": 3,
    "explanation": "导入框架的客户端组件并不会把它的服务端父级变成客户端包。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "server-components"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "从 /docs 顶部点击指向 /docs#install 的 Link。浏览器会如何处理该哈希？",
    "options": [
      "导航到同一页面上的 install 锚点",
      "忽略哈希并重新加载",
      "把片段当作独立页面预取",
      "从 URL 中去除哈希"
    ],
    "correctIndex": 0,
    "explanation": "带哈希的 href 指向页面内锚点，因此现有文档会滚动，而不是进行路由。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "中键点击 Link 会在新标签页中打开。为什么这能正常工作？",
    "options": [
      "Link 手动调用了 window.open",
      "渲染出的元素是真正的锚点，其 href 由浏览器原生处理",
      "中键点击被转换为 router.push",
      "预取提前打开了标签页"
    ],
    "correctIndex": 1,
    "explanation": "真正的锚点保留了原生浏览器手势，而基于按钮的伪链接会破坏这些手势。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "某个 Link 的 href 是 \"https://example.com/docs\"。点击时会发生哪种导航？",
    "options": [
      "客户端路由到内部镜像",
      "构建时重写为 /docs",
      "普通的外部文档导航",
      "对外部站点的预取"
    ],
    "correctIndex": 2,
    "explanation": "绝对的外部 URL 交给浏览器处理，而不是内部路由器。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "一个标签栏使用\n\n```\n<Link href=\"/tab/a\" scroll={false}>\n```\n\n来保留内部滚动。点击它会保持什么？",
    "options": [
      "上一页面的垂直位置",
      "页脚保持固定",
      "浏览器缩放级别",
      "什么都不保持；选择退出滚动会禁用滚动到顶部的步骤"
    ],
    "correctIndex": 3,
    "explanation": "scroll={false} 让自行管理滚动容器的界面退出默认的顶部重置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "对象 href 中的查询值包含一个空格：\n\n```\n\n{ q: \"hello world\" }\n\n```\n\n生成的 URL 包含？",
    "options": [
      "由路由器安全编码的 Hello%20world",
      "一个字面空格",
      "仅加号的路径，破坏路由",
      "被截断的查询"
    ],
    "correctIndex": 0,
    "explanation": "结构化 href 会序列化并编码值，避免原始插值产生无效 URL。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "在生产环境中，一个动态的 /reports 链接进入视口。预取在点击之前预热了什么？",
    "options": [
      "永久地预热整个动态报告数据",
      "路由外壳直到其加载边界，而不是过期的最终数据",
      "页面上每一个被链接的报告",
      "什么都没有，因为动态路由从不预取"
    ],
    "correctIndex": 1,
    "explanation": "动态预取在设计上是部分的，它预热导航外壳，同时在点击时保持数据新鲜。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "loading-ui"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "一个筛选按钮执行：\n\n```\n\nrouter.replace(`/catalog?sort=${value}`, { scroll: false })\n\n```\n\n网格和滚动会发生什么？",
    "options": [
      "完全重新加载并回到顶部",
      "软导航以新的 searchParams 重新渲染，同时滚动位置保持不变",
      "只有地址栏文字改变，数据保持过期",
      "堆叠一个新的历史条目"
    ],
    "correctIndex": 1,
    "explanation": "replace 驱动客户端导航，不会推入历史记录或重置滚动，符合筛选式更新的场景。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "悬停时，菜单调用了 router.prefetch(\"/checkout\")。之后的点击会受益，因为：",
    "options": [
      "结账数据被永久冻结",
      "表单被自动提交",
      "路由已被提前预热，降低了导航延迟",
      "路由器缓存被绕过"
    ],
    "correctIndex": 2,
    "explanation": "预取把路由工作提前，因此点击时会针对已经预热的数据载荷进行解析。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "在客户端表单中编辑个人资料后，成功回调调用了 router.refresh()。页眉中的名称更新了，但表单状态保留，因为：",
    "options": [
      "刷新会重新加载文档",
      "表单被对 React 隐藏了",
      "Cookie 被清除了",
      "服务端数据载荷被重新请求，而客户端树保持不变"
    ],
    "correctIndex": 3,
    "explanation": "刷新会使路由器/服务端缓存失效以获取当前数据，同时不会卸载客户端组件。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "在账单页面上，导航链接把 usePathname() 与 \"/billing\" 进行比较。比较结果是？",
    "options": [
      "true，因为当前路径名是 /billing",
      "\"/invoices\"，下一个路由",
      "在每次客户端导航期间为 null",
      "一个带有 pathname 字段的对象"
    ],
    "correctIndex": 0,
    "explanation": "该 hook 返回当前路径字符串，使活动状态的判断变得直接。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "对于 /search?q=react&page=2，客户端组件打印 useSearchParams().get(\"q\") 的结果。它会打印？",
    "options": [
      "\"page\"",
      "\"react\"",
      "\"2\"",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "该 hook 把实时查询字符串作为只读参数暴露出来，供客户端读取。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "结账成功后，按钮调用了 router.back()。用户会落到？",
    "options": [
      "总是首页",
      "刷新后的结账页面",
      "上一个历史条目，就像浏览器的“返回”手势",
      "登录界面"
    ],
    "correctIndex": 2,
    "explanation": "以编程方式返回镜像了历史遍历，复用之前的条目及其滚动恢复。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "一个静态预渲染的页面使用了 useSearchParams，而该客户端组件周围没有 Suspense 边界。`next build` 会报告？",
    "options": [
      "什么都没有；静态页面会自动退出",
      "布局中的类型错误",
      "仅仅是性能警告",
      "针对使用搜索参数的客户端组件的缺少 Suspense 错误"
    ],
    "correctIndex": 3,
    "explanation": "静态生成在预渲染期间无法解析实时搜索参数，因此需要一个边界来流式传输该部分。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "streaming"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "进度条需要像 Pages Router 那样的路由变化事件。在 App Router 中，团队改用？",
    "options": [
      "监视向慢速段导航的过渡/待定状态",
      "router.events.on(\"routeChangeStart\")",
      "仅使用 window.onpopstate",
      "Link 的 onClick 时间戳"
    ],
    "correctIndex": 0,
    "explanation": "App Router 用 React 过渡和加载边界来建模待定导航，而不是单例事件发射器。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "loading-ui"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "从 /a 点击 push 到 /b，然后返回，滚动会回到？",
    "options": [
      "总是 /a 的顶部",
      "离开 /a 时的位置",
      "/b 的页脚",
      "来自预取的随机偏移"
    ],
    "correctIndex": 1,
    "explanation": "历史条目会保留滚动位置，因此返回导航会恢复到用户原来的位置。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "服务端页面在没有 use client 的文件中尝试使用来自 next/navigation 的 useRouter。构建失败，因为：",
    "options": [
      "路由器不能与链接一起使用",
      "服务端页面完全无法读取 URL",
      "导航 hook 需要客户端组件边界",
      "next/navigation 只适用于 Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "浏览器路由器状态仅存在于客户端，因此命令式导航必须位于 use client 边界之后。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "使用配置 { source: \"/blog/:slug\", destination: \"/posts/:slug\", permanent: true } 时，对 /blog/hello 的 GET 请求会响应？",
    "options": [
      "200 及博客内容",
      "重写，保持 /blog/hello 可见",
      "308 重定向到 /posts/hello",
      "404，因为 :slug 是字面量"
    ],
    "correctIndex": 2,
    "explanation": "永久配置重定向会替换捕获组，并对新 URL 使用可缓存的永久状态码。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "服务端组件为迁移后的着陆页调用了 permanentRedirect(\"/new-home\")。浏览器会收到？",
    "options": [
      "307 到 /new-home",
      "302 到 /new-home",
      "200，渲染旧页面",
      "308 到 /new-home"
    ],
    "correctIndex": 3,
    "explanation": "永久变体用 308 表示持久迁移，同时保留请求方法的语义。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "对 /api/data 的请求被重写为 https://backend.internal/data。地址栏显示？",
    "options": [
      "/api/data，而内容来自后端",
      "https://backend.internal/data",
      "/data",
      "重定向链警告"
    ],
    "correctIndex": 0,
    "explanation": "外部重写会不可见地代理，因此用户保留第一方 URL。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "存在真实的 app/promo/page.tsx，并且一个 afterFiles 重写把 /promo 映射到 /sale。GET /promo 会提供？",
    "options": [
      "重写结果，覆盖文件系统",
      "真实的 promo 页面，因为 afterFiles 仅在没有文件匹配时运行",
      "到 /sale 的重定向",
      "409 冲突"
    ],
    "correctIndex": 1,
    "explanation": "afterFiles 是填补空缺的阶段，因此已存在的页面优先。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "同一个真实页面又被一个指向 /sale 的 beforeFiles 重写命中。现在 GET /promo 会提供？",
    "options": [
      "真实页面",
      "永久重定向",
      "在 /promo URL 下提供 /sale 的内容",
      "回退页面"
    ],
    "correctIndex": 2,
    "explanation": "beforeFiles 在文件系统检查之前运行，有意遮蔽了真实页面。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "一个路由处理器执行：\n\n```\n\nNextResponse.redirect(new URL(\"/home\", request.url))\n\n```\n\n对于发往 shop.example.com/old 的请求，Location 是？",
    "options": [
      "相对路径 \"/home\"",
      "http://localhost:3000/home",
      "未定义，因为处理器需要手动输入绝对路径",
      "https://shop.example.com/home"
    ],
    "correctIndex": 3,
    "explanation": "以 request.url 为基准会在请求源上生成绝对的 Location。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "服务端 Action 保存订单后调用 redirect(\"/orders/9\")。刷新结果页面会怎样？",
    "options": [
      "加载订单视图，而不重复执行变更",
      "重新提交订单表单",
      "返回表单",
      "复制订单"
    ],
    "correctIndex": 0,
    "explanation": "提交后重定向把后续请求变成安全的 GET，因此刷新只是幂等的查看。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-actions"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "未认证的服务端组件调用了 redirect(\"/login?next=/billing\")。响应是？",
    "options": [
      "内联的 200 登录表单",
      "携带 next 查询的临时重定向",
      "到 /login 的重写",
      "带有警告的账单页面"
    ],
    "correctIndex": 1,
    "explanation": "redirect() 会以 307 中止渲染，指向提供的相对目标（包括其查询）。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "proxy 在路由之前把缺少 cookie 的 /en/* 请求重定向到 /en/login。一个匹配的请求会收到？",
    "options": [
      "页面渲染，然后客户端重定向",
      "到登录页内容的重写",
      "来自 proxy 代码的立即重定向",
      "来自路由器的 404"
    ],
    "correctIndex": 2,
    "explanation": "proxy 在路由之前执行，因此它的重定向响应会短路渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "middleware"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "一个配置重定向使用 permanent: false，从 /event 指向 /event-2026。浏览器和缓存会把它视为？",
    "options": [
      "永久且不可变",
      "隐藏目标的重写",
      "无效，因为目标默认必须是永久的",
      "临时的，因此之后可以安全地更改映射"
    ],
    "correctIndex": 3,
    "explanation": "非永久重定向不会被缓存为持久迁移，从而为活动保留灵活性。",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "app/page.tsx（服务端）导入标记了 \"use client\" 的 app/widget.tsx，并传入 { title: \"Hi\" }。Widget 在哪里运行？",
    "options": [
      "完全在服务端运行，包括它的 hooks",
      "只在静态生成期间运行",
      "在用户点击之前哪里都不运行",
      "作为客户端叶子组件，接收可序列化的 props"
    ],
    "correctIndex": 3,
    "explanation": "该指令创建了一个边界，因此 Widget 在浏览器中水合，并接收从服务端序列化而来的 title prop。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "一个服务端页面试图把一个已打开的数据库连接对象传给客户端 badge。会发生什么？",
    "options": [
      "边界会拒绝不可序列化的 props；应改为传递普通数据",
      "它能工作，因为对象会被完整序列化",
      "连接会在浏览器中重新创建",
      "React 只发出警告，但仍会把 socket 代码发出去"
    ],
    "correctIndex": 0,
    "explanation": "只有可序列化的形状才能跨过边界传输，因此要先在服务端提取所需的字段。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "app/chart.tsx 是 \"use client\"，并导入 ./db 直接查询数据行。构建会报告？",
    "options": [
      "成功；客户端代码可以查询数据库",
      "报错，因为 db 是服务端代码，却被拉进了客户端依赖图",
      "自动把 db 转换为 API 路由",
      "仅在开发环境给出警告"
    ],
    "correctIndex": 1,
    "explanation": "客户端模块不能导入仅限服务端的实现，因此抓取逻辑必须移到服务端父组件或处理程序中。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "一个服务端布局渲染 <ClientShell>{serverArticle}</ClientShell>，其中 serverArticle 在布局文件中组合。文章数据的抓取在哪里运行？",
    "options": [
      "在浏览器中，位于 ClientShell 内部",
      "在 service worker 中",
      "在服务端，为客户端包装器组合 children 时",
      "在水合之后通过 effect 运行"
    ],
    "correctIndex": 2,
    "explanation": "从服务端父组件传入的 children 会在服务端执行，然后作为已渲染的内容跨越边界。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "app/page.tsx 导入一个重量级图表库，只为在服务端转换数据行，并把普通数组传给一个小的客户端图表。对浏览器打包产物的影响是？",
    "options": [
      "重量级库会被发送给每个访问者",
      "因重复而翻倍",
      "在分析之前无法确定",
      "极小，因为仅限服务端的导入不会进入客户端打包产物"
    ],
    "correctIndex": 3,
    "explanation": "把转换留在服务端，是使用重量级库而不增加客户端开销的标准做法。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "performance"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "一个服务端页面把一个 Server Action 函数作为 prop 传给客户端表单。为什么普通函数不允许，而它可以？",
    "options": [
      "Server Action 是框架引用，客户端可以通过网络调用它",
      "函数会像字符串一样序列化",
      "表单变成了服务端组件",
      "props 在浏览器中求值"
    ],
    "correctIndex": 0,
    "explanation": "Action 以可调用的引用形式跨越边界，这是对纯数据 prop 规则的有意例外。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "server-actions"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "app/page.tsx（服务端）渲染\n\n```\n<Sidebar>{title}</Sidebar>\n```\n\n其中 Sidebar 是一个导入 ./menu-data 的服务端组件。菜单数据的抓取在哪里运行？",
    "options": [
      "在浏览器中，挂载之后",
      "在服务端，作为服务端树的一部分",
      "只在点击侧边栏时",
      "在客户端路由缓存中"
    ],
    "correctIndex": 1,
    "explanation": "直接的服务端组合使整个子树都在服务端执行。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "一个组件在页面文件中没有指令的情况下调用 window.addEventListener。在 App Router 中该页面是 Server Component，因此构建会？",
    "options": [
      "允许，因为 window 被 polyfill",
      "自动把组件移到客户端",
      "失败，因为浏览器全局对象和 hooks 在服务端不可用",
      "仅在生产环境发出警告"
    ],
    "correctIndex": 2,
    "explanation": "交互性必须被提取到 Client Component 中，而不能依赖自动转换。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "在数据模块顶部导入 server-only，然后从客户端文件导入该模块，会产生？",
    "options": [
      "静默成功，且守卫被移除",
      "自动生成 API 路由",
      "模块内容被加密",
      "构建错误，暴露边界违规"
    ],
    "correctIndex": 3,
    "explanation": "这个守卫的存在正是为了在服务端代码泄漏到浏览器时大声失败。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "一个异步服务端页面 await db.products()，并把数据行映射为 <Price products={rows} />，其中 rows 是普通对象。Price 客户端组件接收到的是？",
    "options": [
      "序列化后的产品数据，它可以渲染并与之交互",
      "实时的数据库游标",
      "用于查询的服务端函数",
      "在水合再次抓取之前什么也没有"
    ],
    "correctIndex": 0,
    "explanation": "普通的结果数据才是跨越到交互式叶子组件的预期负载。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "一个大型文章页面是服务端渲染的，但它的点赞按钮需要 useState。最小的正确改动是？",
    "options": [
      "把按钮提取到它自己的客户端叶子文件中",
      "给页面文件加上 use client",
      "把文章正文转换为客户端代码",
      "把抓取逻辑移进按钮"
    ],
    "correctIndex": 0,
    "explanation": "把边界下推到交互式叶子组件，可以让文章保持在服务端，并最小化发送的 JS。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "app/shell.tsx（\"use client\"）导入没有指令的 app/data-row.tsx，而 data-row 导入了一个图表库。什么会被发送到浏览器？",
    "options": [
      "只有 shell.tsx 的源码",
      "shell、data-row 以及图表库，作为客户端依赖图",
      "什么也没有，因为 data-row 缺少指令",
      "只有来自 CDN 的图表库"
    ],
    "correctIndex": 1,
    "explanation": "边界之下的导入会以传递方式加入客户端打包产物，无论有没有指令。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "一个服务端页面把\n\n```\nonClick={() => db.log()}\n```\n\n传给客户端按钮的一个 prop。边界会报告？",
    "options": [
      "成功，函数序列化没问题",
      "自动转换为 Server Action",
      "错误：不可序列化的 prop 从服务端跨越到客户端",
      "只在点击时发出警告"
    ],
    "correctIndex": 2,
    "explanation": "闭包不能按值跨越边界；应改用 Server Action 引用或普通的可序列化 prop。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "一个客户端手风琴组件包裹了作为 children 传入的、由服务端渲染的文章内容。文章是在哪里抓取的？",
    "options": [
      "在手风琴组件中，挂载之后",
      "在自动为它创建的路由处理程序中",
      "哪里都没有；children 无法携带抓取到的内容",
      "在服务端父组件中，然后作为已渲染的 children 跨越边界传入"
    ],
    "correctIndex": 3,
    "explanation": "组合让交互式外壳可以包裹服务端内容，而无需在客户端导入服务端模块。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "根布局中一个 \"use client\" 的主题切换器在子页面之间导航时能保持其深色模式状态，因为：",
    "options": [
      "共享的客户端布局在软导航期间保持挂载",
      "状态存储在 cookie 中",
      "每个页面在挂载时重新读取 localStorage",
      "布局是静态 HTML"
    ],
    "correctIndex": 0,
    "explanation": "已挂载的祖先组件在子路由变化时保留了客户端状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "layouts"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "一个服务端组件导入客户端 Tabs 组件，并把 tabsdata 作为普通数组传入。Tabs 能水合，是因为它的文件以什么开头？",
    "options": [
      "\"use server\"",
      "\"use client\"",
      "水合从不需要任何指令",
      "\"use cache\""
    ],
    "correctIndex": 1,
    "explanation": "Tabs 模块自身的指令使它成为服务端页面内部的客户端边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "一个客户端文件导入 node:fs，在模块作用域读取配置。生产构建的结果是？",
    "options": [
      "成功；Node API 会被 polyfill",
      "把 fs 转换为 fetch 调用",
      "失败，因为 Node 内置模块在浏览器打包产物中不可用",
      "只在开发环境失败"
    ],
    "correctIndex": 2,
    "explanation": "客户端依赖图的代码在浏览器中运行，而浏览器里不存在文件系统 API，因此打包器会拒绝它。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "一个客户端计数器在服务端渲染的 HTML 中显示 5，水合之后、任何点击之前仍然显示 5。这是因为：",
    "options": [
      "useState 初始化函数只在加载后的客户端运行",
      "计数器被转换成了静态 HTML",
      "水合被完全跳过",
      "水合会重放来自服务端渲染的初始状态"
    ],
    "correctIndex": 3,
    "explanation": "客户端组件会在服务端渲染一次以完成首屏绘制，然后以匹配的初始状态进行水合。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "一个 Pages Router 页面使用了 useState，而任何地方都没有指令。它能工作，是因为：",
    "options": [
      "Pages Router 页面默认就是客户端组件",
      "在 App Router 页面中指令也是可选的",
      "useState 被路由 polyfill 了",
      "该文件实际上是 Server Component"
    ],
    "correctIndex": 0,
    "explanation": "该指令的存在只是为了退出 App Router 的服务端默认行为；Pages 页面本来就是客户端渲染的。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "pages-router"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "一个客户端 widget 导入一个服务端组件文件以便在自身内部渲染。正确的重构方式是？",
    "options": [
      "保留该导入；边界只是建议性的",
      "在服务端父组件中渲染该服务端组件，并把它作为 children 传入",
      "给 widget 加上 use server",
      "把 widget 移到 public 中"
    ],
    "correctIndex": 1,
    "explanation": "服务端内容必须在客户端依赖图之外组合，并作为已渲染的 children 传入。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "一个页面需要产品和评论，两者相互独立：\n\n```\nconst [p, r] = await Promise.all([fetchProduct(id), fetchReviews(id)]);\n```\n\n这些请求如何运行？",
    "options": [
      "严格地一个接一个",
      "并行运行，两者都在 await 之前启动",
      "仅当组件是客户端组件时",
      "评论会等待产品渲染完成"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all 会一起启动独立的工作，消除本可避免的瀑布式等待。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "一个页面调用 preload(id) 而不 await，渲染一个页头，然后子组件 await 用 React cache() 构建的 getItem(id)。为什么要 preload？",
    "options": [
      "为了一致性而抓取两次",
      "为了禁用记忆化",
      "为了在页头渲染期间就发起请求，使子组件的 await 更早完成",
      "为了把抓取移到浏览器"
    ],
    "correctIndex": 2,
    "explanation": "预加载让网络延迟与渲染重叠，而 cache() 保证两边共享同一个结果。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "两个同级服务端组件在一次渲染中用相同的 GET 选项抓取同一个产品 URL。会发生多少次网络请求？",
    "options": [
      "两次，每个组件一次",
      "零次，因为同级组件共享 props",
      "每个浏览器标签页一次",
      "一次，因为请求记忆化"
    ],
    "correctIndex": 3,
    "explanation": "相同的 GET 会在每次渲染过程中被记忆化，从而把重复项合并为单个请求。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "一个页面必须先抓取用户，然后用用户 id 抓取该用户的订单。先 await 用户是？",
    "options": [
      "必要的，因为订单依赖于用户结果",
      "一个可由 Promise.all 修复的缺陷",
      "仅在客户端组件中才需要",
      "通过不带过滤条件抓取订单即可避免"
    ],
    "correctIndex": 0,
    "explanation": "依赖型查询在输入存在之前无法开始，因此这个顺序是内在的，而非偶然的。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "一次服务端 fetch 返回状态 500 和 JSON 错误响应体，而代码从不检查 res.ok。页面很可能渲染？",
    "options": [
      "自动渲染错误边界",
      "把错误字段当作产品数据来渲染",
      "React 渲染出的空白页面",
      "重定向到 /500"
    ],
    "correctIndex": 1,
    "explanation": "fetch 在 HTTP 错误时仍会 resolve，因此未检查的代码会把错误负载误认为成功的数据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "error-handling"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "一个服务端页面不 await 就启动 fetch(url)，并把该 promise 传给使用 use() 的客户端组件。客户端会显示？",
    "options": [
      "永久显示 undefined",
      "服务端源码",
      "先是挂起的 fallback，然后是解析后的数据",
      "按设计出现的水合错误"
    ],
    "correctIndex": 2,
    "explanation": "把进行中的 promise 交给客户端，可以让客户端在同一个由服务端发起的请求上挂起。",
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
    "question": "一个仪表盘客户端组件使用 SWR 每 30 秒轮询通知，而营销页面在服务端抓取。这种划分是合理的，因为：",
    "options": [
      "框架要求使用 SWR",
      "服务端抓取无法读取 URL",
      "轮询会在各处禁用静态生成",
      "每个用户的实时数据适合客户端抓取；公开内容适合服务端渲染"
    ],
    "correctIndex": 3,
    "explanation": "新鲜度和个性化需求因界面而异，因此抓取所在一侧也应不同。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "一个布局用带缓存的辅助函数抓取一次会话用户，而每个设置页面都读取同一个辅助函数。每次请求底层的查询？",
    "options": [
      "一次，通过 cache() 共享",
      "每个页面一次，加上每个布局一次",
      "零次，因为布局无法抓取",
      "两次，因为记忆化是按组件进行的"
    ],
    "correctIndex": 0,
    "explanation": "把查询包在 React cache() 中，会在整个渲染树中共享结果。",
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
    "question": "一个缓慢的推荐组件在 Suspense 下于自身内部抓取，而它上方的主视觉内容是静态的。访问者首先看到？",
    "options": [
      "在推荐完成之前什么也看不到",
      "立即看到主视觉，仅在推荐部分周围显示 fallback",
      "整个页面报错",
      "推荐骨架替换掉主视觉"
    ],
    "correctIndex": 1,
    "explanation": "组件级抓取配合就近的边界，可以流式输出快速的部分，而无需等待缓慢的部分。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "在一次 Server Action 变更之后，页面必须显示最新的服务端数据。该 action 通常会调用 revalidatePath，因为：",
    "options": [
      "变更之后禁止客户端抓取",
      "action 无法返回数据",
      "缓存的服务端读取需要失效才能反映这次写入",
      "路由必须被重建"
    ],
    "correctIndex": 2,
    "explanation": "写入必须使那些否则会返回过期缓存内容的读取失效。",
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
    "question": "在一次渲染中，两个组件使用 cache: \"force-cache\" 获取 https://api.example.com/config。在同一生产请求序列中的第二次获取时会发生什么？",
    "options": [
      "会发出第二次网络请求",
      "响应因重复而被拒绝",
      "复用已记忆化/缓存的响应，不再进行获取",
      "页面变为动态"
    ],
    "correctIndex": 2,
    "explanation": "相同的获取会通过记忆化以及第一次获取建立的 force-cache 数据缓存条目而合并。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "在一次部署中，一个 \"use cache\" 辅助函数 getMenu(locale) 先以 \"en\" 调用，再以 \"fr\" 调用。底层查询最多运行多少次？",
    "options": [
      "总共一次，第一个语言环境胜出",
      "无限次，缓存会忽略参数",
      "首次构建后为零次",
      "在新鲜期内每个不同参数各一次"
    ],
    "correctIndex": 3,
    "explanation": "序列化后的参数作为不同条目的键，因此每个语言环境各计算一次并独立缓存。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "一个页面既渲染 Date.now()，又读取 headers()。在生产环境中，为什么每个请求都是全新的？",
    "options": [
      "headers() 是动态 API，使该路由退出静态缓存",
      "Date.now 会禁用缓存",
      "静态路由从不被缓存",
      "时钟会绕过 React 缓存"
    ],
    "correctIndex": 0,
    "explanation": "每请求的输入会强制动态渲染，因此没有任何构建时负载能复用于所有访客。",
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
    "question": "一个在构建时预渲染的静态页面会向每位访客显示构建时间戳，直到重新验证。哪个缓存保存着该渲染结果？",
    "options": [
      "仅浏览器 HTTP 缓存",
      "存储静态负载的完整路由缓存",
      "请求记忆化",
      "图像优化器缓存"
    ],
    "correctIndex": 1,
    "explanation": "完整路由缓存提供完全相同的预渲染结果，这就是构建时的值持续存在的原因。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "标记为 \"products\" 的条目在三个页面上被缓存。执行了 revalidateTag(\"products\")。下次会刷新什么？",
    "options": [
      "仅调用它的那个页面",
      "整个服务器缓存，包括会话",
      "所有共享 products 标签的条目",
      "什么都不刷新，标签还需要配合路径调用"
    ],
    "correctIndex": 2,
    "explanation": "标签失效是基于分组的，会一次性让所有匹配条目跨路由过期。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "软导航离开后按下返回键，会立即回到之前查看过的页面。是哪一层实现了这种速度？",
    "options": [
      "数据库查询缓存",
      "图像缓存",
      "Service Worker 预缓存",
      "保存已访问路由负载的客户端路由缓存"
    ],
    "correctIndex": 3,
    "explanation": "已访问的路由负载保留在客户端，使历史遍历能够复用先前的组件树。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "navigating"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "cacheLife(\"hours\") 被应用到一个统计辅助函数上。与 \"days\" 相比，其条目预期会怎样？",
    "options": [
      "更早过期，对应更短的新鲜度配置",
      "永不过期",
      "仅在浏览器中缓存",
      "跳过标签失效"
    ],
    "correctIndex": 0,
    "explanation": "配置编码了不同的陈旧窗口，因此按小时的数据比按天的数据刷新得更频繁。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "一个 \"use cache\" 函数返回当前用户的订单，但仅以函数名为键。两个已登录用户会面临什么风险？",
    "options": [
      "缓存命中翻倍",
      "如果身份不在键中，就会看到最先被缓存的某位用户的订单",
      "框架自动按用户分区",
      "生产环境中的构建错误"
    ],
    "correctIndex": 1,
    "explanation": "对每用户数据进行共享缓存而键中不含身份信息，会带来正确性和隐私风险。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "```\nfetch(url, { cache: \"force-cache\" })\n```\n\n在构建时首次为某个配置端点调用。之后的生产请求会复用它，因为：",
    "options": [
      "浏览器会缓存服务器获取",
      "React 跨进程进行记忆化",
      "数据缓存会在请求之间持久保存响应",
      "该 URL 被添加到公共资源中"
    ],
    "correctIndex": 2,
    "explanation": "force-cache 会把响应存入服务器数据缓存，以便后续渲染复用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "在一次渲染中，被 React cache() 包裹的 getUser() 分别由布局和页面调用。底层用户查询有几次？",
    "options": [
      "每个组件一次",
      "零次，cache() 会自行获取",
      "每次导航永远一次",
      "该请求总共一次"
    ],
    "correctIndex": 3,
    "explanation": "React cache 按请求进行记忆化，因此所有调用方共享第一次计算。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "一个服务器操作更新了一篇文章，然后调用 revalidatePath(\"/blog/[slug]\", \"page\")。下次访问时哪些页面会重新生成？",
    "options": [
      "仅字面上的 /blog/[slug] URL",
      "仅首页",
      "应用中的每个路由",
      "所有匹配该模板且已生成的博客文章页面"
    ],
    "correctIndex": 3,
    "explanation": "该动态模板针对的是已生成文章页面的整个家族进行重新生成。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "在 revalidateTag(\"products\") 之后，下一位访问产品列表的访客会看到什么？",
    "options": [
      "重新生成并全新获取的产品数据",
      "陈旧的产品数据，直到下一次部署",
      "带标签页面的 404",
      "标签名被渲染为内容"
    ],
    "correctIndex": 0,
    "explanation": "已失效的带标签条目会在下一次请求时按需重新生成。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "一个 webhook POST /api/revalidate 会校验密钥请求头，然后调用 revalidatePath(\"/news\")。携带错误密钥的请求会收到什么？",
    "options": [
      "无论如何都会成功失效",
      "因校验失败而被拒绝，且不会失效",
      "重定向到 /news",
      "新闻页面内容"
    ],
    "correctIndex": 1,
    "explanation": "经过认证的 webhook 是一道防线，可防止陌生人强行造成缓存频繁更替。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "一个设置了 revalidate 60 的 ISR 页面在 t=61 时被请求，然后在后台工作完成后再次被请求。两位访客分别看到什么？",
    "options": [
      "两者都阻塞并看到全新内容",
      "第一个看到 404，第二个看到内容",
      "第一个立即看到陈旧内容，第二个看到重新生成的内容",
      "两者都永远看到构建时的版本"
    ],
    "correctIndex": 2,
    "explanation": "stale-while-revalidate 会先返回旧副本，并在后续请求中换上重新生成的结果。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "一个产品出现在标记为 \"catalog\" 的缓存获取中，也出现在同样标记为 \"catalog\" 的请求头中。一次 revalidateTag(\"catalog\") 会刷新什么？",
    "options": [
      "仅获取响应，不包括已渲染的页面",
      "仅请求头",
      "什么都不刷新，直到计时器过期",
      "共享该标签的两个界面在下一次渲染时都会刷新"
    ],
    "correctIndex": 3,
    "explanation": "标签分组会联合所有依赖的条目，无论它由哪个组件获取。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "一个操作保存了设置更改并重新验证了该路径，但已打开的标签页仍显示旧值，直到：",
    "options": [
      "刷新或导航重新请求路由负载",
      "该标签页永远关闭",
      "服务器重启",
      "CSS 被重新编译"
    ],
    "correctIndex": 0,
    "explanation": "失效影响的是未来的请求；已挂载的客户端组件树需要一次刷新才能拉取新的负载。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "navigating"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "在计费操作之后执行了 revalidatePath(\"/dashboard\", \"page\")。计费叶子页面会在下次访问时重新生成，而关于页面呢？",
    "options": [
      "也会重新生成",
      "不受影响，因为失效仅限页面范围",
      "返回 404",
      "丢失它们的布局"
    ],
    "correctIndex": 1,
    "explanation": "页面范围会把影响半径限制在指定路由的叶子页面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "一次获取使用了以下配置：\n\n```\n\nnext: { revalidate: 30, tags: [\"menu\"] }\n\n```\n\n三十秒过去，期间没有标签失效。下一次请求会怎样？",
    "options": [
      "必须等待重新部署",
      "抛出错误，因为标签已过期",
      "根据陈旧窗口在提供旧内容或重新获取后重新生成",
      "把标签当作数据读取"
    ],
    "correctIndex": 2,
    "explanation": "基于时间的过期和标签是同一份条目重新生成的独立触发条件。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "编辑在外部 CMS 中修改了内容，但没有 webhook。ISR 页面最终仍会更新，因为：",
    "options": [
      "CMS 会推送到浏览器",
      "标签会自动检测外部编辑",
      "静态页面直接轮询 CMS",
      "其重新验证间隔过期，重新生成时会再次获取"
    ],
    "correctIndex": 3,
    "explanation": "基于时间的重新验证是针对非应用自身发起的变更的安全网。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "一个变更操作更新了数据库，重新验证列表路径，然后重定向到该路径。目标页面会显示什么？",
    "options": [
      "最新数据，因为失效发生在重定向渲染之前",
      "变更前缓存的数据",
      "来自写入后重定向的错误",
      "再次显示表单"
    ],
    "correctIndex": 0,
    "explanation": "在后续 GET 之前执行失效，可保证所查看的页面反映此次写入。",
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
    "question": "一次构建预渲染了一个不使用动态 API 的营销页面。在生产环境中，构建输出将其标记为静态，这意味着请求由什么提供？",
    "options": [
      "预渲染的负载，不再重新渲染",
      "每位访客都进行一次全新的服务器渲染",
      "仅浏览器缓存",
      "客户端副本"
    ],
    "correctIndex": 0,
    "explanation": "静态路由会跳过每请求渲染，因为其负载在构建时就已存在。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "output: \"export\"，加上页面中使用默认优化的远程 Image。`next build` 会怎样？",
    "options": [
      "静默成功并生成优化后的图像",
      "报错/提示：在导出模式下，图像优化器需要 unoptimized 或自定义加载器",
      "把图像转换为路由处理器",
      "自动把图像下载到 public 中"
    ],
    "correctIndex": 1,
    "explanation": "请求时优化无法在静态主机上运行，因此导出时需选择退出或提供加载器。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "images"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "一个页面读取 (await headers()).get(\"x-region\") 来选择内容。它在生产环境中的类型是？",
    "options": [
      "完全静态",
      "仅客户端",
      "动态，因为请求头随每个请求而变化",
      "仅导出"
    ],
    "correctIndex": 2,
    "explanation": "每请求的请求头在构建时无法得知，因此此类路由会动态渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "headers"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "一个静态生成的页面包含一个客户端计数器。访客可以点击该计数器，因为：",
    "options": [
      "静态页面不发送 JavaScript",
      "计数器在服务器上每次点击都重新渲染",
      "静态生成包含 SPA 回退",
      "客户端组件在预渲染的 HTML 之上进行水合"
    ],
    "correctIndex": 3,
    "explanation": "静态指的是 HTML 的生成方式，并不意味着没有客户端交互性。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "generateStaticParams 为 app/[lang]/page.tsx 枚举语言环境 \"en\" 和 \"fr\"。构建之后，哪些响应由预渲染负载提供？",
    "options": [
      "/en 和 /fr",
      "仅 /en",
      "访客偏好的任意语言",
      "在首次请求之前没有"
    ],
    "correctIndex": 0,
    "explanation": "每个枚举出的组合都会生成一个具体的预渲染页面。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "在使用 output export 执行 `next build` 之后，静态主机应指向哪个文件夹？",
    "options": [
      ".next/server",
      "out/",
      "public/",
      "项目根目录"
    ],
    "correctIndex": 1,
    "explanation": "导出会把一个自包含的静态站点写入 out/，可直接用于任何静态文件主机。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "一个页面根据 searchParams.q 分支来显示结果。在构建时它的类型变成？",
    "options": [
      "针对空查询为静态",
      "自动成为客户端组件",
      "动态，因为 q 随每个请求到达",
      "仅导出的路由"
    ],
    "correctIndex": 2,
    "explanation": "无界的查询值无法预渲染，因此该路由会按请求渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "navigating"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "```\nexport const dynamic = \"force-static\"\n```\n\n被添加到一个依赖获取的页面。在生产环境中，获取结果会被视为？",
    "options": [
      "对每位访客重新获取",
      "仅发送到浏览器",
      "被路由器阻止",
      "作为静态构建数据缓存"
    ],
    "correctIndex": 3,
    "explanation": "force-static 断言该路由的负载是构建时数据，从而大量缓存其获取结果。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "一个静态外壳显示在加载后由客户端获取的用户名称。该名称不在构建输出中，因为：",
    "options": [
      "在共享的静态页面上，每用户数据必须由客户端到达",
      "构建不能包含文本",
      "名称在构建时被加密",
      "静态页面完全禁止个性化"
    ],
    "correctIndex": 0,
    "explanation": "共享的预渲染会排除身份信息；客户端增量在交付后再进行个性化。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "一个目录的 generateStaticParams 返回 500 个 slug，构建生成页面需要数分钟。成本驱动因素是？",
    "options": [
      "浏览器水合速度",
      "在构建时生成 500 个具体预渲染页面",
      "CDN 缓存未命中",
      "客户端路由缓存大小"
    ],
    "correctIndex": 1,
    "explanation": "构建时间随枚举的路由数量增长，因为每个路由都会预先渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "一个页面导出 revalidate = 45 并显示构建计数器。在 t=0、t=20、t=46 以及重新生成之后的访问分别显示什么计数器值？",
    "options": [
      "0、20、46、46，在 46 时阻塞",
      "0、0、0（触发过期内容），然后是重新生成的值",
      "0、20、46、47，全部是新鲜的阻塞响应",
      "一直为 0，直到重新部署"
    ],
    "correctIndex": 1,
    "explanation": "在时间窗口内提供的是缓存副本；过期后的第一个请求会在为下一个请求重新生成的同时返回过期内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "导出了 revalidate = false，且数据库发生了变化。访客只会在什么时候看到新数据？",
    "options": [
      "45 秒后自动",
      "他们下一次点击时",
      "重新部署或显式的按需失效之后",
      "浏览器缓存过期后"
    ],
    "correctIndex": 2,
    "explanation": "false 会禁用定时重新生成，因此要获得最新内容需要重新构建或主动失效。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "天气页面上的 revalidate = 0 会让每次访问？",
    "options": [
      "永远提供构建时的天气",
      "仅在后台重新生成",
      "返回静态导出",
      "每个请求都渲染最新的服务器数据"
    ],
    "correctIndex": 3,
    "explanation": "0 会关闭 ISR 时间窗口，实际上就是要求动态渲染。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "部署后请求一个新的 slug /posts/launch，使用默认的 dynamicParams。它被生成之后会：",
    "options": [
      "被缓存，并受该路由的 ISR 过期时间约束",
      "在查看一次后被删除",
      "永远不缓存，只提供给请求者",
      "被重定向到静态的同级页面"
    ],
    "correctIndex": 0,
    "explanation": "按需生成会进入与构建时页面相同的 ISR 缓存生命周期。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "dynamic-routes"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "在 600 秒窗口内的 t=10 时，一个 webhook 针对该页面的 tag 调用了 revalidateTag。下一个请求会看到？",
    "options": [
      "旧内容，直到 t=600",
      "刚重新生成的内容，因为按需失效会绕过定时器",
      "一个 404 触发页面",
      "只有 webhook 的响应"
    ],
    "correctIndex": 1,
    "explanation": "按需失效会加速重新生成，无论定时器进行到哪个位置。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "同样的 ISR 配置以 output: \"export\" 部署到文件托管服务。过期后的重新生成会怎样？",
    "options": [
      "从静态文件中正常工作",
      "在每个访客的浏览器中进行",
      "无法运行，因为没有服务器来执行重新生成",
      "触发一次 GitHub Actions 构建"
    ],
    "correctIndex": 2,
    "explanation": "ISR 需要运行时来重新渲染已过期的路由；静态导出会冻结在构建输出上。",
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
    "question": "两名访客在刚过期后到达。如果重新生成已经完成，第二名访客通常会收到什么？",
    "options": [
      "始终是同一份过期副本",
      "永远是一个加载骨架",
      "重定向到首页",
      "重新生成后的页面"
    ],
    "correctIndex": 3,
    "explanation": "一旦后台重新生成完成，缓存就会为后续请求保存最新的内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "一个目录页面使用 revalidate = 3600，编辑每小时通过 tag webhook 发布更正。典型的新鲜度是？",
    "options": [
      "最坏情况是每小时一次，但通过 webhook 打上 tag 的更改会在失效后的下一个请求出现",
      "始终恰好一小时",
      "永不更新，因为 tag 会永久覆盖定时器",
      "每次按键都实时更新"
    ],
    "correctIndex": 0,
    "explanation": "同时使用两种触发方式，既能得到有界的过期窗口，又能让已知的更改立即更新。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "一名访客在过期时收到了过期内容，并立刻抱怨修复没有出现。正确的解释是：",
    "options": [
      "ISR 静默失败了",
      "他的请求触发了后台重新生成；下一个请求会得到修复",
      "该页面从未被缓存",
      "定时器只在午夜运行"
    ],
    "correctIndex": 1,
    "explanation": "stale-while-revalidate 有意用那一次响应的新鲜度换取零额外延迟。",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "一个页面导出了 revalidate = 120，但读取 cookies 来个性化横幅。个性化部分会强制？",
    "options": [
      "对所有人提供纯静态内容",
      "自动进行 output 导出",
      "对该个性化路由进行动态渲染",
      "仅客户端路由"
    ],
    "correctIndex": 2,
    "explanation": "每个请求的 cookie 输入与单一缓存内容相冲突，因此仅靠 ISR 无法实现个性化。",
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
    "question": "一个页面有静态页头，以及 Suspense 内一个较慢的异步图表。第一个刷出的数据块包含？",
    "options": [
      "只有已完成的图表",
      "在图表解析完成前什么都没有",
      "页头和图表的后备内容",
      "一条错误边界消息"
    ],
    "correctIndex": 2,
    "explanation": "外壳和后备内容会尽早刷出；图表数据块在就绪后替换后备内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "存在 app/reports/loading.tsx，且 /reports 页面在等待数据。从 /home 进行软导航时会立即显示？",
    "options": [
      "空白的浏览器窗口",
      "永远冻结的首页",
      "整页文档重载的加载转圈",
      "共享布局内的 reports 骨架"
    ],
    "correctIndex": 3,
    "explanation": "分段加载边界会在目标内容流式传输时提供即时反馈。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "一个巨大的 Suspense 同时包裹了较快的标题和较慢的表格。标题的首次绘制会被什么延迟？",
    "options": [
      "较慢的表格，因为两者共享同一个后备内容",
      "不会延迟，边界会自动按组件划分",
      "仅布局",
      "客户端水合"
    ],
    "correctIndex": 0,
    "explanation": "粗粒度的边界会让同级组件受最慢成员牵制；将它们拆分即可恢复独立流式传输。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "一个较慢的异步布局在返回子内容之前等待菜单数据获取。访客只会在什么时候看到外壳？",
    "options": [
      "页面解析完成，菜单默认稍后流式传输",
      "菜单解析完成，因为后代要等待布局",
      "水合完成",
      "路由缓存过期"
    ],
    "correctIndex": 1,
    "explanation": "祖先的 await 会阻塞整个子树；在布局内将慢速菜单本身包进 Suspense 即可解决卡顿。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "layouts"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "两个同级区块各有一个 Suspense；左侧在 100ms 内解析完成，右侧需要 2s。在 150ms 时屏幕显示？",
    "options": [
      "什么都没有",
      "两个后备内容",
      "左侧内容加上右侧后备内容",
      "只有右侧内容"
    ],
    "correctIndex": 2,
    "explanation": "独立的边界会在各自完成时流式传输，而不是同步进行。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "一个流式传输的推荐组件抛出错误，且 app/error.tsx 包裹了该分段。用户会看到？",
    "options": [
      "外壳被浏览器错误替换",
      "永远显示后备骨架",
      "重定向到 /500 路由处理器",
      "该区域的错误界面，同时外壳保留"
    ],
    "correctIndex": 3,
    "explanation": "错误边界也参与流式传输，只替换失败的那个子树。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "静态外壳被预渲染，个性化的问候语在 Suspense 的洞中流式传输。这是 Partial Prerendering 的形态，因为：",
    "options": [
      "外壳被缓存，而动态的洞按请求解析",
      "整个页面都是静态的",
      "问候语仅在客户端渲染",
      "外壳被导出为文件"
    ],
    "correctIndex": 0,
    "explanation": "静态外壳加上流式传输的动态洞，正是 Partial Prerendering 的标志性混合形态。",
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
    "question": "页面数据总共仍需 3s，但页头通过流式传输在 100ms 时就能绘制。哪个指标改善最直接？",
    "options": [
      "总传输大小",
      "首字节时间/首次绘制的感知",
      "数据库延迟",
      "JavaScript 包大小"
    ],
    "correctIndex": 1,
    "explanation": "即使完成时间不变，流式传输也会把可见的进展提前。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "loading.tsx 放在 app/feed 中，但导航目标是同样没有该文件的 /orders。点击链接后会显示？",
    "options": [
      "在 orders 上显示 feed 骨架",
      "一个全局错误",
      "没有分段骨架，因为 orders 没有定义",
      "feed 页面本身"
    ],
    "correctIndex": 2,
    "explanation": "加载文件只作用于它们自己的分段子树。",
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
    "question": "一个后备内容渲染了与即将到来的表格尺寸相同的服务器组件骨架。它除了转圈之外的目的在于？",
    "options": [
      "缓存表格数据",
      "启动两次数据获取",
      "禁用数据水合",
      "预留布局空间，减少内容加载时的位移"
    ],
    "correctIndex": 3,
    "explanation": "尺寸匹配的后备内容能在流式内容替换占位符时保持布局稳定。",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "一个边缘处理器导入 node:fs 来读取模板。它在生产环境中失败，因为：",
    "options": [
      "fs 需要 Client Component",
      "处理器永远不能读取文件",
      "导入名漏掉了 .js",
      "Edge Runtime 缺少 Node 文件系统 API"
    ],
    "correctIndex": 3,
    "explanation": "边缘隔离环境暴露的是 Web 标准，而非 Node 的文件系统，因此文件操作应放在 Node 运行时。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "一个带有 runtime \"edge\" 的地理重定向处理器读取转发的地区请求头，并在用户附近返回重定向。为什么 edge 合适？",
    "options": [
      "这项工作很小、对延迟敏感且只使用 Web API",
      "它需要一个数据库套接字",
      "它为每个国家渲染完整页面",
      "它把状态存储在全局变量中"
    ],
    "correctIndex": 0,
    "explanation": "读取请求头并重定向，正是隔离环境所擅长的轻量、对距离敏感的工作。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "一个边缘处理器使用 crypto.subtle.digest 对负载签名。这能正常工作，因为：",
    "options": [
      "Next.js 对 Node crypto 做了 polyfill",
      "Web Crypto 属于 Edge Runtime 的 API 范围",
      "边缘环境禁用了加密算法",
      "处理器运行 ReactDOMServer"
    ],
    "correctIndex": 1,
    "explanation": "在边缘环境中，标准 Web Crypto 取代 Node crypto 来完成摘要和签名任务。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "一个耗时一分钟的报告计算被移到边缘处理器并超时。更合适的去处是？",
    "options": [
      "一个 Client Component",
      "一个静态导出",
      "Node.js 运行时或为长任务设计的后台作业",
      "代理中间件"
    ],
    "correctIndex": 2,
    "explanation": "边缘 CPU 预算适合短任务；持续计算应放在 Node 或队列工作进程上。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "边缘处理器中的模块级可变计数器在不同请求间给出不一致的合计，因为：",
    "options": [
      "计数器被加密了",
      "React 严格模式会重置它们",
      "fetch 会清除模块状态",
      "隔离环境是临时的，因此全局变量不能可靠地持久化"
    ],
    "correctIndex": 3,
    "explanation": "切勿把权威状态存储在边缘全局变量中；应改用外部存储。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "一个处理器在 runtime \"edge\" 下使用基于 TCP 的 Postgres 驱动。部署失败或报错，因为：",
    "options": [
      "Edge Runtime 中不提供原始 TCP 套接字",
      "Postgres 禁止边缘区域",
      "驱动需要 TypeScript",
      "处理器在任何地方都不能查询数据库"
    ],
    "correctIndex": 0,
    "explanation": "基于套接字的驱动需要 Node 的网络能力；边缘数据访问应通过基于 HTTP 的客户端，或留在 Node 上。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "data-fetching"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "从读取本地文件的处理器中移除 runtime = \"edge\" 后，它会在什么上运行？",
    "options": [
      "浏览器",
      "默认的 Node.js 运行时，恢复 Node API",
      "静态主机",
      "Pages Router 的工作进程"
    ],
    "correctIndex": 1,
    "explanation": "Node 是默认运行时，因此去掉该导出会把执行移回完整的 Node API。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "一个边缘 A/B 处理器根据 cookie 请求头对用户分桶，并重写到某个变体。延迟收益来自：",
    "options": [
      "在浏览器中渲染变体",
      "在全局变量中缓存变体",
      "在源站工作开始前于边缘做出决定",
      "禁用 TLS 终止"
    ],
    "correctIndex": 2,
    "explanation": "在用户附近进行请求整形，可以避免为仅涉及请求头大小的决策而往返源站。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "middleware"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "一个边缘路由导入了原生 Node 插件。构建/部署的问题在于：",
    "options": [
      "原生插件需要客户端水合",
      "插件只能在 Pages Router 中工作",
      "插件必须移到 public 中",
      "隔离环境不支持原生模块"
    ],
    "correctIndex": 3,
    "explanation": "隔离环境运行沙箱化的 Web 标准代码，不包括原生 Node 二进制文件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "一个边缘路由根据请求头为附近的 CDN 探测返回 Response.json({ region })。它相较 Node 的优势主要在于？",
    "options": [
      "对于简单的响应，冷启动更低且执行位置更近",
      "更强的一致性保证",
      "自动的数据库访问",
      "JSON 的静态生成"
    ],
    "correctIndex": 0,
    "explanation": "简单且对延迟敏感的响应，正是隔离环境启动优势最关键的场景。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "headers"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "app/api/users/[id]/route.ts 的 GET 处理函数等待 /api/users/8 的 params，并返回 { id }。JSON 响应体是？",
    "options": [
      "{ \"id\": \"8\" }",
      "{ \"id\": 8 }",
      "{}",
      "{ \"id\": \"users\" }"
    ],
    "correctIndex": 0,
    "explanation": "捕获的路由段值是字符串，因此处理函数将 id 原样返回为 \"8\"。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "app/items/route.ts 中只导出了 GET。对 /items 发起 DELETE 请求会收到？",
    "options": [
      "GET 处理函数的响应",
      "405（方法不允许）",
      "页面渲染错误",
      "重定向到 /items"
    ],
    "correctIndex": 1,
    "explanation": "未实现的动词不会继承 GET 导出；框架会明确拒绝它们。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "POST 处理函数通过 request.json() 等待请求体 {\"qty\":2}，并返回 total（即 qty*10）。响应体是？",
    "options": [
      "{ \"qty\": 2 }",
      "原始请求文本",
      "{ \"total\": 20 }",
      "空的 204 响应"
    ],
    "correctIndex": 2,
    "explanation": "处理函数会自行解析传入的请求体并计算输出的 JSON。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "data-fetching"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "GET /api/search?q=shoes 到达一个读取 request.nextUrl.searchParams.get(\"q\") 的处理函数。它返回？",
    "options": [
      "\"search\"",
      "null",
      "完整的 URL 对象",
      "\"shoes\""
    ],
    "correctIndex": 3,
    "explanation": "NextRequest 会解析查询串，因此 q 从请求 URL 中读到 shoes。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "navigating"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "处理函数构建如下内容：\n\n```\n\nNextResponse.json({ ok: true }, { status: 201 })\n\n```\n\n客户端收到什么？",
    "options": [
      "201，并带有 JSON 响应体",
      "200，并带有响应体",
      "204，无响应体",
      "携带该 JSON 的重定向"
    ],
    "correctIndex": 0,
    "explanation": "初始化选项设置状态码，而该辅助函数负责序列化负载。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "处理函数通过 response.cookies.set(\"session\", \"abc\") 设置 cookie。它被发送到哪里？",
    "options": [
      "在 JSON 响应体中",
      "作为响应上的 Set-Cookie 标头",
      "自动写入 localStorage",
      "仅在服务器下一次 GET 时"
    ],
    "correctIndex": 1,
    "explanation": "NextResponse 的 cookie 辅助方法会发出规范的 Set-Cookie 标头，由浏览器存储。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "cookies"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "GET 处理函数返回 Response.json({ version: 2 })，未使用任何标头、cookie 或请求数据。生产环境将它视为？",
    "options": [
      "每次请求都始终动态",
      "客户端渲染",
      "默认可缓存的静态内容",
      "需要 force-static 的错误"
    ],
    "correctIndex": 2,
    "explanation": "不使用动态 API 时，GET 处理函数可以像静态路由一样被预渲染并缓存。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "同一个处理函数读取 (await cookies()).get(\"cart\")。它的缓存状态变为？",
    "options": [
      "仍然完全静态",
      "仅导出",
      "客户端永久缓存",
      "动态，因为 cookie 因请求而异"
    ],
    "correctIndex": 3,
    "explanation": "动态 API 会使该处理函数对该资源退出静态缓存。",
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
    "question": "表单 POST 处理函数等待 request.formData() 并读取文件字段。为什么用 formData 而不是 json()？",
    "options": [
      "多部分表单需要 FormData 解析器才能暴露字段和文件",
      "两者解析结果完全相同",
      "json() 在处理函数中被禁用",
      "FormData 会自动保存上传内容"
    ],
    "correctIndex": 0,
    "explanation": "选择与提交编码相匹配的解析器是处理函数的职责。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "forms"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "重构后，app/api/stock/route.ts 与 app/api/stock/page.tsx 并存。`next build` 会怎样？",
    "options": [
      "对 fetch 返回 JSON，对浏览器返回 HTML",
      "失败，因为 page 和 route 不能共享同一路由段",
      "将它们合并为一个约定",
      "静默选择 page.tsx"
    ],
    "correctIndex": 1,
    "explanation": "一个路由段必须选择页面渲染或端点响应；这种冲突会导致构建错误。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "pages/api/echo.ts 根据 req.method === \"POST\" 分支并返回 req.body。发送 JSON {\"a\":1} 的 POST 请求会收到？",
    "options": [
      "404，因为不同方法需要单独的文件",
      "以 JSON 形式回显的已解析请求体",
      "序列化后的原始流对象",
      "重定向到同一路径"
    ],
    "correctIndex": 1,
    "explanation": "默认解析会在处理函数运行前将 JSON 请求体转换为 req.body 对象。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "处理函数只允许 POST，其他情况调用 res.status(405).end()。GET 请求会收到？",
    "options": [
      "仍然执行 POST 逻辑",
      "200，因为 GET 是默认方法",
      "405，响应体为空",
      "渲染的错误页面"
    ],
    "correctIndex": 2,
    "explanation": "手动方法检查是单函数处理函数约束其支持动词的方式。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "pages/api/docs/[...slug].ts 处理 /api/docs/a/b。req.query.slug 是？",
    "options": [
      "\"a/b\"",
      "\"b\"",
      "undefined",
      "[\"a\", \"b\"]"
    ],
    "correctIndex": 3,
    "explanation": "全捕获 API 文件会把剩余部分收集到以文件夹名为键的查询数组中。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "catch-all-routes"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "创建处理函数执行：\n\n```\n\nres.status(201).json({ id: \"7\" })\n\n```\n\n客户端看到什么？",
    "options": [
      "201（已创建），并带有 JSON 响应体",
      "200，并带有 id 字段",
      "重定向到 /api",
      "空响应"
    ],
    "correctIndex": 0,
    "explanation": "该辅助方法链在一次调用中设置状态码并序列化负载。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "```\nconfig = { api: { bodyParser: false } }\n```\n\n被导出。在处理函数内部，req.body 是？",
    "options": [
      "照常解析的 JSON",
      "undefined；必须手动读取原始流",
      "FormData 对象",
      "查询字符串"
    ],
    "correctIndex": 1,
    "explanation": "禁用解析器适用于原始负载场景，例如验证 webhook 签名。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "configuration"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "处理函数设置 res.setHeader(\"Set-Cookie\", \"theme=dark; Path=/\")。浏览器会存储 theme，因为：",
    "options": [
      "React 水合会读取 res 标头",
      "cookie 是从 JSON 响应体推导出来的",
      "响应携带标准的 Set-Cookie 标头",
      "req.cookies 是可写的服务器状态"
    ],
    "correctIndex": 2,
    "explanation": "基于标头设置 cookie 是 Pages API 实现登录类响应的机制。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "cookies"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "对于 GET /api/items/42?verbose=true，pages/api/items/[id].ts 中的 req.query 包含？",
    "options": [
      "仅 { id: \"42\" }",
      "仅 { verbose: \"true\" }",
      "{}",
      "{ id: \"42\", verbose: \"true\" }"
    ],
    "correctIndex": 3,
    "explanation": "路由段值与真实查询参数会合并到一个 req.query 对象中。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "处理函数用 try/catch 包裹逻辑，失败时调用：\n\n```\n\nres.status(500).json({ error })\n\n```\n\n数据库抛出异常会产生？",
    "options": [
      "受控的 500 JSON 响应",
      "崩溃的服务器进程",
      "最近的 error.tsx 边界",
      "挂起且无响应"
    ],
    "correctIndex": 0,
    "explanation": "API 路由自行管理错误，因为没有 React 边界会渲染它们的输出。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "error-handling"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "res.redirect(307, \"/new-home\") 在 Pages API 处理函数中执行。客户端收到？",
    "options": [
      "在 /new-home 渲染的页面",
      "指向该位置的 307 重定向响应",
      "描述该重定向的 JSON",
      "保留 URL 的重写"
    ],
    "correctIndex": 1,
    "explanation": "与页面内导航调用不同，res 辅助方法会发出真正的重定向响应。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "迁移期间，pages/api/ping.ts (req, res) 变为 app/api/ping/route.ts。它的 GET 导出现在必须？",
    "options": [
      "保留 res.status().json()",
      "将 JSX 渲染到布局中",
      "返回 Response，例如 Response.json({ pong: true })",
      "导出默认组件"
    ],
    "correctIndex": 2,
    "explanation": "路由处理函数通过具名方法导出返回 Web Response，取代了 res 辅助方法风格。",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "每一行渲染：\n\n```\n\n<form action={deletePost.bind(null, post.id)}>\n\n```\n\n在 post 9 上点击删除会以什么参数运行该 action？",
    "options": [
      "没有 id；服务器不知道该行",
      "来自浏览器的整个 post 对象",
      "在提交的表单字段之前绑定的 id 9",
      "查询字符串中的 id"
    ],
    "correctIndex": 2,
    "explanation": "绑定的参数随 action 引用一起传递，在服务器端标识目标行。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "服务器页面中的内联 action 捕获 productId 属性并删除该产品。客户端从不发送 productId，因为：",
    "options": [
      "它是从 cookie 中读取的",
      "表单会自动注入属性",
      "URL 总是包含 id",
      "闭包在定义时于服务器端捕获了它"
    ],
    "correctIndex": 3,
    "explanation": "内联服务器 action 闭包捕获服务器作用域，避免信任客户端提供的标识符。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "useOptimistic 立即显示一个新的待办，随后 action 因重复而拒绝它。UI 最终会？",
    "options": [
      "回退到不含该乐观项的权威列表",
      "卡在显示这个幻影待办",
      "复制该待办",
      "重定向到错误页面"
    ],
    "correctIndex": 0,
    "explanation": "乐观状态是临时的；服务器结果会对齐或回滚它。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "action 校验输入并返回 { error: \"Title required\" }，由 useActionState 消费。表单会显示？",
    "options": [
      "抛出的框架错误页面",
      "输入框旁返回的错误状态",
      "什么都不显示，因为 action 不能返回状态",
      "无声的成功"
    ],
    "correctIndex": 1,
    "explanation": "返回可序列化的校验状态是 action 表单设计的反馈渠道。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "禁用 JavaScript 时，提交 Server Action 表单仍然有效，因为浏览器执行的是？",
    "options": [
      "RPC websocket 调用",
      "在脚本加载前什么也不做",
      "到 action 端点的原生表单 POST",
      "预取的 GET 导航"
    ],
    "correctIndex": 2,
    "explanation": "渐进增强意味着无 JS 路径就是普通的 HTTP 提交。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "保存 action 更新数据库、重新验证列表，然后调用 redirect(\"/posts\")。用户最终到达？",
    "options": [
      "保留原值的表单",
      "因写操作后重定向而报错",
      "重新提交表单的同一 URL",
      "变更后刷新过的帖子列表"
    ],
    "correctIndex": 3,
    "explanation": "提交后重定向是 action 变更的规范完成流程。",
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
    "question": "action 检查 currentUser()，当资源属于他人时抛出异常。精心构造的直接调用会收到？",
    "options": [
      "授权失败，因为检查位于端点中",
      "仍然拿到另一个用户的数据",
      "表单的客户端渲染",
      "自动的所有权转移"
    ],
    "correctIndex": 0,
    "explanation": "端点级授权是直接调用者唯一无法绕过的边界。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "客户端按钮用 startTransition 包裹 action 调用并读取 isPending。在服务器往返期间，按钮会？",
    "options": [
      "冻结整个 UI 线程",
      "显示 pending/disabled 状态，同时保持响应",
      "立即导航离开",
      "反复重试 action"
    ],
    "correctIndex": 1,
    "explanation": "来自 transition 的 pending 状态让缓慢的 action 在不阻塞交互的情况下传达进度。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "标记为 \"use server\" 的 action 模块还导出了 const VERSION = 1。构建结果如何？",
    "options": [
      "VERSION 与客户端共享",
      "VERSION 成为 action 参数",
      "报错：只能导出异步函数",
      "该指令对常量被忽略"
    ],
    "correctIndex": 2,
    "explanation": "模块级 action 文件只暴露函数；常量没有端点表示。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "typescript"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "客户端组件从 \"use server\" 文件导入 saveName，并在点击时调用它。saveName 在哪里执行？",
    "options": [
      "在浏览器打包产物中",
      "在 service worker 中",
      "在静态预渲染期间",
      "在服务器端，通过 action 端点"
    ],
    "correctIndex": 3,
    "explanation": "导入的 action 是远程引用；无论调用者是谁，执行都保持在服务器端。",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "matcher 为 [\"/admin/:path*\"]。哪些请求会运行 proxy？",
    "options": [
      "仅精确匹配 /admin",
      "除 admin 外的每个请求",
      "没有请求；数组会禁用匹配",
      "/admin 及其下的所有内容"
    ],
    "correctIndex": 3,
    "explanation": ":path* 模式覆盖 admin 子树，同时让其他路由不受限制。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Proxy 读取会话 cookie；在 /dashboard 上缺失时，它返回重定向到 /login?next=/dashboard。匿名访问会得到？",
    "options": [
      "在 dashboard 渲染之前发生重定向",
      "带有警告的 dashboard 页面",
      "在 /dashboard 显示登录内容的 rewrite",
      "因缺少 cookie 而返回 404"
    ],
    "correctIndex": 0,
    "explanation": "proxy 处的认证门禁通过重定向响应短路了渲染。",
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
    "question": "Proxy 通过 NextResponse.next 的请求头从 Accept-Language 设置 x-locale。服务端页面用 headers() 读取它，得到？",
    "options": [
      "被随意更改的原始浏览器 Language 头名称",
      "此请求中 proxy 设置的 x-locale 值",
      "总是 undefined，各处 headers 都是只读的",
      "来自 CSS 的 locale"
    ],
    "correctIndex": 1,
    "explanation": "被覆盖的请求头向下游流动，把 locale 上下文交给服务端组件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "matcher 为 \"/((?!api|_next/static|_next/image|favicon.ico).*)\" 时，对 /_next/static/chunk.js 的请求会运行 proxy 吗？",
    "options": [
      "会，所有请求都会运行它",
      "仅在开发环境中",
      "不会，否定前瞻排除了静态 chunk",
      "仅对 POST"
    ],
    "correctIndex": 2,
    "explanation": "排除模式让资源流量完全不经过请求门禁。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Proxy 在内部把 /old-home rewrite 到 /home。加载后访问者的地址栏显示？",
    "options": [
      "/home",
      "空白 URL",
      "proxy 文件路径",
      "渲染 home 内容时仍显示 /old-home"
    ],
    "correctIndex": 3,
    "explanation": "rewrite 在服务端映射目标，而不改变可见 URL。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Proxy 在 NextResponse.next() 之前通过 response.headers.set 添加 X-Frame-Options。每个匹配的页面都会收到？",
    "options": [
      "其响应上的该安全头",
      "仅开发环境中的该头",
      "名为 X-Frame-Options 的 cookie",
      "什么也没有，响应头被忽略"
    ],
    "correctIndex": 0,
    "explanation": "设置响应头是 proxy 集中加固所有匹配响应的方式。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "proxy 根据主题 cookie 把 /page rewrite 到 /page-dark。两个 cookie 不同的访问者会看到？",
    "options": [
      "始终相同的内容",
      "同一可见 URL 下的不同内部变体",
      "重定向循环",
      "他们的 cookie 被删除"
    ],
    "correctIndex": 1,
    "explanation": "由 cookie 驱动的 rewrite 在不可见的情况下个性化路由，而元数据保留在 headers 中。",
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
    "question": "在以静态为主的站点上，proxy 中运行一个没有 matcher 的繁重数据库检查。开销落在？",
    "options": [
      "仅构建时",
      "仅已登录用户的路由",
      "每个匹配的请求，包括资源和根本不需要它的页面",
      "图片优化"
    ],
    "correctIndex": 2,
    "explanation": "没有范围的拦截会成倍增加每个请求的工作量；matcher 的存在就是为了限制这种影响范围。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Proxy 对 /about 原样返回 NextResponse.next()。渲染继续进行，因为：",
    "options": [
      "proxy 自己渲染了页面",
      "内部发出了重定向",
      "matcher 排除了 /about",
      "放行让路由和渲染正常继续"
    ],
    "correctIndex": 3,
    "explanation": "在拦截流程中，next() 是显式的继续信号。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "两个 matcher 模式为 [\"/account/:path*\", \"/checkout/:path*\"]。对 /pricing 的请求会运行 proxy 吗？",
    "options": [
      "不会，它不匹配任何模式",
      "会，数组总是在所有地方运行",
      "仅在 POST 时",
      "仅在登录后"
    ],
    "correctIndex": 0,
    "explanation": "数组 matcher 是其各模式的并集；未匹配的路径会跳过 proxy。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "两个被勾选的复选框共享 name=\"tag\"，值分别为 \"a\" 和 \"b\"。action 通过什么收集它们？",
    "options": [
      "formData.getAll(\"tag\") 返回 [\"a\", \"b\"]",
      "formData.get(\"tag\") 同时返回两者",
      "formData.tags 数组",
      "名为 tag 的 cookie"
    ],
    "correctIndex": 0,
    "explanation": "重复的名称形成一个多值条目，getAll 会将其具体化为数组。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "名为 avatar 的文件输入提交了 photo.png。formData.get(\"avatar\") 产生？",
    "options": [
      "字符串 \"photo.png\"",
      "描述该上传的 File 对象",
      "服务端文件系统路径",
      "在存储之前为 undefined"
    ],
    "correctIndex": 1,
    "explanation": "文件字段以 File 条目的形式到达，携带用于校验的名称、类型和内容。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "被篡改的隐藏输入在提交前把 id 从 5 改为 9。安全的删除 action 会如何响应？",
    "options": [
      "因为表单这么说就删除帖子 9",
      "完全忽略 id",
      "验证当前用户拥有目标，否则拒绝",
      "不检查就重定向"
    ],
    "correctIndex": 2,
    "explanation": "隐藏输入由客户端控制，因此所有权验证是 action 的一部分。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "一个使用 useFormStatus 的 Submit 组件渲染在表单旁边，而不是表单内部。它的 pending 标志读取到？",
    "options": [
      "由于上下文共享，在提交期间为 true",
      "由该 hook 抛出的错误",
      "服务端 action 的返回值",
      "false，因为状态只流向其后代"
    ],
    "correctIndex": 3,
    "explanation": "表单状态的作用域限于后代；表单之上的同级组件看到的是默认的空闲状态。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "注册 action 的签名为 (prevState, formData)，返回 { error }。在一次失败的提交后，useActionState 暴露？",
    "options": [
      "作为当前状态的返回错误对象",
      "仅抛出的错误",
      "之前的表单 DOM",
      "一个新的重定向"
    ],
    "correctIndex": 0,
    "explanation": "状态串联把返回的校验结果转化为可渲染的反馈。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "同一表单中的 Save 和 Delete 按钮都带有 name=\"intent\"。点击 Delete 时提交的 intent 是？",
    "options": [
      "\"save\"，第一个按钮",
      "\"delete\"，被点击的提交按钮的值",
      "两个值",
      "什么都没有，按钮需要 JS"
    ],
    "correctIndex": 1,
    "explanation": "原生提交只包含被激活的提交按钮，从而区分两种意图。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "一个非受控的 title 输入使用 defaultValue=\"Draft\" 且没有 onChange。输入可以正常工作，提交时发送？",
    "options": [
      "在 React 状态同步之前什么也不发送",
      "永远是 defaultValue",
      "作为 FormData 的当前 DOM 值",
      "受控组件警告"
    ],
    "correctIndex": 2,
    "explanation": "非受控输入把值保存在 DOM 中，FormData 在提交时读取它。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "搜索页面使用 <form action=\"/search\">，method 为 get，输入框 name=\"q\"。提交后导航到？",
    "options": [
      "Server Action 端点",
      "同一页面且 URL 不变",
      "POST 请求体页面",
      "作为新 URL 的 /search?q=typed-value"
    ],
    "correctIndex": 3,
    "explanation": "GET 表单把字段编码进查询字符串，生成可分享的结果 URL。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "navigating"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "在提交 name=Ada 和 role=admin 后迭代 formData.entries() 会访问到？",
    "options": [
      "按提交顺序的 name 和 role 两个条目",
      "仅 name 条目",
      "先 headers，再字段",
      "什么都没有，entries 仅限客户端"
    ],
    "correctIndex": 0,
    "explanation": "entries 迭代器暴露每个成功控件的名称/值对。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "表单内的客户端 Submit 子组件在 action 运行期间根据 useFormStatus 的 pending 禁用自身。服务端父组件渲染表单，因为：",
    "options": [
      "pending 需要服务端组件",
      "边界子组件处理交互，而表单结构仍由服务端组合",
      "表单不能包含客户端子组件",
      "useFormStatus 无需嵌套即可工作"
    ],
    "correctIndex": 1,
    "explanation": "把按钮拆分为客户端后代，将服务端表单所有权与实时的 pending UI 配对起来。",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Server Action 运行。\n\n```\n\n(await cookies()).set(\"session\", \"tok\", { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" })\n\n```\n\n浏览器响应会携带？",
    "options": [
      "一个 localStorage 条目",
      "带有这些标志、保护会话的 Set-Cookie",
      "一个查询参数",
      "什么都没有，action 不能设置 cookie"
    ],
    "correctIndex": 1,
    "explanation": "action 会产生响应，因此加固后的 cookie 标志以 Set-Cookie 指令返回。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "页面读取 (await cookies()).get(\"theme\")?.value，但没有发送 theme cookie。它渲染？",
    "options": [
      "字符串 \"theme\"",
      "构建错误",
      "通过可选链得到 undefined，由 UI 处理",
      "来自 public 的默认 cookie"
    ],
    "correctIndex": 2,
    "explanation": "缺失的 cookie 读取为 undefined，因此可选链产生一个安全的空分支。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "登出处理程序调用 (await cookies()).delete(\"session\")。浏览器在 path 和 domain 满足什么条件时移除它？",
    "options": [
      "被完全忽略",
      "被替换为 /logout",
      "无法得知，因此删除失败",
      "与设置它时使用的值匹配"
    ],
    "correctIndex": 3,
    "explanation": "cookie 的身份包括 path 和 domain，因此删除必须针对同一身份。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "服务端组件在渲染期间尝试 (await cookies()).set(\"x\", \"1\")。框架会？",
    "options": [
      "报错，因为服务端组件不能在渲染时设置 cookie",
      "随流式 HTML 发送该 cookie",
      "把它推迟到客户端",
      "把它存入 Router Cache"
    ],
    "correctIndex": 0,
    "explanation": "会改变响应的 cookie 写入属于处理程序或 action，而不是渲染函数。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Proxy 读取 request.cookies.get(\"locale\")?.value 来选择 rewrite。该值来自？",
    "options": [
      "由 React 同步的 localStorage",
      "被包装的请求所解析的 Cookie 头",
      "构建时常量",
      "正在构造的响应"
    ],
    "correctIndex": 1,
    "explanation": "Proxy 在路由之前检查传入的 cookie，以决定请求的路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "middleware"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "对带有 theme 和 cart 的请求，在 cookie 存储上调用 getAll() 返回？",
    "options": [
      "仅第一个 cookie",
      "原始头字符串组成的数组",
      "按名称返回两个 cookie 条目",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "该存储枚举每一个解析后的 cookie，而不只是单次查找。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "一个 cookie 以 path \"/shop\" 设置。对 /admin 的请求会携带该 cookie 吗？",
    "options": [
      "会，path 只是装饰性的",
      "仅对 POST",
      "仅在移除 secure: true 后",
      "不会，浏览器按 cookie 的 path 限定发送范围"
    ],
    "correctIndex": 3,
    "explanation": "浏览器在决定哪些 URL 收到 cookie 时会强制实施 path 作用域。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "路由处理程序通过 (await cookies()).get(\"theme\") 读取 theme 以个性化 JSON。该读取使处理程序进入？",
    "options": [
      "按请求的动态处理",
      "静态缓存",
      "输出导出",
      "客户端渲染"
    ],
    "correctIndex": 0,
    "explanation": "依赖 cookie 的响应因访问者而异，不能是单一的缓存负载。",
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
    "question": "在\n\n```\ncookies().set(\"promo\", \"\", { maxAge: 0, path: \"/\" })\n```\n\n中设置 maxAge: 0，实际效果是？",
    "options": [
      "使该 cookie 永久有效",
      "立即使 promo cookie 过期",
      "使其生命周期翻倍",
      "将其标记为 httpOnly"
    ],
    "correctIndex": 1,
    "explanation": "零 max-age 是向浏览器发出的标准立即过期指令。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "客户端代码尝试用 document.cookie 读取以 httpOnly: true 设置的会话 cookie。它会找到？",
    "options": [
      "会话值",
      "加密令牌",
      "document.cookie 中没有该 cookie 的可读条目",
      "服务端日志"
    ],
    "correctIndex": 2,
    "explanation": "HttpOnly 故意对 JavaScript 隐藏 cookie，而浏览器仍会将它们发送给服务器。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "client-components"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Config headers() 为来源 \"/:path*\" 设置了 X-Content-Type-Options: nosniff。页面响应会带上它，因为：",
    "options": [
      "页面必须在每个组件中单独启用",
      "浏览器默认会添加它",
      "Config headers 会集中应用到匹配的响应上",
      "该响应头只在开发环境中生效"
    ],
    "correctIndex": 2,
    "explanation": "声明式配置会把该响应头附加到每个匹配的响应上，无需页面代码。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "某个服务端组件调用 (await headers()).set(\"x-frame-options\", \"DENY\") 来加固输出。会发生什么？",
    "options": [
      "响应会获得该响应头",
      "该响应头会被排入下一次渲染",
      "它会变成一个 cookie",
      "它会失败：返回的 headers 对传入请求是只读的"
    ],
    "correctIndex": 3,
    "explanation": "响应加固应放在 config、proxy 或处理程序返回的响应中，而不是在渲染时修改。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "在受信任的代理之后，处理程序读到 x-forwarded-for 为 \"203.0.113.7, 10.0.0.2\"。原始客户端最好被识别为？",
    "options": [
      "203.0.113.7，受信任链追加的第一项",
      "10.0.0.2，最后一跳",
      "Host 请求头",
      "在代理之后是 undefined"
    ],
    "correctIndex": 0,
    "explanation": "受信任的代理会追加跳数，因此第一个地址代表原始客户端。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "客户端发送 User-Agent: Bot/1 时，处理程序记录 (await headers()).get(\"USER-AGENT\")。请求头名称的大小写？",
    "options": [
      "必须完全匹配，否则返回 null",
      "按照 Headers 的语义不区分大小写",
      "遇到大写名称会抛出异常",
      "只存在小写名称"
    ],
    "correctIndex": 1,
    "explanation": "请求头查找会规范化大小写，因此惯用的大写常量是安全的。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "h.get(\"x-missing\") 在没有该请求头时返回，再执行 `?? \"anon\"` 会得到什么？",
    "options": [
      "\"\" 然后是 \"\"",
      "尽管有类型定义，仍是 undefined 然后是 \"anon\"",
      "null 然后是 \"anon\"",
      "抛出异常"
    ],
    "correctIndex": 2,
    "explanation": "空值回退处理了文档所述的缺失请求头返回 null 的情况。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "路由处理程序在 response.headers.set(\"Cache-Control\", \"public, max-age=60\") 之后返回 NextResponse.json(body)。客户端会收到？",
    "options": [
      "不带缓存提示的 JSON",
      "重定向而不是 JSON",
      "仅在 POST 时带该响应头",
      "带有显式 Cache-Control 响应头的 JSON"
    ],
    "correctIndex": 3,
    "explanation": "处理程序构造的响应正是按端点设置缓存响应头的合适位置。",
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
    "question": "某个页面根据 headers() 中的 Accept-Language 分支，但同一 URL 之前是静态的。现在生产环境会如何渲染它？",
    "options": [
      "每次请求动态渲染",
      "静态渲染，使用第一位访客的语言",
      "始终仅在客户端渲染",
      "作为导出的文件"
    ],
    "correctIndex": 0,
    "explanation": "依赖语言的输出会随请求变化，使单一共享的预渲染不再可行。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Proxy 为受信任的会话设置请求头 x-user-role=admin。页面读取 headers().get(\"x-user-role\") 时会看到？",
    "options": [
      "浏览器原本的角色请求头",
      "admin，被 proxy 覆盖后提供给下游代码",
      "null，因为代理无法设置请求头",
      "只有 cookie 的值"
    ],
    "correctIndex": 1,
    "explanation": "覆盖请求头是 proxy 向渲染传递信息的受认可渠道。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "middleware"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Config headers 只对来源 \"/api/:path*\" 应用 Cache-Control。位于 /about 的页面会收到该响应头吗？",
    "options": [
      "会，Config headers 是全局的",
      "只在开发环境中",
      "不会，该模式把它限定在 API 响应上",
      "只在重定向之后"
    ],
    "correctIndex": 2,
    "explanation": "路径模式把该策略限定在预期的响应类别上。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "路由处理程序在解析之前读取 request.headers.get(\"content-type\")，得到 \"application/json\"。它来自哪里？",
    "options": [
      "next/headers() 存储",
      "某个 cookie",
      "它将构造的响应",
      "传递给处理程序的传入 Web Request"
    ],
    "correctIndex": 3,
    "explanation": "处理程序直接检查原始请求，包括它的内容类型。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "布局的 metadata title 为\n\n```\n{ default: \"Trail Shop\", template: \"%s · Trail Shop\" }\n```\n\n而某个页面把 title 设为 \"Boots\"。渲染出的 <title> 是？",
    "options": [
      "\"Trail Shop\"",
      "\"%s · Trail Shop\"",
      "\"Boots\"",
      "\"Boots · Trail Shop\""
    ],
    "correctIndex": 3,
    "explanation": "子级的字符串标题会套用祖先的模板，而默认值用于没有标题的页面。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "某个页面在同一模板布局下设置 title: { absolute: \"Checkout\" }。标题变成？",
    "options": [
      "\"Checkout\"",
      "\"Checkout · Trail Shop\"",
      "\"Trail Shop\"",
      "\"%s Checkout\""
    ],
    "correctIndex": 0,
    "explanation": "绝对标题有意绕过祖先模板，以便精确控制。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "metadataBase 为 https://shop.example.com，openGraph.images 为 \"/og/boots.png\"。爬虫会收到？",
    "options": [
      "\"/og/boots.png\"",
      "https://shop.example.com/og/boots.png",
      "相对于当前页面路径",
      "什么都没有，图片需要绝对字面量"
    ],
    "correctIndex": 1,
    "explanation": "metadataBase 会以站点源为基准解析相对资源路径。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "generateMetadata 使用 parent 读取布局标题并追加 slug。为什么要传入 parent？",
    "options": [
      "为了修改布局组件",
      "为了获取 cookie",
      "为了根据已解析的祖先元数据构造子级标题",
      "为了跳过 params"
    ],
    "correctIndex": 2,
    "explanation": "parent 参数提供已解析好的祖先元数据，便于组合。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "某个页面导出了如下内容。\n\n```\n\nmetadata = { robots: { index: false, follow: false } }\n\n```\n\n这告诉搜索引擎要？",
    "options": [
      "收录它，但链接使用 nofollow",
      "永久缓存它",
      "静态渲染它",
      "不收录该页面，也不跟踪它的链接"
    ],
    "correctIndex": 3,
    "explanation": "Robots 字段会成为专门针对该路由段的爬虫指令。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "布局设置了 description \"All gear\"，某个页面只设置了 title \"Tents\"。输出的 description 是？",
    "options": [
      "\"All gear\"，继承自布局",
      "空",
      "\"Tents\"",
      "该 slug"
    ],
    "correctIndex": 0,
    "explanation": "字段级合并会保留页面未覆盖的祖先默认值。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "alternates.canonical 为 \"/gear\"，且已设置 metadataBase。canonical 链接解析为？",
    "options": [
      "不带主机的相对 href",
      "位于 metadataBase 源上的绝对 canonical URL",
      "页面标题",
      "最近的父级 URL"
    ],
    "correctIndex": 1,
    "explanation": "与其他相对元数据 URL 一样，canonical alternates 会以 metadataBase 为基准解析。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "又添加了单独的\n\n```\nexport const viewport = { themeColor: \"#111827\", width: \"device-width\" }\n```\n\n它的 theme-color 应该放在哪里？",
    "options": [
      "放在 metadata.title 里",
      "只放在 CSS 变量里",
      "放在由 viewport 导出生成的 viewport meta 中",
      "放在 robots 元数据中"
    ],
    "correctIndex": 2,
    "explanation": "在当前的 App Router 约定中，viewport 设置放在它们自己的导出里。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "generateImageMetadata 为某个 opengraph-image 路由段返回三个 id。社交元数据会包含？",
    "options": [
      "只有第一张图片",
      "没有图片，因为生成仅限静态",
      "改为来自 public 文件夹的图片",
      "该路由段的三张生成图片变体"
    ],
    "correctIndex": 3,
    "explanation": "多个描述符会把该约定扩展为多个社交图片资源。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "某个页面和它的 generateMetadata 都调用被 React-cache() 包装的 getPost(slug)。数据库查询会执行？",
    "options": [
      "每次渲染一次，两者共享",
      "两次，每个调用方一次",
      "零次，元数据只在构建时运行",
      "每位访客永久一次"
    ],
    "correctIndex": 0,
    "explanation": "记忆化的辅助函数让元数据和正文共用同一次底层获取。",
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
    "question": "一张 1200x800 的主视觉 Image 声明了 width={1200} height={800}。在文件到达之前，预留的空间与什么一致？",
    "options": [
      "3:2 的宽高比，从而避免布局偏移",
      "正方形占位符",
      "整个视口",
      "在 JS 测量尺寸之前不预留任何空间"
    ],
    "correctIndex": 0,
    "explanation": "已知尺寸会预留真实的宽高比空间，因此稍后到达的像素不会推挤周围内容。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "使用 fill 时，父元素为 position:relative、width 100%、aspect-ratio 16/9。图片表现为？",
    "options": [
      "按其自然像素尺寸，溢出容器",
      "覆盖父元素容器，由 object-fit 控制裁剪",
      "浮动缩略图",
      "悬停前隐藏"
    ],
    "correctIndex": 1,
    "explanation": "fill 把图片固定到已定位的父元素上，其宽高比容器此时决定布局。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "remotePatterns 允许 https 的 cdn.example.com 以及路径名 \"/media/**\"。哪个 src 被允许？",
    "options": [
      "http://cdn.example.com/media/a.png",
      "https://cdn.example.com/private/a.png",
      "https://cdn.example.com/media/a.png",
      "https://other.example.com/media/a.png"
    ],
    "correctIndex": 2,
    "explanation": "模式的每个字段都必须匹配，因此只有该主机上 https 的 media 路径符合条件。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "某个远程主视觉图使用了 placeholder=\"blur\" 却没有提供 blurDataURL。生产环境会报告？",
    "options": [
      "自动生成模糊占位",
      "该属性被静默移除",
      "改为客户端渲染的骨架屏",
      "报错：远程模糊占位符需要提供 blurDataURL"
    ],
    "correctIndex": 3,
    "explanation": "优化器无法为任意远程文件凭空生成模糊样本，因此该属性需要提供数据。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "静态导入的 PNG 在渲染时没有提供 width 或 height 属性。这是允许的，因为：",
    "options": [
      "导入对象带有构建时已知的固有尺寸",
      "尺寸在所有地方都是可选的",
      "隐含了 fill 模式",
      "浏览器在加载后测量"
    ],
    "correctIndex": 0,
    "explanation": "静态导入会从资源本身暴露 width 和 height，无需属性即可满足布局预留。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "位于首屏下方的缩略图网格使用默认加载方式。在初始加载时，浏览器倾向于？",
    "options": [
      "立即下载每个缩略图",
      "将屏幕外的缩略图推迟到接近视口时再加载",
      "让首次绘制等待全部缩略图",
      "为每个缩略图使用 priority"
    ],
    "correctIndex": 1,
    "explanation": "默认懒加载会把带宽优先用于可见内容。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "一张 LCP 主视觉图设置了 quality={50} 而不是默认值。与默认质量相比，预期效果是？",
    "options": [
      "文件更大，边缘更锐利",
      "字节数没有变化",
      "负载更小，但可能出现压缩伪影",
      "转换为 SVG"
    ],
    "correctIndex": 2,
    "explanation": "在优化后的变体中，质量直接以保真度换取传输字节数。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "用户上传的 SVG 被传给 next/image 的远程 src，但没有启用 SVG 支持。优化器会？",
    "options": [
      "自动净化后提供它",
      "把它转换为 PNG",
      "把它作为客户端组件渲染",
      "拒绝它，因为出于安全考虑，提供 SVG 需要显式启用"
    ],
    "correctIndex": 3,
    "explanation": "SVG 中可能包含脚本内容，因此框架提供 SVG 服务需要显式、谨慎地启用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "一张装饰性分隔图使用 alt=\"\"。屏幕阅读器会把它视为？",
    "options": [
      "装饰性的，会被跳过",
      "名为 empty 的图片",
      "损坏图片的错误",
      "标题"
    ],
    "correctIndex": 0,
    "explanation": "空 alt 是纯装饰性图片的语义信号。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "在一张桌面双栏卡片图片上设置了 sizes=\"(max-width: 768px) 100vw, 50vw\"。手机会优先选择接近？",
    "options": [
      "手机宽度的 50vw",
      "100vw，即移动端的全宽槽位",
      "始终最大的候选",
      "仅为模糊占位符"
    ],
    "correctIndex": 1,
    "explanation": "该媒体条件匹配手机布局，告诉浏览器图片以全宽渲染。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "尽管已加载了拉丁字体，希腊文文本仍使用系统回退字体渲染。加载器只声明了 subsets: [\"latin\"]。修复方法是？",
    "options": [
      "禁用调整",
      "为这些字形添加 \"greek\" 子集",
      "增加 display block 时间",
      "将字体移到 public"
    ],
    "correctIndex": 1,
    "explanation": "子集决定了生成哪些字形范围；缺少的范围必然回退。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "加载器只请求了 weight \"400\"，但标题使用了 font-weight 700。标题会以什么方式渲染？",
    "options": [
      "来自同一文件的真实 700 字形",
      "构建时报错",
      "合成或回退的粗体，因为没有生成 700 字重",
      "自动的可变字体扩展"
    ],
    "correctIndex": 2,
    "explanation": "字重只按声明生成，因此未声明的字重不会凭空出现。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "localFont 获得了 src 条目：Regular.woff2 对应 weight 400，Bold.woff2 对应 weight 700。CSS 的 font-weight 700 会解析为？",
    "options": [
      "仅被人为拉伸的 Regular",
      "一次 Google Fonts 下载",
      "始终是系统粗体",
      "声明的本地 Bold 文件"
    ],
    "correctIndex": 3,
    "explanation": "多 src 描述符在同一字体族内将每个字重映射到其文件。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "className={inter.className} 被应用到了 <body>。子元素中的文本会变成？",
    "options": [
      "通过继承的 font-family，整个子树都使用 Inter",
      "仅 body 元素本身使用 Inter",
      "加载器默认的等宽字体",
      "在水合之前没有样式"
    ],
    "correctIndex": 0,
    "explanation": "font-family 会被继承，因此 body 级别的类会为整个渲染树设置样式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "配置了 variable: \"--font-display\"，但没有任何 CSS 使用 var(--font-display)。可见的效果是？",
    "options": [
      "字体会自动应用到所有地方",
      "只定义了自定义属性；在 CSS 使用它之前，没有任何元素会改变字体族",
      "构建错误",
      "Tailwind 无需配置即可检测到它"
    ],
    "correctIndex": 1,
    "explanation": "变量是等待 CSS 在选定元素上引用它们的令牌。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "在慢速网络下的首屏主字体上使用了 display: \"optional\"。首次绘制很可能显示？",
    "options": [
      "在字体加载前显示空白文本",
      "立即显示来自 CDN 的字体",
      "回退文本，在该视图中可能永远不会替换",
      "布局错误"
    ],
    "correctIndex": 2,
    "explanation": "optional 接受回退渲染，而不是在网络不佳时冒着 FOUT 延迟的风险。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "在可交换字体上设置了 adjustFontFallback: false。与默认情况相比，文本交换时的位移会？",
    "options": [
      "完全消除",
      "不受影响，因为字体度量从来都不重要",
      "转换为 FOIT",
      "可能更大，因为不再匹配回退字体的度量"
    ],
    "correctIndex": 3,
    "explanation": "度量调整正是为了抑制这种位移，因此禁用它就会回到普通的回退尺寸。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "字体加载器在每次渲染时都在组件函数体内实例化，而不是在模块作用域中。代价是？",
    "options": [
      "加载器标识不稳定，且无法在多次渲染之间共享",
      "每次渲染都会下载字体",
      "每次都是不同的字体族名称",
      "服务端组件变成客户端组件"
    ],
    "correctIndex": 0,
    "explanation": "在顶层创建加载器是共享字体对象的文档化稳定模式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "在一个很少使用的展示字体上设置了 preload: false。主要文本字体不受影响，因为：",
    "options": [
      "预加载是全局的",
      "预加载按加载器生效，因此只有这个字体会延迟",
      "所有字体共享一个预加载队列",
      "展示字体无法预加载"
    ],
    "correctIndex": 1,
    "explanation": "按字体控制预加载，可以让关键文本保持提前加载，而装饰性字体则等待。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "加载了一个可变字体，axes 为 { wght: [\"100..900\"] }。CSS 中的 font-weight 650 会渲染为？",
    "options": [
      "仅最接近的静态文件",
      "因小数字重而构建报错",
      "从可变轴插值得到的字重",
      "系统粗体"
    ],
    "correctIndex": 2,
    "explanation": "可变轴会在单个文件中沿声明的范围平滑插值。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "主题脚本必须在首次绘制前设置一个类。它被作为内联的 beforeInteractive Script 放在根布局中。为什么放在那里？",
    "options": [
      "放在任何页面都一样可行",
      "页面中的脚本在构建时运行",
      "只有根布局的 beforeInteractive 注入才能足够早地进入初始 HTML",
      "内联脚本禁止使用 id"
    ],
    "correctIndex": 2,
    "explanation": "绘制前执行需要文档级的位置，而页面级脚本无法提供这样的位置。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "一个分析用的 Script 使用了 strategy=\"lazyOnload\"。访问者能在它加载前就交互，因为：",
    "options": [
      "该脚本已损坏",
      "分析只在服务器上运行",
      "lazyOnload 会阻塞水合",
      "它有意在关键工作完成后等待浏览器空闲"
    ],
    "correctIndex": 3,
    "explanation": "空闲延迟正是该策略针对非关键第三方脚本的目的。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "一个服务端组件将 onLoad 传给 Script，构建失败。修复方法是将该 Script 渲染在什么之内？",
    "options": [
      "一个客户端组件包装器",
      "一个路由处理程序",
      "public 文件夹",
      "一个 metadata 导出"
    ],
    "correctIndex": 0,
    "explanation": "加载回调是客户端事件处理程序，因此承载它的组件需要客户端边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "一个内联 Script 设置了 window.__analytics = true，但省略了 id。Next.js 会报告？",
    "options": [
      "使用生成的名称静默成功",
      "一个错误，说明内联脚本需要 id 以便识别",
      "自动转换为 JSON-LD",
      "一个 CSS 警告"
    ],
    "correctIndex": 1,
    "explanation": "内联内容以 id 作为键，框架会强制要求这一标识。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "同一个分析 Script id=\"analytics\" 由同时显示的两个布局分支渲染。执行次数是？",
    "options": [
      "两次，每个分支一次",
      "在软导航时为零",
      "一次，按 id 去重",
      "每个浏览器标签页永远一次"
    ],
    "correctIndex": 2,
    "explanation": "稳定的 id 让组件把重复项合并为一次受管理的加载。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "一个必须在水合后就绪的聊天小部件使用了默认策略。它何时加载？",
    "options": [
      "在 HTML 之前",
      "很久之后在浏览器空闲时",
      "仅在点击时",
      "在页面变为可交互之后"
    ],
    "correctIndex": 3,
    "explanation": "afterInteractive 是加载后很快需要的小部件的默认平衡策略。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "在服务端页面的 JSX 中直接放入了普通的 <script src> 标签，而不是 next/script。失去的受管理优势是？",
    "options": [
      "策略调度、去重和加载回调",
      "脚本完全停止工作",
      "React 渲染",
      "HTTPS 传输"
    ],
    "correctIndex": 0,
    "explanation": "原始标签以不受管理的方式执行，失去了该组件存在的调度保证。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "onReady 在首次加载时和客户端导航返回该页面后都会记录 \"ready\"。这符合 onReady 的目的，因为：",
    "options": [
      "它在构建时也会触发",
      "它在跨导航的挂载时发出就绪信号",
      "它取代了策略配置",
      "它在服务器上运行"
    ],
    "correctIndex": 1,
    "explanation": "就绪回调覆盖了重复挂载的生命周期，而一次性的加载钩子会错过这些。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "一个 beforeInteractive Script 被错误地放在了叶子页面中。框架的结果是？",
    "options": [
      "它的行为类似 afterInteractive",
      "它会从任何组件自动移到 head",
      "报错，因为预交互注入仅限根布局",
      "它被转换为 lazyOnload"
    ],
    "correctIndex": 2,
    "explanation": "位置限制保护了早期注入的约定，避免在树的深处被误用。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "一个带 strategy=\"afterInteractive\" 的营销标签在慢速手机上与水合竞争。切换到 lazyOnload 主要改善的是？",
    "options": [
      "分析精确到毫秒的准确性",
      "脚本执行顺序保证",
      "服务端渲染速度",
      "通过将非关键工作推迟到空闲时间来改善初始可交互性"
    ],
    "correctIndex": 3,
    "explanation": "推迟可推迟的第三方脚本，是对 INP 和 LCP 预算的直接权衡。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "一个组件使用了来自 card.module.css 的 styles.card。渲染出的 class 属性包含？",
    "options": [
      "全局的字面字符串 \"card\"",
      "什么都没有，模块渲染的是样式对象",
      "文件名 card.module.css",
      "一个该模块独有的、生成的局部作用域类名"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules 会对局部名称做哈希，因此 styles.card 解析为生成的局部作用域选择器。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "重构之后，根布局不再导入 globals.css。现有页面会失去？",
    "options": [
      "各处的全局重置和基础样式",
      "仅服务端渲染",
      "客户端水合",
      "字体加载"
    ],
    "correctIndex": 0,
    "explanation": "移除唯一的全局入口点，会剥夺所有路由的共享基线。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "一个营销组布局导入了带有 section 重置的 marketing.css，而应用组没有。该重置应用于？",
    "options": [
      "站点中的每个路由",
      "仅携带该布局的营销组路由",
      "仅服务端组件",
      "没有路由；组 CSS 会被忽略"
    ],
    "correctIndex": 1,
    "explanation": "位置把全局载荷限定在由其布局导入它们的子树内。",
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
    "question": "一个 .scss 文件使用了在其顶部导入的 variables.scss 中定义的 $brand-color。安装 sass 之后，编译出的 CSS 使用？",
    "options": [
      "字面文本 \"$brand-color\"",
      "自动生成的运行时 CSS 变量",
      "声明中解析后的变量值",
      "什么都没有，SCSS 导入会被忽略"
    ],
    "correctIndex": 2,
    "explanation": "Sass 编译会在浏览器看到样式表之前替换变量。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": ":root 定义了 --surface: white，一个深色媒体查询将其覆盖为 #111。在深色模式下，使用 var(--surface) 的组件得到？",
    "options": [
      "始终是 white",
      "空值，因为变量需要模块",
      "重新加载前是浅色值",
      "来自匹配的媒体覆盖的 #111"
    ],
    "correctIndex": 3,
    "explanation": "自定义属性像普通声明一样，按媒体条件层叠。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "一个轮播包的 CSS 在根布局中只导入了一次。使用该轮播的页面得到？",
    "options": [
      "随全局导入一起打包的供应商样式",
      "在添加 link 标签之前没有样式",
      "每张幻灯片生成的内联样式",
      "因供应商 CSS 而构建报错"
    ],
    "correctIndex": 0,
    "explanation": "导入包 CSS 是引入第三方组件样式的标准方式。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "两个全局文件都设置了 body margin；在根布局中 reset.css 先于 theme.css 导入。在特异性相同时，胜出的是？",
    "options": [
      "始终是 reset.css",
      "theme.css，它在源码顺序中更靠后",
      "字母顺序",
      "浏览器最先获取的那个"
    ],
    "correctIndex": 1,
    "explanation": "特异性相同时取决于层叠顺序，因此导入顺序就是覆盖机制。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "在配置了 class 策略的情况下使用了 Tailwind 类 dark:bg-black。它何时生效？",
    "options": [
      "操作系统偏好深色时自动生效",
      "JavaScript 切换 cookie 时",
      "按所配置的策略，祖先元素上存在 dark 类时",
      "页面被静态生成时"
    ],
    "correctIndex": 2,
    "explanation": "变体策略决定触发条件；class 策略依据祖先类。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "在一个 CSS 模块内部，\n\n```\n:global(.no-scroll) { overflow: hidden; }\n```\n\n作用于？",
    "options": [
      "一个局部作用域生成的类",
      "仅带有 data 属性的元素",
      "什么都没有；:global 无效",
      "任何位置的全局 .no-scroll 类"
    ],
    "correctIndex": 3,
    "explanation": ":global 是为共享钩子脱离模块作用域的显式出口。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "Autoprefixer 在流水线中处理 user-select: none。较旧的 WebKit 浏览器会收到？",
    "options": [
      "诸如 -webkit-user-select 的前缀变体，与标准属性并存",
      "完全没有声明",
      "改为一个 JavaScript 垫片",
      "一个要求手动添加前缀的错误"
    ],
    "correctIndex": 0,
    "explanation": "前缀自动化让编写的现代 CSS 在受支持的浏览器矩阵中持续可用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "configuration"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "app/settings/page.tsx 抛出异常，而 app/settings/error.tsx 存在。访问 /settings 会显示什么？",
    "options": [
      "设置段的错误界面，同时根布局保持不变",
      "一个空白文档",
      "全局的 not-found 页面",
      "/about 页面的内容"
    ],
    "correctIndex": 0,
    "explanation": "段级边界只替换其页面子树，因此周围的界面框架仍然可用。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "app/billing/layout.tsx 自身抛出异常，而 app/billing/error.tsx 就在它旁边。哪个边界能捕获这个异常？",
    "options": [
      "同一段中的 billing/error.tsx",
      "更上层的边界，例如根段的错误处理",
      "任何边界都无法捕获布局抛出的异常",
      "billing 的 loading 文件"
    ],
    "correctIndex": 1,
    "explanation": "段级边界位于其布局内部，因此布局出错时需要祖先层级的边界来捕获。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "根布局在渲染期间抛出异常，且 app/global-error.tsx 存在。此时仍会渲染什么？",
    "options": [
      "什么都不渲染",
      "设置段的错误回退界面",
      "带有自身 html 和 body 的全局错误界面",
      "样式不完整的根布局"
    ],
    "correctIndex": 2,
    "explanation": "全局错误会替换失败的根文档，这就是该文件需要提供文档骨架的原因。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "一次短暂的数据库故障导致页面失败；恢复后用户点击边界的重试按钮。该段会怎样？",
    "options": [
      "必然重新加载整个文档",
      "重定向到登录页",
      "保持损坏状态直到重新部署",
      "尝试重新渲染，现在可能成功"
    ],
    "correctIndex": 3,
    "explanation": "重试会重新执行失败的段，而不是强制走完整个文档生命周期。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "页面在由 Suspense 流式传输的子组件中抛出异常。访问者会得到什么？",
    "options": [
      "已经发送的外壳，加上该区域被段错误界面替换的内容",
      "一个无法恢复的被截断页面",
      "路由处理程序返回的 JSON 错误",
      "只有浏览器错误控制台中的信息"
    ],
    "correctIndex": 0,
    "explanation": "流式边界会在外壳已经绘制之后就地替换失败的区块。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "streaming"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "路由处理程序在获取数据时抛出异常，且没有 catch 返回。API 调用方会收到什么？",
    "options": [
      "error.tsx 生成的 HTML",
      "在 HTTP 层面处理的 500 响应，而不是由页面边界处理",
      "最近的布局",
      "一个流式回退内容"
    ],
    "correctIndex": 1,
    "explanation": "端点自行负责其错误响应，因为没有 UI 树会渲染它们的输出。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "route-handlers"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "生产环境的错误界面会显示错误对象中的 digest 代码。详细的堆栈信息在哪里？",
    "options": [
      "在供调试使用的 HTML 源码中",
      "在 cookie 中",
      "在通过该 digest 关联的服务器日志中",
      "发送给下一位访问者"
    ],
    "correctIndex": 2,
    "explanation": "digest 支持日志关联，同时不会在浏览器中暴露敏感的内部信息。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "页面在 try 块中调用 redirect(\"/login\")，而该块的 catch 会渲染错误横幅。正确的模式要求 catch 怎么做？",
    "options": [
      "把重定向转换成横幅",
      "在那里返回登录页的 JSX",
      "吞掉所有抛出的异常",
      "重新抛出导航信号，让重定向仍然生效"
    ],
    "correctIndex": 3,
    "explanation": "导航信号属于控制流，用通用的方式捕获它们会破坏重定向。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "app/shop 下的子页面抛出异常，而 shop 布局的页头正常。存在 shop/error.tsx 时，访问者会看到什么？",
    "options": [
      "shop 页头保持完整，错误界面显示在内容区域",
      "页头消失并出现全局崩溃",
      "只有页脚",
      "重定向到 /shop"
    ],
    "correctIndex": 0,
    "explanation": "边界嵌套在布局内部，从而在失败处周围保留正常的祖先界面框架。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "instrumentation 注册了 onRequestError，用于结合请求上下文记录 digest。它相对 error.tsx 的作用是什么？",
    "options": [
      "它负责渲染回退界面",
      "它集中上报错误，而边界负责 UI 的恢复",
      "它取代服务器日志",
      "它在浏览器中运行"
    ],
    "correctIndex": 1,
    "explanation": "可观测性与面向用户的恢复是错误处理中互补的两个层面。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "project-structure"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "app/invoices/loading.tsx 渲染表格骨架屏，而发票页面正在等待数据。点击它的导航链接进行软导航后会到达什么？",
    "options": [
      "一个冻结的、没有任何发票内容的界面",
      "发票 URL，骨架屏显示在 app 布局内部",
      "浏览器触发的整页重载加载动画",
      "在数据就绪前停留在上一页"
    ],
    "correctIndex": 1,
    "explanation": "即时加载状态会更新 URL，并在数据流式传输期间显示该段的骨架屏。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "app/docs/loading.tsx 和 app/docs/guides/loading.tsx 同时存在。导航到 /docs/guides/install 时会回退到哪个？",
    "options": [
      "始终是 docs 的骨架屏",
      "两个骨架屏叠加显示",
      "guides 的骨架屏，因为它离目标段最近",
      "没有骨架屏，因为嵌套冲突"
    ],
    "correctIndex": 2,
    "explanation": "对于其子树而言，最近的 loading 边界优先生效。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "routing"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "当 /orders 在骨架屏后方加载时，来自 orders 布局的侧边栏导航仍然可以点击，原因是：",
    "options": [
      "骨架屏本身就是可交互的页面",
      "浏览器缓存了侧边栏",
      "加载只延迟图片",
      "布局位于 loading 边界之外，保持已挂载状态"
    ],
    "correctIndex": 3,
    "explanation": "边界放在布局内部，可以在等待状态期间保留共享的界面框架。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "在根目录存在 app/loading.tsx 的情况下访问一个完全静态的 /about 页面。骨架屏通常会怎样？",
    "options": [
      "不会明显出现，因为内容立即可用",
      "让静态页面阻塞数秒",
      "永久替换 about 页面",
      "只在出错时显示"
    ],
    "correctIndex": 0,
    "explanation": "只有当存在需要过渡的待处理工作时，等待界面才会出现。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "static-generation"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "在带有 @panel loading.tsx 的仪表盘中，导航只改变面板数据。主页面会显示什么？",
    "options": [
      "替换一切的全局骨架屏",
      "面板区域显示骨架屏，而主内容保持不变",
      "面板内容被复制到主内容中",
      "一个错误边界"
    ],
    "correctIndex": 1,
    "explanation": "作用域限于插槽的加载让各个待处理区域保持独立。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "parallel-routes"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "对缓慢的 /feed 页面进行硬加载会返回流式 HTML。首次绘制包含什么？",
    "options": [
      "数据完成之前什么都没有",
      "缓存的旧首页",
      "布局以及来自 loading.tsx 的 feed 骨架屏",
      "仅浏览器原生的加载动画"
    ],
    "correctIndex": 2,
    "explanation": "初始文档会先流式输出带有段级回退内容的外壳，随后数据才解析完成。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "骨架屏之后，页面请求抛出异常。由哪个界面接管？",
    "options": [
      "永远停留在骨架屏",
      "只有布局，内容为空白",
      "重定向到 loading",
      "最近的错误边界的回退界面"
    ],
    "correctIndex": 3,
    "explanation": "等待状态与错误状态在各自对应的边界之间交接。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "在数据已被路由缓存之后再次访问 /feed，会显示骨架屏吗？",
    "options": [
      "通常不会，因为数据负载已经立即可用",
      "每次都要经历完整的请求时长",
      "只在开发环境的星期二显示",
      "作为永久的覆盖层"
    ],
    "correctIndex": 0,
    "explanation": "缓存的路由负载消除了骨架屏本来要覆盖的等待时间。",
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
    "question": "骨架屏与即将到来的表格行高完全一致。数据到达时，布局偏移会怎样？",
    "options": [
      "达到最大",
      "最小化，因为几何空间已被预留",
      "不受骨架屏设计影响",
      "仅由图片尺寸决定"
    ],
    "correctIndex": 1,
    "explanation": "尺寸匹配的占位符是应对 CLS 的一种刻意手段。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "performance"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "页面只把缓慢的图表包在 Suspense 中，其余部分在服务端一次性渲染。与段级 loading.tsx 相比，回退范围是？",
    "options": [
      "整个页面段",
      "根布局",
      "仅图表区域",
      "整个应用"
    ],
    "correctIndex": 2,
    "explanation": "手动的页面内边界比段级 loading 文件提供更细粒度的流式传输。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "app/products/[id]/not-found.tsx 存在，且页面在 id 缺失时调用 notFound()。访问者会看到什么？",
    "options": [
      "一个空白页面",
      "字段为空的商品页面",
      "周围布局中的 products not-found 界面",
      "重定向到 /products"
    ],
    "correctIndex": 2,
    "explanation": "对于失败的商品查找，最近的 not-found 边界会进行渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "app/teams 下没有段级 not-found，但根目录存在 app/not-found.tsx。访问 /teams/missing/extra 会显示什么？",
    "options": [
      "框架的默认页面，忽略根文件",
      "只有 teams 布局",
      "一个 500 错误",
      "向上冒泡后显示的根 not-found 界面"
    ],
    "correctIndex": 3,
    "explanation": "未匹配的渲染会向上冒泡到最近的已定义边界，这里就是根边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "页面把查找逻辑包在 try/catch 中，并让每个 catch 都渲染 <p>No error</p>。此时对缺失 slug 调用 notFound() 会产生什么结果？",
    "options": [
      "一个 200 页面，掩盖了资源缺失的事实，因为信号被吞掉了",
      "正确的 404 页面",
      "重定向循环",
      "生产环境中的构建错误"
    ],
    "correctIndex": 0,
    "explanation": "通用的 catch 必须重新抛出导航信号，否则 404 永远不会渲染。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "硬刷新落在 /does-not-exist/deep，且只有根级自定义 not-found。响应中包含什么？",
    "options": [
      "状态 200 以及首页内容",
      "状态 404，以及根布局中的自定义根界面",
      "重定向到 /",
      "最近的 loading 骨架屏"
    ],
    "correctIndex": 1,
    "explanation": "未匹配的硬加载会渲染冒泡后的 not-found 边界，并返回 404 状态。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "globalNotFound 已启用，而随机的 /nope 不匹配任何内容。哪个文件可以完全负责该响应？",
    "options": [
      "app/products/not-found.tsx",
      "app/error.tsx",
      "app/global-not-found.tsx",
      "仅 public/404.html"
    ],
    "correctIndex": 2,
    "explanation": "全局 not-found 用于处理落在所有段边界之外的请求。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "configuration"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "针对缺失订单的 API 处理程序返回：\n\n```\n\nNextResponse.json({ error: \"not found\" }, { status: 404 })\n\n```\n\nAPI 客户端会看到什么？",
    "options": [
      "一个 HTML 的 not-found 页面",
      "重定向到订单页面",
      "段级错误边界",
      "符合端点约定的 JSON 404"
    ],
    "correctIndex": 3,
    "explanation": "处理程序通过 HTTP 响应来表示资源缺失，而不是通过页面边界。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "route-handlers"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "app/docs/[slug]/page.tsx 找不到文档并调用 notFound()；app/docs/not-found.tsx 渲染一个搜索框。docs 布局的页头仍然保留，原因是：",
    "options": [
      "not-found 在祖先布局内部渲染",
      "边界替换了整个文档",
      "docs 页面是客户端组件",
      "搜索框是全局的"
    ],
    "correctIndex": 0,
    "explanation": "段级边界嵌套在其布局之中，从而在提示信息周围保留共享的界面框架。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "一个 Pages Router 项目用 pages/404.tsx 自定义缺失的 URL。App Router 中对应的替代方案是什么？",
    "options": [
      "app/404/page.tsx",
      "各个段级的 not-found.tsx 文件",
      "public/404.html",
      "app/global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "App Router 将这一约定改名为可冒泡的边界文件。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "pages-router"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "/products/7 的查找成功。从未调用 notFound()，页面渲染商品 7，状态码是？",
    "options": [
      "404，因为是动态的",
      "查找导致的 500",
      "通常是 200",
      "302 跳转到 not-found"
    ],
    "correctIndex": 2,
    "explanation": "找到的资源正常渲染；只有显式信号才会改变结果。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "页面被删除后，爬虫请求 /old-article，且 notFound() 被执行。它会收到什么？",
    "options": [
      "200，以避免惩罚",
      "500",
      "一个软重定向到首页",
      "表示资源已移除的 404"
    ],
    "correctIndex": 3,
    "explanation": "正确的 404 状态是表示资源已消失的机器可读信号。",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "Playwright 配置把 webServer 命令设为 \"npm run build && npm run start\"，并在 CI 中把 reuseExistingServer 设为 false。因此每次 CI 运行都会？",
    "options": [
      "复用笔记本上残留的旧服务器",
      "因为测试会编译而跳过构建",
      "改为运行开发服务器",
      "重新构建生产产物并启动自己的服务器"
    ],
    "correctIndex": 3,
    "explanation": "CI 不应继承来路不明的进程；全新的生产构建才与部署条件一致。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "一个 Vitest 组件测试先执行 render(<Nav/>)，再执行 screen.getByRole(\"link\", { name: \"Billing\" })。它依赖的是？",
    "options": [
      "按无障碍角色匹配的 jsdom DOM 查询",
      "浏览器中的真实路由器",
      "Playwright 的 page 夹具",
      "在某个端口上进行服务端渲染"
    ],
    "correctIndex": 0,
    "explanation": "Testing Library 按角色查询模拟的 DOM，还原了用户感知控件的方式。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "一个客户端组件从 next/navigation 调用 usePathname。它的单元测试把该模块打桩为返回 \"/billing\"，以便断言？",
    "options": [
      "某个数据库行",
      "Billing 链接获得激活样式",
      "静态生成模式",
      "Playwright 的跟踪记录"
    ],
    "correctIndex": 1,
    "explanation": "对该 hook 打桩，可以提供孤立渲染拿不到的路由上下文。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "navigating"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "一个集成测试从已启动的测试服务器请求 GET /api/health，并期望得到 { ok: true }。该测试套件实际在验证？",
    "options": [
      "一个 jsdom 组件",
      "一个 Playwright 浏览器页面",
      "Node 中通过 HTTP 访问的真实 Route Handler",
      "源代码的快照"
    ],
    "correctIndex": 2,
    "explanation": "HTTP 层面的测试无需浏览器开销即可验证处理程序与序列化。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "route-handlers"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "两个 E2E 测试共用一个管理员账号，并重命名同一个组织。它们在并行时偶发失败。修复办法是？",
    "options": [
      "盲目增大超时时间",
      "删除断言",
      "只在开发模式下运行",
      "为每个测试或 worker 隔离测试数据"
    ],
    "correctIndex": 3,
    "explanation": "共享的可变测试数据是并行偶发失败的经典来源；隔离可以消除相互干扰。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "一个登录流程测试复用了保存为 storageState 的已认证浏览器上下文。它验证的是？",
    "options": [
      "使用已保存会话状态的登录后页面",
      "静态导出的内容",
      "字体子集生成",
      "图片优化器的输出"
    ],
    "correctIndex": 0,
    "explanation": "持久化的认证状态让测试套件无需重复登录步骤即可进入受保护区域。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "cookies"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "Playwright 中的 axe 断言在 /cart 上标记出一个没有无障碍名称的按钮。该失败属于？",
    "options": [
      "类型错误",
      "在用户遇到之前捕获的无障碍违规",
      "缓存未命中",
      "路由冲突"
    ],
    "correctIndex": 1,
    "explanation": "自动化审计会在测试运行期间、而非发布之后，暴露缺失的名称和标签。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "performance"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "NODE_ENV=test 时会从 .env.test.local 加载 API_URL。读取它的组件测试会得到？",
    "options": [
      "始终是生产 URL",
      "undefined，因为测试会跳过 env 文件",
      "按环境优先级取到的测试文件中的值",
      "浏览器注入的值"
    ],
    "correctIndex": 2,
    "explanation": "测试专用的 dotenv 层让测试套件指向测试数据而不是真实服务。",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "一个测试需要验证带数据库请求和 Suspense 边界的异步 Server Component 页面。最贴近真实的层级是？",
    "options": [
      "不含服务器的纯 jsdom 渲染",
      "源文件的快照",
      "仅做 CSS lint",
      "针对运行中应用的集成测试或 Playwright E2E 测试"
    ],
    "correctIndex": 3,
    "explanation": "只有运行应用，才能真实地还原框架的服务端执行与流式渲染。",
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
    "question": "一个 Server Action 测试在客户端表单测试中把 action 模块模拟为返回 { error: \"Taken\" }。它断言的是？",
    "options": [
      "表单渲染出返回的错误状态",
      "数据库唯一性规则",
      "HTTP 状态码",
      "静态生成输出"
    ],
    "correctIndex": 0,
    "explanation": "在 action 边界处模拟，可以把表单状态行为与持久化隔离开。",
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
    "question": "一个 Dockerfile 复制 .next/standalone 并运行 CMD [\"node\", \"server.js\"]。该容器实际执行的是哪个命令？",
    "options": [
      "standalone 追踪生成的 Node 服务器入口",
      "next start",
      "next build",
      "npm install next"
    ],
    "correctIndex": 0,
    "explanation": "standalone 产物由其生成的服务器直接用 node 提供服务，运行时无需 next CLI。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "next-config"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "standalone 容器能提供页面，但 /_next/static 下的代码块返回 404。缺失的部署步骤是复制？",
    "options": [
      "把 src 复制回镜像",
      "把 .next/static 复制到 standalone 目录树",
      "把测试复制到生产环境",
      "package-lock.json"
    ],
    "correctIndex": 1,
    "explanation": "追踪产物不包含静态资源，镜像必须手动把它们放到服务器旁边。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "在 /logo.png 引用的公共图片在 standalone 镜像中同样返回 404。修复方法与静态资源步骤类似，即复制？",
    "options": [
      "node_modules",
      "app/global-error.tsx",
      "把 public/ 复制到运行时目录树",
      "next-env.d.ts"
    ],
    "correctIndex": 2,
    "explanation": "public 文件不属于追踪的服务端产物，必须显式打包。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "某平台分配了 PORT=9000，启动命令也加上了 -p 9000。若没有它，服务器会绑定？",
    "options": [
      "自动使用平台分配的 9000",
      "始终是 80 端口",
      "不绑定端口，只用 unix 套接字",
      "默认的 3000，而平台流量永远不会到达那里"
    ],
    "correctIndex": 3,
    "explanation": "next start 默认使用 3000，除非另行指定，因此在需要时必须显式传入平台端口。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "一个导出的 out/ 站点部署到静态主机上，但 Route Handler /api/feed 返回 404。为什么？",
    "options": [
      "静态主机没有可执行 Route Handler 的服务器",
      "处理程序需要 TypeScript",
      "处理程序文件命名错误",
      "CDN 会屏蔽 JSON"
    ],
    "correctIndex": 0,
    "explanation": "导出会在构建时冻结 HTML；请求时端点需要服务器运行时。",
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
    "question": "NEXT_PUBLIC_API_URL 必须因部署平台而异，并在构建前作为平台变量设置。之后若要为现有客户端更改它，需要？",
    "options": [
      "只需重启",
      "重新构建并重新部署，因为值在构建时就被内联",
      "清除 Cookie",
      "修改 DNS"
    ],
    "correctIndex": 1,
    "explanation": "带前缀的变量会在编译时固化进打包产物，因此重新部署是更改的一部分。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "应用通过代理挂载在 https://example.com/portal 下，basePath 为 \"/portal\"。生成的链接指向？",
    "options": [
      "在代理根之外会 404 的裸路径",
      "始终是代理主机根",
      "始终是 /portal/...",
      "相对哈希"
    ],
    "correctIndex": 2,
    "explanation": "basePath 让框架为子路径部署下的每个生成 URL 加上前缀。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "负载均衡器轮询 GET /api/health，由一个精简的处理程序返回 { ok: true }。探针避免了？",
    "options": [
      "完全不涉及 TLS",
      "所有网络通信",
      "认证请求头",
      "仅为测试存活而渲染昂贵页面"
    ],
    "correctIndex": 3,
    "explanation": "专用的低成本端点把就绪检查与页面渲染开销分离开来。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "route-handlers"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "带哈希的代码块 /_next/static/chunk-abc123.js 以不可变方式缓存一年。之后的一次部署改动了该代码，因此客户端会请求？",
    "options": [
      "新构建产出的新哈希 URL",
      "同一个 URL，永久获得过期内容",
      "什么都不请求，代码块从不缓存",
      "改为请求图片优化器"
    ],
    "correctIndex": 0,
    "explanation": "内容哈希让长缓存时间在多次部署之间依然安全。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "caching"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "一次糟糕的发布通过把流量指向先前的部署产物来回滚。安全回滚依赖于？",
    "options": [
      "凭记忆重新构建",
      "为每个版本保留不可变的构建产物",
      "就地编辑 .next",
      "删除环境变量"
    ],
    "correctIndex": 1,
    "explanation": "保留不可变产物后，回滚只是把流量导回去，而不是重建。",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "打包分析器显示首页代码块中有一个 400KB 的图表库，尽管图表只有在滚动后才出现。针对性的修复是？",
    "options": [
      "增大所有缓存时间",
      "用 next/dynamic 或代码分割对图表做懒加载",
      "把每张图片都标记为 priority",
      "禁用压缩"
    ],
    "correctIndex": 1,
    "explanation": "把首屏之外的重型组件延后加载，可将它们从关键的初始载荷中移除。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "一个地图组件在模块作用域使用 window，并从客户端页面以 ssr: false 动态导入。这里为什么用 ssr false？",
    "options": [
      "为了加快服务器",
      "为了把它缓存到 public",
      "因为该组件仅限客户端，无法在服务器上渲染",
      "为了跳过 TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "仅限浏览器的代码绝不能在服务端渲染期间执行，因此仅客户端动态加载才合适。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "client-components"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "图库中的每张图片都加上了 priority，LCP 反而变差。原因是？",
    "options": [
      "图片变成了静态的",
      "字体子集变大了",
      "路由缓存被清空",
      "预加载相互竞争，延迟了真正的最大内容"
    ],
    "correctIndex": 3,
    "explanation": "一刀切地设置 priority 稀释了主视觉最需要的早期网络预算。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "在客户端叶子组件中，一个庞大的日期库从其 barrel 整体导入。optimizePackageImports 或直接导入主要改善的是？",
    "options": [
      "Tree-shaking，让未使用的模块从打包产物中移除",
      "服务器 TTFB",
      "图片格式",
      "缓存标签"
    ],
    "correctIndex": 0,
    "explanation": "精确导入让打包器从大型 barrel 包中剔除未使用的代码。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "useReportWebVitals 在含迟到图片的页面上记录了 CLS 尖峰。最可能需要采取的结构性修复是？",
    "options": [
      "更多 priority 图片",
      "为媒体预留尺寸或宽高比盒子",
      "禁用 vitals 上报",
      "静态导出"
    ],
    "correctIndex": 1,
    "explanation": "迟到的媒体资源若没有预留空间，正是该指标所揭示的经典布局偏移来源。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "把统计转换（而非其交互式图表）移入 Server Component 会缩小客户端代码块，因为：",
    "options": [
      "React 会缓存转换结果",
      "图表无需数据即可渲染",
      "该转换库现在只留在服务端",
      "打包会忽略导入"
    ],
    "correctIndex": 2,
    "explanation": "把繁重处理留在服务端、只发送普通结果，是标准的打包瘦身做法。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "使用打包分析器包装器运行 ANALYZE=true npm run build 会产生？",
    "options": [
      "更快的生产服务器",
      "自动移除代码",
      "新的静态页面",
      "一份可供查看的交互式代码块组成报告"
    ],
    "correctIndex": 3,
    "explanation": "分析器可视化字节的去向，让优化针对证据而非猜测。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "deployment"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "手机为 380px 的槽位下载了 3000px 的主视觉图，拖累了 LCP。缺失的一环是？",
    "options": [
      "与渲染宽度匹配的 sizes 和响应式候选",
      "每张图片都设 priority",
      "自定义服务器",
      "处处禁用懒加载"
    ],
    "correctIndex": 0,
    "explanation": "与显示尺寸挂钩的候选选择，正是避免主视觉图过大的关键。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "请求日志显示每次页面渲染都有三次串行且未缓存的 API 调用。性能上的可疑之处是？",
    "options": [
      "并行度过高",
      "瀑布式请求加错失的缓存机会",
      "字体被做子集",
      "图片被优化"
    ],
    "correctIndex": 1,
    "explanation": "日志把模糊的缓慢转化为已定位的编排与缓存问题。",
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
    "question": "真实用户指标只在低端 Android 上变差，而实验室桌面端分数依然为绿。仅依据实验室数据行动会忽略？",
    "options": [
      "类型错误",
      "路由名称",
      "生产环境中真实的设备与网络多样性",
      "字体族名称"
    ],
    "correctIndex": 2,
    "explanation": "真实用户遥测是校正实验室无法复现之条件的透镜。",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  }
];
