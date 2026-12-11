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
  }
];
