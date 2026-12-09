// Next.js questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Что такое Next.js?",
    "options": [
      "Фреймворк React для создания полнофункциональных веб-приложений",
      "Библиотека CSS-утилит для стилизации компонентов React",
      "Пакетный менеджер для монорепозиториев на JavaScript",
      "Фреймворк для тестирования компонентов React"
    ],
    "correctIndex": 0,
    "explanation": "Next.js — это фреймворк на React, который предоставляет маршрутизацию, рендеринг, выборку данных и инструменты сборки для полнофункциональных веб-приложений.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Какая команда создаёт новое приложение Next.js с рекомендуемыми настройками по умолчанию?",
    "options": [
      "npm init react",
      "npx create-next-app@latest",
      "npx next generate",
      "yarn add next init"
    ],
    "correctIndex": 1,
    "explanation": "create-next-app настраивает новый проект Next.js с текущей рекомендуемой конфигурацией, включая App Router по умолчанию.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "В App Router, какой каталог верхнего уровня содержит файлы маршрутов?",
    "options": [
      "src/pages",
      "routes",
      "app",
      "views"
    ],
    "correctIndex": 2,
    "explanation": "Каталог app содержит сегменты маршрутов App Router и их специальные файлы, такие как page.js и layout.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Какой каталог отдаёт статические файлы, такие как изображения, по корневому пути URL в проекте Next.js?",
    "options": [
      "static",
      "assets",
      "media",
      "public"
    ],
    "correctIndex": 3,
    "explanation": "Файлы из public отдаются от корневого пути URL, например public/logo.png доступен по адресу /logo.png.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Какой роутер по умолчанию рендерит компоненты как React Server Components?",
    "options": [
      "Pages Router",
      "Ни один из роутеров",
      "App Router",
      "Оба роутера в равной степени"
    ],
    "correctIndex": 2,
    "explanation": "В App Router файлы в каталоге app по умолчанию являются Server Components, если файл явно не переключается на клиентский рендеринг.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "В Pages Router, какой каталог напрямую отображает файлы в URL-маршруты?",
    "options": [
      "pages",
      "app",
      "src/routes",
      "static"
    ],
    "correctIndex": 0,
    "explanation": "Каждый файл в pages становится маршрутом, так что pages/about.tsx отдаётся по адресу /about.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Какой специальный файл в Pages Router оборачивает каждую страницу общим компонентом?",
    "options": [
      "pages/_document.tsx",
      "pages/layout.tsx",
      "app/layout.tsx",
      "pages/_app.tsx"
    ],
    "correctIndex": 3,
    "explanation": "pages/_app.tsx определяет корневой компонент App, который сохраняется при навигациях между страницами в Pages Router.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Где находится основной конфигурационный файл приложения Next.js?",
    "options": [
      "Внутри каталога app",
      "В корне проекта",
      "Внутри каталога public",
      "Внутри node_modules"
    ],
    "correctIndex": 1,
    "explanation": "Next.js читает next.config.js или next.config.ts из корня проекта, чтобы настроить поведение сборки и среды выполнения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Какая опция next.config.js отдаёт приложение под подпуть, например /docs?",
    "options": [
      "basePath",
      "assetPrefix",
      "rewrites",
      "distDir"
    ],
    "correctIndex": 0,
    "explanation": "basePath задаёт префикс пути для всех маршрутов и ссылок Next.js, так что страницы отдаются под этим префиксом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Какой префикс делает переменную окружения доступной в коде браузера в Next.js?",
    "options": [
      "PUBLIC_",
      "REACT_APP_",
      "NEXT_PUBLIC_",
      "VITE_"
    ],
    "correctIndex": 2,
    "explanation": "Только переменные с префиксом NEXT_PUBLIC_ встраиваются в клиентский бандл во время сборки.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Какой файл загружается для переменных окружения локальной разработки и не должен попадать в репозиторий?",
    "options": [
      ".env",
      ".env.example",
      "next.config.js",
      ".env.local"
    ],
    "correctIndex": 3,
    "explanation": ".env.local предназначен для локальных секретов и игнорируется системой контроля версий в проектах, созданных create-next-app.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Какой файл включает поддержку TypeScript в проекте Next.js?",
    "options": [
      "package.json",
      "tsconfig.json",
      "next.config.js",
      ".babelrc"
    ],
    "correctIndex": 1,
    "explanation": "Next.js использует tsconfig.json для включения TypeScript и может создать этот файл автоматически, когда обнаружит файлы TypeScript.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Что делает Next.js, когда обнаруживает файл .tsx в проекте без настроенного TypeScript?",
    "options": [
      "Он предлагает установить зависимости TypeScript и создать tsconfig.json",
      "Он игнорирует файл",
      "Он выбрасывает ошибку сборки без подсказок",
      "Он переименовывает файл в .jsx"
    ],
    "correctIndex": 0,
    "explanation": "При первом запуске Next.js ведёт вас через добавление необходимых пакетов TypeScript и файла tsconfig.json.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "next-intro"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Что нужно папке в каталоге app App Router, чтобы стать общедоступным маршрутом?",
    "options": [
      "Файл index.js",
      "Файл config.json",
      "Файл page.js или route.js",
      "Файл component.js"
    ],
    "correctIndex": 2,
    "explanation": "Папки определяют сегменты маршрутов, но маршрутизируемыми являются только те, которые содержат page.js для интерфейса или route.js для Route Handler.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Какая пара специальных файлов не может существовать в одном сегменте маршрута App Router?",
    "options": [
      "layout.js и loading.js",
      "error.js и not-found.js",
      "template.js и layout.js",
      "page.js и route.js"
    ],
    "correctIndex": 3,
    "explanation": "Сегмент может иметь файл интерфейса page.js или обработчик route.js, но не оба, потому что они конфликтовали бы на одном URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Какой файл App Router определяет макет, общий для всего сегмента маршрута и его дочерних элементов?",
    "options": [
      "page.tsx",
      "layout.tsx",
      "template.tsx",
      "wrapper.tsx"
    ],
    "correctIndex": 1,
    "explanation": "layout.tsx экспортирует компонент, который оборачивает все вложенные сегменты и сохраняет состояние при навигациях.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Что происходит с макетом при навигации между двумя дочерними маршрутами, которые его разделяют?",
    "options": [
      "Он размонтируется и монтируется заново при каждой навигации",
      "Он заменяется компонентом страницы",
      "Он остаётся смонтированным и не перерисовывается заново",
      "Он вызывает полную перезагрузку страницы"
    ],
    "correctIndex": 2,
    "explanation": "Общие макеты сохраняются во время клиентской навигации, поэтому их состояние и эффекты сохраняются при смене дочерних маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Как объявляется динамический сегмент маршрута в App Router?",
    "options": [
      "С помощью папки с именем [id]",
      "С помощью папки с именем :id",
      "С помощью файла с именем id.js",
      "С помощью папки с именем {id}"
    ],
    "correctIndex": 0,
    "explanation": "Название папки в квадратных скобках, например [id], создаёт динамический сегмент, который захватывает значение из URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "routing"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Как страницы App Router получают значения из динамических сегментов в текущих версиях Next.js?",
    "options": [
      "Только через объект searchParams",
      "Через глобальный window.location",
      "Через функцию headers()",
      "Через свойство params, которое является Promise и его нужно дождаться"
    ],
    "correctIndex": 3,
    "explanation": "Значения динамических сегментов передаются как свойство params, которое является Promise и должно быть await-нуто перед использованием.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Какое имя папки соответствует всем оставшимся сегментам пути после определённой точки?",
    "options": [
      "[[...slug]]",
      "[...slug]",
      "{slug}",
      "@slug"
    ],
    "correctIndex": 1,
    "explanation": "Catch-all сегмент использует три точки внутри квадратных скобок и соответствует одному или нескольким последующим сегментам.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Какая конвенция также позволяет catch-all сегменту соответствовать родительскому пути без дополнительных сегментов?",
    "options": [
      "[...slug]",
      "[slug]?",
      "[[...slug]]",
      "[...slug]?"
    ],
    "correctIndex": 2,
    "explanation": "Двойные квадратные скобки создают необязательный catch-all сегмент, поэтому также соответствует маршрут без параметров.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Каков эффект именования папки App Router как (marketing)?",
    "options": [
      "Создаётся группа маршрутов, не влияющая на путь URL",
      "Добавляется /marketing к каждому URL",
      "Папка скрывается из файловой системы",
      "Папка помечается как маршрут только для клиента"
    ],
    "correctIndex": 0,
    "explanation": "Скобки создают группу маршрутов, используемую для организации и общих макетов без добавления сегмента URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Какой файл обычно помещают внутрь группы маршрутов, чтобы делиться интерфейсом между её сегментами?",
    "options": [
      "page.tsx",
      "middleware.ts",
      "instrumentation.ts",
      "layout.tsx"
    ],
    "correctIndex": 3,
    "explanation": "Файл layout.tsx внутри группы маршрутов предоставляет общий макет для всех сегментов этой группы, не меняя URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Как называется папка слота параллельного маршрута в App Router?",
    "options": [
      "С ведущим подчёркиванием, например _team",
      "С ведущим символом @, например @team",
      "С ведущим знаком доллара, например $team",
      "С завершающим вопросительным знаком, например team?"
    ],
    "correctIndex": 1,
    "explanation": "Параллельные маршруты определяются папками с префиксом @, и каждый слот передаётся родительскому макету как свойство.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Как макет получает содержимое слотов параллельных маршрутов?",
    "options": [
      "Только через провайдеры контекста",
      "Через объект searchParams",
      "Через свойства с именами папок-слотов",
      "Через глобальное хранилище"
    ],
    "correctIndex": 2,
    "explanation": "Папки-слоты, такие как @team и @analytics, становятся свойствами team и analytics у родительского компонента макета.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Какая конвенция перехватывающего маршрута указывает на сегмент на том же уровне маршрутизации?",
    "options": [
      "(..)folder",
      "(...)folder",
      "[.]folder",
      "(.)folder"
    ],
    "correctIndex": 3,
    "explanation": "Префикс (.) перехватывает сегмент на том же уровне, а (..) и (...) указывают на более высокие уровни.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Какой типичный пользовательский сценарий строится с помощью перехватывающих маршрутов?",
    "options": [
      "Модальное окно поверх текущей страницы при смене URL",
      "Полная перезагрузка страницы при каждой навигации",
      "Цикл серверного перенаправления",
      "Статический экспорт без JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Перехватывающие маршруты позволяют ссылке рендерить содержимое внутри текущего макета, например модальное фото, а при прямом переходе рендерится полная страница.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Какой компонент Next.js обеспечивает клиентскую навигацию между маршрутами?",
    "options": [
      "<a href>",
      "Link из next/link",
      "Anchor из next/anchor",
      "Navigate из next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "Компонент Link выполняет предзагрузку и навигацию к маршрутам на клиенте без полной перезагрузки документа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Какое свойство Link выполняет навигацию без добавления новой записи в историю браузера?",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "Установка replace обновляет текущую запись истории вместо добавления новой.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Какой хук возвращает текущий pathname URL в Client Component App Router?",
    "options": [
      "useRouter из next/router",
      "useLocation из next/navigation",
      "useSearchParams из next/link",
      "usePathname из next/navigation"
    ],
    "correctIndex": 3,
    "explanation": "usePathname из next/navigation даёт текущий pathname в App Router; next/router принадлежит Pages Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Какая функция запускает программную клиентскую навигацию в Client Component App Router?",
    "options": [
      "router.push из next/navigation",
      "router.push из next/router",
      "redirect из next/link",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "useRouter из next/navigation возвращает роутер, чей метод push выполняет клиентскую навигацию в App Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Какая функция выполняет серверное перенаправление из серверного кода App Router?",
    "options": [
      "permanentRedirect из next/config",
      "redirect из next/navigation",
      "NextResponse.rewrite из next/navigation",
      "useRouter из next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "redirect из next/navigation отправляет пользователей на другой URL и может вызываться в Server Components, Server Actions и Route Handlers.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "В чём ключевое отличие rewrite от redirect в Next.js?",
    "options": [
      "Rewrite меняет URL в браузере, а redirect — нет",
      "Rewrite работает только в Client Components",
      "Rewrite отдаёт другой маршрут при том же URL, а redirect меняет URL",
      "Redirect работает только во время сборки"
    ],
    "correctIndex": 2,
    "explanation": "Rewrite отображает входящий путь на другой целевой адрес без изменения адресной строки, а redirect отправляет браузер на новый URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Где выполняются Server Components в App Router?",
    "options": [
      "Только в браузере",
      "В равной степени на сервере и в браузере",
      "Внутри service worker",
      "Только на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Server Components рендерятся на сервере, и их код не включается в бандл JavaScript для браузера.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Какой API недоступен внутри Server Component?",
    "options": [
      "Объект window браузера",
      "fetch с await",
      "Переменные окружения на сервере",
      "Свойство params"
    ],
    "correctIndex": 0,
    "explanation": "Server Components работают вне браузера, поэтому браузерные глобальные объекты, такие как window, недоступны.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какая директива включает файл и его импортированные компоненты в клиентский рендеринг?",
    "options": [
      "use server",
      "use client",
      "client only",
      "use browser"
    ],
    "correctIndex": 1,
    "explanation": "Директива use client помечает модуль как границу Client Component в App Router.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Где в файле должна располагаться директива use client?",
    "options": [
      "После всех импортов",
      "Внутри функции компонента",
      "В самом начале, перед любыми импортами",
      "В отдельном конфигурационном файле JSON"
    ],
    "correctIndex": 2,
    "explanation": "Директива должна стоять в самом начале модуля, чтобы Next.js мог считать файл клиентской границей.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "В App Router, какие компоненты могут получать данные напрямую на сервере без отдельного API-слоя?",
    "options": [
      "Только Client Components",
      "Только страницы в Pages Router",
      "Только сторонние скрипты",
      "Server Components"
    ],
    "correctIndex": 3,
    "explanation": "Server Components могут напрямую ожидать (await) источники данных, а отрендеренный результат передаётся клиенту потоком.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "При включённых Cache Components, какая директива кэширует результат асинхронной функции в App Router?",
    "options": [
      "use cache",
      "use server",
      "use memo",
      "cache now"
    ],
    "correctIndex": 0,
    "explanation": "Директива use cache сохраняет возвращаемое значение асинхронной функции или компонента, чтобы последующие запросы могли его переиспользовать.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Какая функция по требованию инвалидирует закэшированные данные для конкретного URL-пути?",
    "options": [
      "cacheLife",
      "revalidatePath",
      "usePathname",
      "redirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidatePath сбрасывает закэшированные данные для пути, чтобы следующий запрос отрендерил свежее содержимое.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Что позволяет делать Incremental Static Regeneration в приложении Next.js?",
    "options": [
      "Отключить всё кэширование",
      "Быстрее компилировать TypeScript",
      "Обновлять статически сгенерированные страницы после сборки через выбранный интервал",
      "Отдавать страницы только из кэша браузера"
    ],
    "correctIndex": 2,
    "explanation": "ISR в фоновом режиме перегенерирует отдельные статические страницы через интервал времени, сочетая скорость статики со свежими данными.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Что создаёт установка output в export в next.config.js?",
    "options": [
      "Только бандл серверa Node.js",
      "Один файл JavaScript",
      "Образ Docker автоматически",
      "Полностью статический сайт, который можно разместить без сервера Node.js"
    ],
    "correctIndex": 3,
    "explanation": "Статический экспорт записывает HTML и ассеты в каталог out, чтобы приложение можно было отдать с любого статического хоста.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Что React Suspense позволяет делать при потоковой передаче страницы App Router?",
    "options": [
      "Показывать запасной интерфейс, пока более медленное содержимое ещё загружается",
      "Автоматические миграции базы данных",
      "Только клиентский рендеринг",
      "Отключённые бандлы JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Границы Suspense позволяют оболочке прийти первой, пока асинхронное содержимое поступает потоком по мере готовности.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Как Route Handler выбирает Edge Runtime?",
    "options": [
      "Добавлением директивы use client",
      "Экспортом runtime, равного edge",
      "Помещением файла в public",
      "Установкой basePath в next.config.js"
    ],
    "correctIndex": 1,
    "explanation": "Экспорт константы конфигурации сегмента маршрута runtime со значением edge запускает обработчик в Edge Runtime вместо Node.js.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Какой экспорт обрабатывает запросы POST в файле route.ts App Router?",
    "options": [
      "export async function GET",
      "export async function handlePost",
      "export async function POST",
      "export default function POST"
    ],
    "correctIndex": 2,
    "explanation": "Route Handlers экспортируют по одной функции на HTTP-метод с именем в верхнем регистре, например POST.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "В Pages Router, какой каталог содержит файлы API-маршрутов?",
    "options": [
      "app/api",
      "src/api",
      "public/api",
      "pages/api"
    ],
    "correctIndex": 3,
    "explanation": "Файлы в pages/api становятся API-эндпоинтами и отдаются под префиксом URL /api.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Какая директива помечает функцию или модуль как Server Action?",
    "options": [
      "use server",
      "use client",
      "use action",
      "use api"
    ],
    "correctIndex": 0,
    "explanation": "Директива use server помечает функции, которые выполняются на сервере и могут вызываться из Client Components.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Какова цель конвенции файла proxy.ts в текущих версиях Next.js?",
    "options": [
      "Он определяет корневой макет",
      "Он выполняет серверную логику до завершения запроса",
      "Он хранит переменные окружения",
      "Он генерирует типы TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "proxy.ts заменил устаревшую конвенцию middleware.ts и может перенаправлять, переписывать или изменять запросы до рендеринга маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Какая функция генерирует динамические метаданные для страницы App Router?",
    "options": [
      "getMetadata",
      "useMetadata",
      "generateMetadata",
      "metadataHandler"
    ],
    "correctIndex": 2,
    "explanation": "generateMetadata возвращает объект метаданных на основе данных маршрута, позволяя динамически вычислять заголовки и описания страниц.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Какой файл App Router предоставляет собственный интерфейс для несовпавших маршрутов?",
    "options": [
      "error.tsx",
      "loading.tsx",
      "404.tsx",
      "not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "not-found.tsx рендерится, когда ни один маршрут не совпал или когда Server Component вызывает notFound().",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Какие маршруты оборачивает этот макет?\\napp/dashboard/layout.tsx\\nexport default function DashboardLayout({ children }) {\\n  return <section><nav>Dashboard</nav>{children}</section>;\\n}",
    "options": [
      "Каждый маршрут под /dashboard, включая вложенные сегменты",
      "Только сам маршрут /dashboard",
      "Каждый маршрут во всём каталоге app",
      "Только Client Components под /dashboard"
    ],
    "correctIndex": 0,
    "explanation": "Файл макета применяется к своему сегменту и всем вложенным сегментам, поэтому навигация появляется для /dashboard и его дочерних элементов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Что происходит с состоянием счётчика при навигации между /settings/profile и /settings/billing?\\napp/settings/layout.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Layout({ children }) {\\n  const [count, setCount] = useState(0);\\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\\n}",
    "options": [
      "Состояние сбрасывается в ноль при каждой навигации",
      "Состояние сохраняется, потому что общий макет остаётся смонтированным",
      "Макет удаляется из дерева",
      "Next.js выбрасывает ошибку из-за useState в макете"
    ],
    "correctIndex": 1,
    "explanation": "Общие макеты остаются смонтированными во время клиентской навигации, поэтому состояние компонента, такое как count, сохраняется при смене дочерних маршрутов.",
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
    "question": "Что рендерится для URL /blog/hello?\\napp/blog/[slug]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "<h1>hello</h1>",
      "Страница ошибки 404"
    ],
    "correctIndex": 2,
    "explanation": "Сегмент [slug] захватывает hello из URL, а ожидание params даёт значение slug, равное hello.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Какие URL соответствуют этому файлу маршрута?\\napp/shop/[[...slug]]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\\n}",
    "options": [
      "Только /shop/a",
      "Только /shop/a/b",
      "Никакой URL, потому что имя папки недопустимо",
      "И /shop, и /shop/a/b"
    ],
    "correctIndex": 3,
    "explanation": "Необязательные catch-all сегменты соответствуют базовому пути и любому числу следующих сегментов, поэтому рендерятся и /shop, и /shop/a/b.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Какой URL рендерит страницу ниже?\\napp/(marketing)/about/page.tsx\\nexport default function About() {\\n  return <h1>About</h1>;\\n}",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "Группа маршрутов (marketing) опускается из пути URL, поэтому страница отдаётся по адресу /about.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Как макет должен отрендерить слот @team?\\napp/layout.tsx\\nexport default function Layout({ children, team, analytics }) {\\n  return <main>{children}{team}{analytics}</main>;\\n}\\nПапки: app/@team/page.tsx, app/@analytics/page.tsx",
    "options": [
      "Через свойство team, переданное в макет",
      "Импортировав @team напрямую как компонент",
      "Вызвав useParams для каждого слота",
      "Добавив @team к пути URL"
    ],
    "correctIndex": 0,
    "explanation": "Папки параллельных маршрутов становятся свойствами с именами слотов без @, поэтому team и analytics можно отрендерить в макете.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Что делает префикс (.) в папке маршрута ниже?\\napp/feed/(.)photo/[id]/page.tsx\\nexport default function PhotoModal() {\\n  return <dialog open>Photo</dialog>;\\n}",
    "options": [
      "Соответствует сегменту на уровень выше текущего",
      "Соответствует сегменту от корня каталога app",
      "Соответствует сегменту на том же уровне, что и папка",
      "Создаёт catch-all маршрут"
    ],
    "correctIndex": 2,
    "explanation": "Конвенция (.) перехватывает маршрут на том же уровне, что обычно используется для показа модального окна поверх текущей страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Каков эффект этой конфигурации?\\nnext.config.js\\nmodule.exports = {\\n  basePath: \"/docs\"\\n};",
    "options": [
      "Все ассеты загружаются из /docs на CDN",
      "Приложение экспортируется как статический HTML",
      "Запросы к /docs перенаправляются на /",
      "Все страницы отдаются под /docs"
    ],
    "correctIndex": 3,
    "explanation": "basePath добавляет префикс к каждому маршруту и ссылке Next.js, поэтому главная страница доступна по адресу /docs вместо /.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "configuration"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Что включает эта настройка next.config.js?\\nnext.config.js\\nconst nextConfig = {\\n  reactStrictMode: true\\n};\\nexport default nextConfig;",
    "options": [
      "Отключает серверный рендеринг",
      "Включает React Strict Mode для выявления потенциальных проблем в разработке",
      "Задаёт базовый путь развертывания",
      "Включает проверку TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "reactStrictMode включает Strict Mode в разработке, который подсвечивает небезопасные жизненные циклы и другие потенциальные проблемы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Какое значение доступно коду браузера на этой странице?\\napp/page.tsx\\nexport default function Page() {\\n  const secret = process.env.API_KEY;\\n  const shown = process.env.NEXT_PUBLIC_ID;\\n  return <p>{shown}</p>;\\n}",
    "options": [
      "И API_KEY, и NEXT_PUBLIC_ID",
      "Только API_KEY",
      "Только NEXT_PUBLIC_ID",
      "Ни одно значение"
    ],
    "correctIndex": 2,
    "explanation": "Переменные без префикса NEXT_PUBLIC_ являются только серверными и заменяются на undefined в браузерном бандле.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "server-components"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Что даёт эта настройка tsconfig.json в проекте Next.js?\\n{\\n  \"compilerOptions\": {\\n    \"baseUrl\": \".\",\\n    \"paths\": { \"@/*\": [\"./*\"] }\\n  }\\n}",
    "options": [
      "Более короткий псевдоним импорта, например @/app/page",
      "Автоматическую генерацию API-маршрутов",
      "Новый каталог вывода сборки",
      "Отключённую проверку типов во время сборки"
    ],
    "correctIndex": 0,
    "explanation": "Next.js поддерживает псевдонимы путей TypeScript, определённые в tsconfig.json, позволяя импорты вида @/lib/utils.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что происходит, когда эти два файла существуют в одном сегменте?\\napp/page.tsx\\nexport default function Page() { return <h1>Home</h1>; }\\napp/route.ts\\nexport async function GET() { return Response.json({ ok: true }); }",
    "options": [
      "Страница имеет приоритет, а route.ts игнорируется",
      "Route Handler имеет приоритет, а страница игнорируется",
      "Next.js создаёт два отдельных маршрута",
      "Возникает ошибка конфликта, потому что оба определяют один и тот же маршрут"
    ],
    "correctIndex": 3,
    "explanation": "Сегмент маршрута не может содержать одновременно page.js и route.js, потому что они разрешались бы в один и тот же URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Какой URL отдаёт этот файл Pages Router?\\npages/about.tsx\\nexport default function About() {\\n  return <h1>About</h1>;\\n}",
    "options": [
      "/pages/about",
      "/about",
      "/about.tsx",
      "/app/about"
    ],
    "correctIndex": 1,
    "explanation": "В Pages Router каждый файл в pages отображается на путь URL без расширения, поэтому этот файл отдаёт /about.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Какова роль этого файла Pages Router?\\npages/_app.tsx\\nimport \"../styles/globals.css\";\\nexport default function App({ Component, pageProps }) {\\n  return <Component {...pageProps} />;\\n}",
    "options": [
      "Он определяет один API-эндпоинт",
      "Это пользовательская страница 404",
      "Он оборачивает каждую страницу и может импортировать глобальный CSS",
      "Он настраивает Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательский компонент App инициализирует все страницы и является правильным местом в Pages Router для загрузки глобальных стилей.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "css"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Что делает dev-скрипт в этом package.json?\\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }",
    "options": [
      "Запускает сервер разработки Next.js с быстрым обновлением",
      "Запускает модульные тесты",
      "Создаёт только продакшн-сборку",
      "Устанавливает зависимости"
    ],
    "correctIndex": 0,
    "explanation": "next dev запускает локальный сервер разработки с горячей перезагрузкой и диагностикой для разработки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Где должен лежать hero.png, чтобы быть доступным по адресу /hero.png?\\nКорень проекта:\\napp/\\npages/\\npublic/\\nnext.config.js",
    "options": [
      "app/hero.png",
      "pages/hero.png",
      "next.config.js/hero.png",
      "public/hero.png"
    ],
    "correctIndex": 3,
    "explanation": "Статические ассеты в public отдаются от корневого пути URL без префикса /public.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Какой URL отдаёт этот файл App Router?\\napp/page.tsx\\nexport default function Home() {\\n  return <h1>Home</h1>;\\n}",
    "options": [
      "/app",
      "/",
      "/index",
      "/home"
    ],
    "correctIndex": 1,
    "explanation": "Файл page.tsx в корне каталога app отображается на корневой путь URL.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Где выполняется этот компонент?\\napp/page.tsx\\nexport default async function Page() {\\n  const res = await fetch(\"https://api.example.com/posts\");\\n  const posts = await res.json();\\n  return <p>{posts.length}</p>;\\n}",
    "options": [
      "Только в браузере",
      "Внутри Service Worker",
      "По умолчанию на сервере",
      "В Web Worker"
    ],
    "correctIndex": 2,
    "explanation": "Без директивы use client страница App Router является Server Component и получает данные на сервере.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Что произойдёт, если убрать use client из этого файла?\\napp/counter.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Counter() {\\n  const [n, setN] = useState(0);\\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\\n}",
    "options": [
      "Файл станет Server Component, и хуки, такие как useState, будут запрещены",
      "Компонент продолжит работать на сервере",
      "Next.js автоматически переименует файл",
      "Только кнопка будет отправлена клиенту"
    ],
    "correctIndex": 0,
    "explanation": "Удаление директивы превращает модуль в Server Component, где нельзя использовать клиентские хуки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Что делает опция cache в этом вызове fetch?\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\\n  return res.json();\\n}",
    "options": [
      "Кэширует ответ навсегда",
      "Пропускает запрос во время разработки",
      "Сохраняет ответ в localStorage",
      "Всегда получает свежие данные во время запроса"
    ],
    "correctIndex": 3,
    "explanation": "cache, установленный в no-store, исключает запрос из кэширования, чтобы данные получались при каждом запросе.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "При включённых Cache Components, что делает эта функция?\\napp/lib/data.ts\\nimport { cacheLife } from \"next/cache\";\\nexport async function getUsers() {\\n  \"use cache\"\\n  cacheLife(\"hours\");\\n  return db.query(\"SELECT * FROM users\");\\n}",
    "options": [
      "Выполняет запрос при каждом рендере",
      "Отключает всё кэширование для приложения",
      "Кэширует результат с профилем hours",
      "Превращает функцию в Server Action"
    ],
    "correctIndex": 2,
    "explanation": "Директива use cache кэширует возвращаемое значение, а cacheLife назначает ему профиль времени жизни hours.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Что делает этот Route Handler?\\napp/api/revalidate/route.ts\\nimport { revalidatePath } from \"next/cache\";\\nexport async function POST() {\\n  revalidatePath(\"/blog\");\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "Инвалидирует закэшированные данные для /blog к следующему запросу",
      "Удаляет маршрут /blog",
      "Перенаправляет на /blog",
      "Создаёт новую статическую страницу"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath помечает закэшированные данные для заданного пути как устаревшие, чтобы следующий запрос отрендерил обновлённое содержимое.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Что делает эта конфигурация сегмента маршрута?\\napp/posts/page.tsx\\nexport const revalidate = 60;\\nexport default async function Page() {\\n  return <h1>Latest posts</h1>;\\n}",
    "options": [
      "Перезагружает браузер каждые 60 секунд",
      "Отключает статический рендеринг для страницы",
      "Устанавливает тайм-аут запроса в 60 секунд",
      "Позволяет перегенерировать страницу не чаще, чем раз в 60 секунд"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт revalidate включает регенерацию по времени, чтобы статическую страницу можно было обновить через 60 секунд.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Каков результат этой конфигурации?\\nnext.config.js\\nmodule.exports = {\\n  output: \"export\"\\n};",
    "options": [
      "Приложению требуется сервер Node.js",
      "Сборка записывает статический сайт в каталог out",
      "Все маршруты выполняются в Edge Runtime",
      "Проверка TypeScript отключена"
    ],
    "correctIndex": 1,
    "explanation": "При output, установленном в export, next build создаёт статические HTML и ассеты, которым не нужен сервер Node.js.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "next-config"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Что посетитель видит первым на этой странице?\\napp/page.tsx\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\\n}",
    "options": [
      "Текст fallback, пока SlowList поступает потоком",
      "Ничего, пока SlowList не завершится",
      "Ошибку, потому что Suspense работает только на сервере",
      "Полный список, отрендеренный дважды"
    ],
    "correctIndex": 0,
    "explanation": "Fallback Suspense включается в начальную оболочку и заменяется, когда медленное содержимое заканчивает поступать потоком.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Где выполняется этот Route Handler?\\napp/api/hello/route.ts\\nexport const runtime = \"edge\";\\nexport async function GET() {\\n  return Response.json({ edge: true });\\n}",
    "options": [
      "В среде выполнения Node.js по умолчанию",
      "В браузере",
      "Только во время сборки",
      "В Edge Runtime"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурация сегмента маршрута runtime, установленная в edge, запускает обработчик в Edge Runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Что возвращает GET /api/hello?\\napp/api/hello/route.ts\\nexport async function GET() {\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "Обычный текстовый ответ с ok",
      "Тело ответа JSON { ok: true }",
      "Ответ 404",
      "HTML-страницу"
    ],
    "correctIndex": 1,
    "explanation": "Экспорт GET обрабатывает запрос, а Response.json создаёт тело JSON-ответа.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Какой URL обрабатывает этот файл API Pages Router?\\npages/api/hello.ts\\nexport default function handler(req, res) {\\n  res.status(200).json({ name: \"Next.js\" });\\n}",
    "options": [
      "/api/hello.ts",
      "/hello",
      "/api/hello",
      "/pages/api/hello"
    ],
    "correctIndex": 2,
    "explanation": "Файлы в pages/api отдаются под /api без расширения, поэтому этот обработчик отдаёт /api/hello.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Где выполняется функция submit при вызове из формы?\\napp/actions.ts\\n\"use server\"\\nexport async function submit(formData) {\\n  await save(formData);\\n}",
    "options": [
      "В браузере",
      "В Service Worker",
      "Только во время сборки",
      "На сервере"
    ],
    "correctIndex": 3,
    "explanation": "Директива use server помечает submit как Server Action, который выполняется на сервере при вызове с клиента.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Что этот файл делает для совпадающих запросов?\\nproxy.ts\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  return NextResponse.redirect(new URL(\"/home\", request.url));\\n}\\nexport const config = { matcher: \"/about/:path*\" };",
    "options": [
      "Рендерит страницу /about напрямую",
      "Перенаправляет совпадающие запросы на /home до рендеринга",
      "Внутренне переписывает /home в /about",
      "Устанавливает cookie для всех запросов"
    ],
    "correctIndex": 1,
    "explanation": "Функция proxy выполняется до рендеринга маршрутов и возвращает ответ перенаправления для путей, совпавших с matcher.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Что происходит при отправке этой формы?\\napp/page.tsx\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData);\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "Данные формы обрабатываются Server Action на сервере",
      "Браузер выполняет полную перезагрузку страницы на /",
      "Форма отправляется в Route Handler по адресу /api/create",
      "Ничего не происходит, потому что action требует строковый URL"
    ],
    "correctIndex": 0,
    "explanation": "Передача Server Action в свойство action формы отправляет данные формы на сервер без ручного API-эндпоинта.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Что требуется, чтобы прочитать cookie в компоненте App Router?\\nimport { cookies } from \"next/headers\";\\nexport default async function Page() {\\n  const token = (await cookies()).get(\"token\")?.value;\\n  return <p>{token}</p>;\\n}",
    "options": [
      "cookies() можно вызывать только в Client Components",
      "Cookie доступны через window.document.cookie",
      "cookies() нужно дождаться (await), потому что она асинхронна",
      "cookies() требует аргумент Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "В текущих версиях Next.js cookies из next/headers возвращает Promise, и его нужно дождаться перед чтением значений.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что возвращает этот код?\\nimport { headers } from \"next/headers\";\\nexport default async function Page() {\\n  const h = await headers();\\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\\n}",
    "options": [
      "Статическую константу времени сборки",
      "Значение заголовка запроса для текущего запроса",
      "Заголовки ответа страницы",
      "Пустой объект во время серверного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "headers из next/headers предоставляет входящие заголовки запроса, которые нужно дождаться перед вызовом get.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Что generateMetadata создаёт для /blog/hello?\\napp/blog/[slug]/page.tsx\\nexport async function generateMetadata({ params }) {\\n  const { slug } = await params;\\n  return { title: slug };\\n}",
    "options": [
      "Метатег со свойством title, равным [slug]",
      "Перенаправление на /blog",
      "Статический заголовок, определённый в next.config.js",
      "Метатег со свойством title, равным hello"
    ],
    "correctIndex": 3,
    "explanation": "generateMetadata дожидается params и возвращает заголовок на основе захваченного значения slug.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Почему здесь указаны width и height?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\\n}",
    "options": [
      "Они резервируют место, чтобы избежать сдвига макета",
      "Они задают CSS-классы для изображения",
      "Они включают клиентскую навигацию",
      "Они требуются только для удалённых изображений"
    ],
    "correctIndex": 0,
    "explanation": "next/image использует внутренние размеры, чтобы зарезервировать место и предотвратить сдвиг макета во время загрузки изображения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "В чём преимущество этой настройки шрифта?\\nimport { Inter } from \"next/font/google\";\\nconst inter = Inter({ subsets: [\"latin\"] });\\nexport default function Layout({ children }) {\\n  return <body className={inter.className}>{children}</body>;\\n}",
    "options": [
      "Шрифты загружаются с CDN только во время выполнения",
      "Она отключает весь CSS в приложении",
      "Шрифты хостятся самостоятельно во время сборки, чтобы избежать сдвига макета",
      "Она создаёт новый маршрут для файла шрифта"
    ],
    "correctIndex": 2,
    "explanation": "next/font скачивает и хостит файлы шрифтов самостоятельно во время сборки, убирая внешние запросы и уменьшая сдвиг макета.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Когда загружается этот внешний скрипт?\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\\n}",
    "options": [
      "После того как страница становится интерактивной",
      "До отправки любого HTML",
      "Только когда пользователь нажимает кнопку",
      "Во время шага сборки"
    ],
    "correctIndex": 0,
    "explanation": "Стратегия afterInteractive загружает скрипт после гидратации, когда страница становится интерактивной.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Что делает этот импорт в корневом макете?\\napp/layout.tsx\\nimport \"./globals.css\";\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "Применяет таблицу стилей только к корневой странице",
      "Создаёт CSS-модуль",
      "Применяет глобальные стили ко всему приложению",
      "Отключает встроенную поддержку CSS"
    ],
    "correctIndex": 2,
    "explanation": "Импорт обычного CSS-файла в корневом макете применяет эти стили глобально ко всем маршрутам в каталоге app.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Какова цель этого файла?\\napp/error.tsx\\n\"use client\"\\nexport default function Error({ reset }) {\\n  return <button onClick={reset}>Try again</button>;\\n}",
    "options": [
      "Он определяет пользовательскую страницу 404",
      "Он выполняется только во время сборки",
      "Это Route Handler для ошибок POST",
      "Он перехватывает ошибки в сегменте маршрута и рендерит запасной интерфейс"
    ],
    "correctIndex": 3,
    "explanation": "error.tsx создаёт границу ошибок для своего сегмента, а reset пытается перерендерить сегмент после ошибки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Когда показывается интерфейс ниже?\\napp/loading.tsx\\nexport default function Loading() {\\n  return <p>Loading data...</p>;\\n}",
    "options": [
      "Только когда запрос завершается неудачно",
      "Пока сегмент маршрута загружается, как fallback Suspense",
      "Только во время сборки",
      "При каждом клиентском клике"
    ],
    "correctIndex": 1,
    "explanation": "loading.tsx оборачивает сегмент в границу Suspense и показывает его интерфейс, пока готовится содержимое.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Что делает этот вызов?\\napp/posts/[id]/page.tsx\\nimport { notFound } from \"next/navigation\";\\nexport default function Page() {\\n  notFound();\\n}",
    "options": [
      "Перенаправляет на главную страницу",
      "Выбрасывает ошибку 500",
      "Рендерит ближайший not-found.tsx со статусом 404",
      "Рендерит пустую страницу со статусом 200"
    ],
    "correctIndex": 2,
    "explanation": "notFound() запускает интерфейс not-found для сегмента и отправляет ответ 404 для прямых запросов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Что происходит при нажатии этой кнопки?\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function Button() {\\n  const router = useRouter();\\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\\n}",
    "options": [
      "Начинается клиентская навигация на /dashboard",
      "Происходит полная перезагрузка страницы",
      "Приложение выбрасывает ошибку, потому что useRouter требует Pages Router",
      "URL меняется без рендеринга нового маршрута"
    ],
    "correctIndex": 0,
    "explanation": "useRouter из next/navigation предоставляет push для клиентской навигации в Client Components App Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Что здесь меняет свойство replace?\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/about\" replace>About</Link>;\\n}",
    "options": [
      "Оно отключает предзагрузку для ссылки",
      "Оно заменяет текущую запись истории вместо добавления новой",
      "Оно заставляет выполнить полную перезагрузку страницы",
      "Оно открывает ссылку в новой вкладке"
    ],
    "correctIndex": 1,
    "explanation": "С replace навигация обновляет текущую запись истории браузера, поэтому нажатие «Назад» не возвращает на предыдущую страницу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Что происходит для запроса на /old при этой конфигурации?\\nnext.config.js\\nmodule.exports = {\\n  async redirects() {\\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\\n  }\\n};",
    "options": [
      "Показывается содержимое /new, а URL остаётся /old",
      "Выдаётся временное перенаправление 307",
      "Запрос возвращает 404",
      "Постоянное перенаправление 308 отправляет браузер на /new"
    ],
    "correctIndex": 3,
    "explanation": "permanent, установленный в true, выдаёт HTTP-перенаправление 308, а rewrite сохранил бы исходный URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Что делает этот экспорт страницы?\\napp/page.tsx\\nexport const dynamic = \"force-dynamic\";\\nexport default function Page() {\\n  return <p>{Date.now()}</p>;\\n}",
    "options": [
      "Кэширует страницу только во время сборки",
      "Исключает маршрут из статического рендеринга, чтобы он рендерился при каждом запросе",
      "Отключает весь JavaScript для страницы",
      "Принудительно перенаправляет на динамический маршрут"
    ],
    "correctIndex": 1,
    "explanation": "Конфигурация сегмента маршрута force-dynamic заставляет выполнять рендеринг по требованию вместо использования предрендеренного результата.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "app-router",
      "caching"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Что требует и делает скрипт start?\\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }",
    "options": [
      "Он пересобирает приложение при каждом запросе",
      "Он запускает только сервер разработки",
      "Он отдаёт существующую продакшн-сборку из .next",
      "Он автоматически разворачивает на облачный хост"
    ],
    "correctIndex": 2,
    "explanation": "next start запускает продакшн-сервер, который отдаёт вывод предыдущего next build.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Каков эффект этой конфигурации?\\nnext.config.js\\nmodule.exports = {\\n  poweredByHeader: false\\n};",
    "options": [
      "Отключает все HTTP-заголовки",
      "Выключает серверный рендеринг",
      "Меняет каталог вывода сборки",
      "Убирает заголовок ответа X-Powered-By"
    ],
    "correctIndex": 3,
    "explanation": "poweredByHeader, установленный в false, прекращает отправку Next.js заголовка X-Powered-By в ответах.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Почему default.tsx полезен здесь?\\napp/@modal/default.tsx\\nexport default function Default() {\\n  return null;\\n}\\nПапка слота: app/@modal/(.)photo/[id]/page.tsx",
    "options": [
      "Он определяет корневой макет для всех маршрутов",
      "Он предоставляет fallback для слота при жёсткой навигации",
      "Он перехватывает каждый запрос глобально",
      "Он создаёт catch-all API-маршрут"
    ],
    "correctIndex": 1,
    "explanation": "Слотам параллельных маршрутов нужен fallback default.tsx, потому что Next.js не может восстановить состояние активного слота при полной загрузке страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Какова главная причина использовать две такие группы маршрутов?\\napp/(shop)/layout.tsx\\napp/(admin)/layout.tsx\\napp/(shop)/products/page.tsx\\napp/(admin)/dashboard/page.tsx",
    "options": [
      "Вторая группа игнорируется роутером",
      "URL становится /(shop)/products для одной из них",
      "Обе группы создают разные макеты, сохраняя чистые URL",
      "Это включает параллельный рендеринг двух страниц"
    ],
    "correctIndex": 2,
    "explanation": "Группы маршрутов позволяют разным разделам иметь отдельные макеты без добавления имён групп в URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Какие пути генерируются во время сборки этим файлом?\\napp/blog/[slug]/page.tsx\\nexport async function generateStaticParams() {\\n  return [{ slug: \"a\" }, { slug: \"b\" }];\\n}\\nexport default function Page() { return <p>Post</p>; }",
    "options": [
      "Только /blog/a и /blog/b во время сборки",
      "Каждый возможный slug во время сборки",
      "Никаких путей до времени запроса",
      "Только /blog/index"
    ],
    "correctIndex": 0,
    "explanation": "generateStaticParams перечисляет значения параметров, которые Next.js предрендерит во время сборки для динамического сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Какое преимущество навигации предоставляет next/link в приложении Next.js?",
    "options": [
      "Он заставляет полностью перезагружать документ при каждом клике",
      "Он выполняет предзагрузку и навигацию к маршрутам на клиенте",
      "Он работает только внутри Route Handlers",
      "Он превращает каждую ссылку в серверное перенаправление"
    ],
    "correctIndex": 1,
    "explanation": "Компонент Link включает клиентскую навигацию и может выполнять предзагрузку связанных маршрутов. Это позволяет избежать полной перезагрузки документа при обычных сменах маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Что происходит, когда пользователь нажимает компонент Link в App Router?",
    "options": [
      "Next.js переходит к маршруту без перезагрузки всего документа",
      "Браузер отправляет POST-запрос на маршрут",
      "Маршрут рендерится только во время сборки",
      "URL меняется, но отрендеренная страница остаётся прежней"
    ],
    "correctIndex": 0,
    "explanation": "Link выполняет клиентскую навигацию в App Router. Новый маршрут получается и рендерится при повторном использовании существующего документа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Какое свойство Link заменяет текущую запись истории браузера вместо добавления новой?",
    "options": [
      "prefetch",
      "scroll",
      "replace",
      "legacyBehavior"
    ],
    "correctIndex": 2,
    "explanation": "Свойство replace обновляет текущую запись истории. После этого нажатие «Назад» возвращает на страницу перед заменённой записью.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какой хук App Router возвращает текущий pathname URL в Client Component?",
    "options": [
      "useRouter из next/router",
      "useParams из next/link",
      "useSearchParams из next/link",
      "usePathname из next/navigation"
    ],
    "correctIndex": 3,
    "explanation": "usePathname из next/navigation предоставляет текущий pathname в Client Components App Router. next/router принадлежит Pages Router.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Какой API запускает программную клиентскую навигацию в Client Component App Router?",
    "options": [
      "router.push из useRouter в next/navigation",
      "router.push из useRouter в next/router",
      "redirect из next/link",
      "window.location.assign"
    ],
    "correctIndex": 0,
    "explanation": "useRouter из next/navigation возвращает роутер App Router с push. Этот метод запускает клиентскую навигацию на новый путь.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какая функция перенаправляет из серверного кода App Router, такого как Server Component?",
    "options": [
      "permanentRedirect из next/config",
      "redirect из next/navigation",
      "NextResponse.rewrite из next/navigation",
      "useRouter из next/navigation"
    ],
    "correctIndex": 1,
    "explanation": "redirect из next/navigation можно вызывать в Server Components, Server Actions и Route Handlers. В Server Component он отправляет ответ перенаправления вместо рендеринга страницы.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "В чём главное различие между rewrite и redirect в Next.js?",
    "options": [
      "Rewrite меняет URL в браузере, а redirect — нет",
      "Rewrite работает только в Client Components",
      "Rewrite отдаёт другой маршрут при том же URL, а redirect меняет URL",
      "Redirect работает только во время сборки"
    ],
    "correctIndex": 2,
    "explanation": "Rewrite отображает входящий путь на другой целевой адрес, сохраняя адресную строку неизменной. Redirect отправляет браузер на другой URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какой HTTP-статус отправляет permanentRedirect в серверном коде Next.js?",
    "options": [
      "200 OK",
      "302 Found",
      "307 Temporary Redirect",
      "308 Permanent Redirect"
    ],
    "correctIndex": 3,
    "explanation": "permanentRedirect отправляет HTTP-ответ 308. Функция redirect отправляет 307 в Server Components и Route Handlers.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "В App Router, где выполняются Server Components?",
    "options": [
      "Только на сервере",
      "В равной степени на сервере и в браузере",
      "Внутри service worker",
      "Только в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Server Components рендерятся на сервере, и их серверный код не включается в браузерный бандл. Их отрендеренный вывод отправляется клиенту.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "app-router"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Какой шаблон получения данных нативно поддерживается Server Components?",
    "options": [
      "Получение данных только через отдельный API-маршрут",
      "Прямое ожидание источников данных во время серверного рендеринга",
      "Чтение данных из localStorage во время рендеринга",
      "Вызов браузерных глобальных объектов до гидратации"
    ],
    "correctIndex": 1,
    "explanation": "Server Components могут напрямую ожидать источники данных на сервере. Это убирает потребность в отдельном API-слое для многих операций чтения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-components"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Какой из API недоступен внутри Server Component?",
    "options": [
      "fetch с await",
      "Свойство params",
      "Серверные переменные окружения",
      "Объект window браузера"
    ],
    "correctIndex": 2,
    "explanation": "Объект window существует только в браузере и недоступен во время рендеринга на сервере. Server Components могут использовать серверные API и ожидаемые данные.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какая директива создаёт границу Client Component в App Router?",
    "options": [
      "use server",
      "use memo",
      "use browser",
      "use client"
    ],
    "correctIndex": 3,
    "explanation": "Директива use client помечает модуль как границу Client Component. Файлы, импортируемые из этого модуля, также являются частью клиентской границы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Где должна появляться директива use client в модуле Next.js?",
    "options": [
      "В самом начале, перед импортами",
      "После всех импортов",
      "Внутри экспортируемого компонента",
      "В next.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Директива должна стоять в самом начале файла перед импортами. Такое расположение позволяет Next.js определить модуль как клиентскую границу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Какое ограничение действует, когда Server Component передаёт свойства Client Component?",
    "options": [
      "Свойства должны быть только React-элементами",
      "Свойства должны быть сериализуемыми через границу сервер–клиент",
      "Свойства должны читаться из cookies()",
      "Свойства должны экспортироваться из route.ts"
    ],
    "correctIndex": 1,
    "explanation": "Свойства, передаваемые от Server Components к Client Components, должны быть сериализуемыми. Функции и многие экземпляры классов не могут пересекать эту границу.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Как Next.js изначально обрабатывает Client Component во время запроса страницы?",
    "options": [
      "Он никогда не рендерит его на сервере",
      "Он превращает его в Route Handler",
      "Он может предрендерить его в HTML, а затем гидратировать в браузере",
      "Он пропускает его до нажатия ссылки"
    ],
    "correctIndex": 2,
    "explanation": "Client Components могут предрендериться на сервере для создания начального HTML. Затем браузер их гидратирует, чтобы работала клиентская интерактивность.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Какая опция fetch исключает запрос из Data Cache Next.js?",
    "options": [
      "cache: \"force-cache\"",
      "next: { revalidate: 60 }",
      "next: { tags: [\"posts\"] }",
      "cache: \"no-store\""
    ],
    "correctIndex": 3,
    "explanation": "cache, установленный в no-store, пропускает Data Cache и получает данные во время запроса. force-cache, наоборот, включает кэширование.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Какая опция fetch явно сохраняет ответ в Data Cache Next.js?",
    "options": [
      "cache: \"force-cache\"",
      "cache: \"no-store\"",
      "dynamic: \"force-dynamic\"",
      "runtime: \"edge\""
    ],
    "correctIndex": 0,
    "explanation": "force-cache указывает Next.js кэшировать ответ fetch. Это явное включение кэшированных данных fetch.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Что делает next: { revalidate: 60 } в fetch в App Router?",
    "options": [
      "Отключает весь рендеринг на сервере",
      "Кэширует ответ и позволяет обновить его через интервал в 60 секунд",
      "Создаёт перенаправление через 60 секунд",
      "Принудительно использует Edge Runtime"
    ],
    "correctIndex": 1,
    "explanation": "Опция fetch revalidate включает кэширование по времени. Закэшированный ответ можно обновить после указанного интервала.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Какая функция по требованию инвалидирует закэшированные данные для конкретного пути?",
    "options": [
      "cacheLife",
      "usePathname",
      "revalidatePath",
      "redirect"
    ],
    "correctIndex": 2,
    "explanation": "revalidatePath инвалидирует закэшированные данные, связанные с путём. После этого следующий запрос может отрендерить свежее содержимое для этого пути.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Какая функция инвалидирует закэшированные данные, помеченные тегом кэша?",
    "options": [
      "cacheTag",
      "revalidateTag",
      "generateStaticParams",
      "permanentRedirect"
    ],
    "correctIndex": 1,
    "explanation": "revalidateTag помечает помеченные тегом записи кэша как устаревшие. Это аналог cacheTag, вызываемый по требованию.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Что делает экспорт revalidate из страницы или макета?",
    "options": [
      "Задаёт интервал регенерации маршрута по времени",
      "Устанавливает тайм-аут запроса",
      "Принудительно выполняет клиентское перенаправление",
      "Отключает всё кэширование глобально"
    ],
    "correctIndex": 0,
    "explanation": "Экспорт revalidate сегмента маршрута настраивает Incremental Static Regeneration. Статический маршрут можно перегенерировать после истечения интервала.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Что такое статическая генерация в Next.js?",
    "options": [
      "Рендеринг каждого запроса в Edge Runtime",
      "Предварительный рендеринг маршрутов в HTML до запросов",
      "Хранение всех данных в browser localStorage",
      "Превращение Route Handlers в Client Components"
    ],
    "correctIndex": 1,
    "explanation": "Статическая генерация предрендерит вывод маршрутов до поступления запросов. Сгенерированный HTML можно быстро отдавать из кэша или со статического хоста.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Что создаёт output: \"export\" в next.config.js?",
    "options": [
      "Только бандл сервера Node.js",
      "Один бандл JavaScript без HTML",
      "Статический сайт в каталоге out",
      "Образ Docker автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Статический экспорт записывает HTML и ассеты в каталог out. Результат можно разместить без сервера Node.js.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Какое чтение API Next.js заставляет маршрут перейти на динамический рендеринг?",
    "options": [
      "Только generateStaticParams",
      "Предзагрузка Link",
      "Обычный импорт CSS",
      "Чтение cookies() или headers() во время рендеринга"
    ],
    "correctIndex": 3,
    "explanation": "Чтение зависящих от запроса API, таких как cookies() или headers(), требует рендеринга во время запроса. Это исключает полностью статический результат маршрута.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "server-components"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Что делает dynamic = \"force-dynamic\" в сегменте маршрута?",
    "options": [
      "Принудительно рендерит маршрут при каждом запросе",
      "Кэширует маршрут навсегда",
      "Создаёт постоянное перенаправление",
      "Отключает все Route Handlers"
    ],
    "correctIndex": 0,
    "explanation": "force-dynamic исключает маршрут из статического рендеринга. Next.js рендерит его по требованию при каждом запросе.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "app-router"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Как Suspense поддерживает потоковую передачу в App Router?",
    "options": [
      "Он отключает JavaScript для медленных компонентов",
      "Он позволяет показывать запасной интерфейс, пока более медленное содержимое поступает потоком",
      "Он превращает страницы в API-маршруты",
      "Он собирает каждый маршрут во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Границы Suspense позволяют оболочке страницы прийти первой. Более медленное содержимое заменяется в потоке по мере готовности.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Что файл loading.tsx создаёт для своего сегмента маршрута?",
    "options": [
      "Пользовательский обработчик 404",
      "Route Handler для GET",
      "Границу Suspense с интерфейсом загрузки",
      "Файл конфигурации статического экспорта"
    ],
    "correctIndex": 2,
    "explanation": "loading.tsx оборачивает сегмент границей Suspense. Его интерфейс показывается, пока готовится содержимое сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Как Route Handler подключает Edge Runtime?",
    "options": [
      "Добавлением use client в route.ts",
      "Экспортом runtime = \"edge\"",
      "Помещением файла в public",
      "Установкой basePath в next.config.js"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт конфигурации сегмента маршрута runtime со значением edge запускает Route Handler в Edge Runtime. По умолчанию используется среда выполнения Node.js.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Какое ограничение действует для кода, выполняющегося в Edge Runtime Next.js?",
    "options": [
      "API, доступные только в Node.js, такие как fs, недоступны",
      "Он не может возвращать JSON-ответы",
      "Он не может читать URL запроса",
      "Он выполняется только во время next build"
    ],
    "correctIndex": 0,
    "explanation": "Edge Runtime не предоставляет полных API Node.js. Такие Node-модули, как fs, там использовать нельзя.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Какой экспорт обрабатывает запросы GET в файле route.ts App Router?",
    "options": [
      "export async function handleGet",
      "export async function GET",
      "export default function GET",
      "export const get = true"
    ],
    "correctIndex": 1,
    "explanation": "Route Handlers экспортируют функции с именами HTTP-методов в верхнем регистре. GET обрабатывает GET-запросы для этого сегмента маршрута.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какая форма ответа обычно возвращается из Route Handler Next.js?",
    "options": [
      "Обычный объект без Response",
      "JSX-элемент",
      "Response.json(data)",
      "Перенаправление, импортированное из next/link"
    ],
    "correctIndex": 2,
    "explanation": "Route Handlers возвращают объекты Web Response. Response.json — это лаконичный способ создать JSON-ответ.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Какая конвенция файла определяет Route Handler в App Router?",
    "options": [
      "page.tsx с экспортированным обработчиком",
      "layout.tsx с экспортом GET",
      "api.js внутри app",
      "route.ts или route.js"
    ],
    "correctIndex": 3,
    "explanation": "Файл route.ts или route.js определяет Route Handler для своего сегмента. Он заменяет интерфейс страницы для этого URL, а не рендерит страницу.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Что происходит, если page.tsx и route.ts существуют в одном сегменте App Router?",
    "options": [
      "Next.js сообщает о конфликте, потому что оба определяют один и тот же маршрут",
      "Страница всегда молча побеждает",
      "Route Handler всегда молча побеждает",
      "Next.js создаёт две версии URL"
    ],
    "correctIndex": 0,
    "explanation": "Сегмент может содержать файл страницы или Route Handler для одного и того же URL. Наличие обоих создаёт конфликт маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Где размещаются файлы API-маршрутов в Pages Router?",
    "options": [
      "app/api",
      "pages/api",
      "public/api",
      "src/routes/api"
    ],
    "correctIndex": 1,
    "explanation": "Файлы в pages/api становятся API-эндпоинтами в Pages Router. Они отдаются под префиксом URL /api.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Какую сигнатуру использует обработчик API-маршрута Pages Router?",
    "options": [
      "(request) => Response.json(data)",
      "(params) => JSX",
      "(req, res) => void",
      "({ children }) => JSX"
    ],
    "correctIndex": 2,
    "explanation": "API-маршруты Pages Router экспортируют по умолчанию функцию, получающую req и res. Обработчик пишет ответ через res.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какой префикс URL используется файлами в pages/api?",
    "options": [
      "/public",
      "/app",
      "/server",
      "/api"
    ],
    "correctIndex": 3,
    "explanation": "Файл по адресу pages/api/hello.ts отдаётся по адресу /api/hello. Каталог pages/api даёт префикс /api.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какая директива помечает модуль как содержащий Server Actions?",
    "options": [
      "use server",
      "use client",
      "use cache",
      "use route"
    ],
    "correctIndex": 0,
    "explanation": "Директива use server помечает серверные функции, которые можно вызывать с клиента. Экспортируемые Server Actions должны быть асинхронными функциями.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Как Client Component App Router может вызвать Server Action?",
    "options": [
      "Импортировав fetch из next/server",
      "Импортировав серверное действие и вызвав его из обработчика события или формы",
      "Написав обработчик в pages/api",
      "Добавив runtime = \"edge\" в компонент"
    ],
    "correctIndex": 1,
    "explanation": "Server Action, экспортированный из модуля с use server, можно импортировать в Client Component. Его вызов запускает функцию на сервере.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Как Server Action прикрепляется к форме в App Router?",
    "options": [
      "Через обработчик onClick на элементе формы",
      "Через перенаправления в next.config.js",
      "Через свойство action формы",
      "Через Route Handler с именем action.ts"
    ],
    "correctIndex": 2,
    "explanation": "Передача Server Action в свойство action формы отправляет форму в эту серверную функцию. Для многих мутаций это избавляет от пользовательского API-эндпоинта.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какой HTTP-метод используется, когда форма вызывает Server Action?",
    "options": [
      "GET",
      "HEAD",
      "PUT",
      "POST"
    ],
    "correctIndex": 3,
    "explanation": "Отправки Server Action выполняются POST-запросами. Само действие при этом по-прежнему выполняется на сервере.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какой вызов ревалидации обычно используется после мутации Server Action?",
    "options": [
      "revalidatePath для затронутого пути",
      "usePathname на клиенте",
      "generateStaticParams в действии",
      "next/link с replace"
    ],
    "correctIndex": 0,
    "explanation": "После мутации данных Server Action может вызвать revalidatePath для затронутого маршрута. Это заставляет следующий запрос использовать свежие закэшированные данные.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Что означает прогрессивное улучшение для форм, использующих Server Actions?",
    "options": [
      "Форма всё ещё может отправить данные в Server Action до загрузки клиентского JavaScript",
      "Действие превращается в GET-запрос",
      "Форма может работать только при включённом JavaScript",
      "Действие выполняется только во время next build"
    ],
    "correctIndex": 1,
    "explanation": "Server Actions, используемые с action формы, поддерживают прогрессивное улучшение. Форма может отправиться ещё до завершения клиентской гидратации.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Какая ошибка возникает, если модуль use server экспортирует неасинхронную функцию?",
    "options": [
      "Next.js молча превращает её в Client Component",
      "Она автоматически становится Route Handler",
      "Next.js отклоняет её, потому что экспорты Server Action должны быть асинхронными",
      "Она кэшируется с профилем cacheLife по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Экспорты Server Action должны быть асинхронными функциями. Неасинхронный экспорт из модуля use server недопустим.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Что делает директива use cache в асинхронной функции Next.js?",
    "options": [
      "Она отключает весь серверный рендеринг",
      "Она превращает функцию в Route Handler",
      "Она принудительно выполняет клиентское перенаправление",
      "Она кэширует результат функции для повторного использования"
    ],
    "correctIndex": 3,
    "explanation": "При включённых Cache Components use cache сохраняет результат асинхронной функции или компонента. Позднейшие запросы могут переиспользовать этот закэшированный результат.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Что cacheLife предоставляет в закэшированных функциях Next.js?",
    "options": [
      "Именованный профиль времени жизни кэша, например hours или days",
      "Флаг замены записи в истории браузера",
      "Экспорт метода Route Handler",
      "Каталог вывода статического экспорта"
    ],
    "correctIndex": 0,
    "explanation": "cacheLife назначает закэшированной работе профиль времени жизни. Такие профили, как hours и days, описывают, как долго можно переиспользовать закэшированные данные.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какова цель cacheTag в закэшированных данных Next.js?",
    "options": [
      "Он меняет среду выполнения на edge",
      "Он помечает закэшированные данные, чтобы revalidateTag мог их инвалидировать",
      "Он создаёт динамический сегмент маршрута",
      "Он выполняет предзагрузку цели Link"
    ],
    "correctIndex": 1,
    "explanation": "cacheTag добавляет один или несколько тегов к закэшированным данным. Вызов revalidateTag с совпадающим тегом инвалидирует эти данные по требованию.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Что разрешает Incremental Static Regeneration делать приложению Next.js?",
    "options": [
      "Отключить всё кэширование",
      "Быстрее компилировать TypeScript",
      "Обновлять статически сгенерированные страницы после сборки через выбранный интервал",
      "Отдавать страницы только из кэша браузера"
    ],
    "correctIndex": 2,
    "explanation": "ISR в фоновом режиме перегенерирует отдельные статические страницы через настроенный интервал. Он сочетает статическую отдачу с периодически свежими данными.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Что generateStaticParams предоставляет для динамического сегмента?",
    "options": [
      "Список значений параметров для предрендеринга во время сборки",
      "Перенаправление для каждого неизвестного маршрута",
      "Экземпляр клиентского роутера",
      "Тег кэша для ответов fetch"
    ],
    "correctIndex": 3,
    "explanation": "generateStaticParams возвращает комбинации параметров, которые Next.js предрендерит для динамического маршрута. Он обычно используется со статической генерацией.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что означает dynamicParams = false для статически сгенерированного динамического маршрута?",
    "options": [
      "Неизвестные значения параметров возвращают 404",
      "Все возможные значения параметров рендерятся во время сборки",
      "Маршрут переключается на Edge Runtime",
      "Маршрут становится Server Action"
    ],
    "correctIndex": 0,
    "explanation": "При dynamicParams, установленном в false, разрешены только пути, возвращённые generateStaticParams. Другие значения параметров рендерят интерфейс not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "В чём разница между статическим и динамическим рендерингом в Next.js?",
    "options": [
      "Статический рендеринг выполняется только в Client Components, динамический — только в Server Components",
      "Статический рендеринг создаёт вывод до запросов, динамический выполняется во время запроса",
      "Статический рендеринг требует Route Handlers, динамический требует API-маршрутов",
      "Статический рендеринг отключает кэширование, динамический включает кэширование"
    ],
    "correctIndex": 1,
    "explanation": "Статический рендеринг генерирует вывод маршрутов до запросов, часто во время сборки или ревалидации. Динамический рендеринг вычисляет вывод для каждого запроса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Что меняет здесь prefetch={false}?\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\\n}",
    "options": [
      "Ссылка больше не выполняет переход",
      "Маршрут не предзагружается, но переход по клику по-прежнему работает",
      "Браузер выполняет полную перезагрузку при клике",
      "Маршрут возвращает 404"
    ],
    "correctIndex": 1,
    "explanation": "Значение false у prefetch отключает предзагрузку для этого компонента Link. Клиентская навигация по-прежнему происходит при клике на ссылку.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Что происходит при нажатии кнопки?\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function Go() {\\n  const router = useRouter();\\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\\n}",
    "options": [
      "Начинается клиентская навигация на /dashboard",
      "На /dashboard отправляется POST-запрос",
      "Страница перезагружается с сервера",
      "Вне формы ничего не происходит"
    ],
    "correctIndex": 0,
    "explanation": "Хук useRouter из next/navigation предоставляет метод push для клиентской навигации в App Router. Клик переходит на /dashboard без полной перезагрузки документа.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Какое влияние на историю оказывает этот обработчик клика?\\n\"use client\"\\nimport { useRouter } from \"next/navigation\";\\nexport default function LoginButton() {\\n  const router = useRouter();\\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\\n}",
    "options": [
      "Открывает /login в новой вкладке",
      "Предзагружает /login, но не переходит",
      "Заменяет текущую запись истории на /login",
      "Полностью очищает историю браузера"
    ],
    "correctIndex": 2,
    "explanation": "Метод router.replace выполняет переход, заменяя текущую запись истории. Предыдущая страница не добавляется как отдельная запись для кнопки «Назад».",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Что содержит pathname при посещении /team/alpha?\\n\"use client\"\\nimport { usePathname } from \"next/navigation\";\\nexport default function Crumb() {\\n  return <p>{usePathname()}</p>;\\n}",
    "options": [
      "/team",
      "alpha",
      "Относительный путь от макета",
      "/team/alpha"
    ],
    "correctIndex": 3,
    "explanation": "Хук usePathname возвращает текущий pathname URL. Для /team/alpha он возвращает полный путь /team/alpha.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Какой ответ выдаёт этот Server Component для неавторизованного пользователя?\\napp/dashboard/page.tsx\\nimport { redirect } from \"next/navigation\";\\nexport default function Page() {\\n  if (!isLoggedIn()) redirect(\"/login\");\\n  return <h1>Dashboard</h1>;\\n}",
    "options": [
      "Временный редирект-ответ 307 на /login",
      "HTML-страницу с Dashboard",
      "Ответ 200 с пустым телом",
      "Rewrite, сохраняющий /dashboard в URL"
    ],
    "correctIndex": 0,
    "explanation": "Функция redirect из next/navigation прекращает рендеринг и отправляет временный редирект-ответ. В Server Component статус равен 307.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-components"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Какой статус выдаёт этот серверный вызов?\\nimport { permanentRedirect } from \"next/navigation\";\\nexport default function Page() {\\n  permanentRedirect(\"/new-home\");\\n}",
    "options": [
      "200 OK",
      "308 Permanent Redirect",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 1,
    "explanation": "Функция permanentRedirect отправляет ответ HTTP 308. Она сообщает клиентам, что целевой адрес следует использовать постоянно.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Что получит запрос к /old при такой конфигурации?\\nnext.config.js\\nmodule.exports = {\\n  async rewrites() {\\n    return [{ source: \"/old\", destination: \"/new\" }];\\n  }\\n};",
    "options": [
      "Редирект 308 на /new",
      "Ответ 404",
      "Клиентскую навигацию на /new",
      "Содержимое /new при сохранении URL /old"
    ],
    "correctIndex": 3,
    "explanation": "Этот rewrite внутренне отображает /old на /new. Адресная строка браузера остаётся /old, а отдаётся содержимое целевого маршрута.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Где выполняется этот запрос данных?\\napp/posts/page.tsx\\nexport default async function Page() {\\n  const res = await fetch(\"https://api.example.com/posts\");\\n  const posts = await res.json();\\n  return <p>{posts.length}</p>;\\n}",
    "options": [
      "В браузере после гидратации",
      "В API-маршруте Pages Router",
      "В service worker",
      "На сервере, поскольку это Server Component"
    ],
    "correctIndex": 3,
    "explanation": "Без директивы use client страница App Router является Server Component. Её вызов fetch выполняется на сервере во время рендеринга.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Что устанавливает эта директива?\\napp/counter.tsx\\n\"use client\"\\nimport { useState } from \"react\";\\nexport default function Counter() {\\n  const [count, setCount] = useState(0);\\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\\n}",
    "options": [
      "Границу Client Component",
      "Route Handler для POST",
      "Маркер статического экспорта",
      "Постоянный редирект"
    ],
    "correctIndex": 0,
    "explanation": "Директива use client в начале модуля создаёт границу Client Component. Клиентский код в этом модуле разрешён внутри этой границы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Что происходит, когда рендерится этот Server Component?\\napp/page.tsx\\nexport default function Page() {\\n  return <Counter value={new Date()} />;\\n}\\napp/counter.tsx\\n\"use client\"\\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }",
    "options": [
      "Дата передаётся потоком как значение только для сервера",
      "Next.js отклоняет prop типа Date, поскольку props от сервера клиенту должны быть сериализуемыми",
      "Компонент становится Route Handler",
      "Клиент автоматически восстанавливает объект Date"
    ],
    "correctIndex": 1,
    "explanation": "Props, передаваемые от Server Component к Client Component, должны быть сериализуемыми. Экземпляр Date не является допустимым сериализуемым prop для этой границы.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Что делает cache: \"no-store\" в этом fetch?\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\\n  return res.json();\\n}",
    "options": [
      "Кэширует ответ навсегда",
      "Сохраняет ответ в localStorage",
      "Запрашивает свежие данные во время запроса без Data Cache",
      "Выполняется только во время next build"
    ],
    "correctIndex": 2,
    "explanation": "Значение no-store исключает запрос из Data Cache. Next.js запрашивает данные во время запроса, а не повторно использует кэшированный ответ.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Как обновляется этот кэшируемый fetch?\\nasync function getPosts() {\\n  const res = await fetch(\"https://api.example.com/posts\", {\\n    next: { revalidate: 60 }\\n  });\\n  return res.json();\\n}",
    "options": [
      "Он никогда не обновляется",
      "Он обновляется при каждом клике клиента",
      "Он выполняет редирект через 60 секунд",
      "Кэшированный ответ можно перегенерировать после интервала в 60 секунд"
    ],
    "correctIndex": 3,
    "explanation": "Опция next.revalidate включает кэширование по времени. Кэшированный ответ устаревает через 60 секунд и может быть обновлён.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "revalidation"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Что здесь делает revalidateTag?\\nasync function getPosts() {\\n  return fetch(\"https://api.example.com/posts\", {\\n    next: { tags: [\"posts\"] }\\n  });\\n}\\nexport async function refresh() { revalidateTag(\"posts\"); }",
    "options": [
      "Инвалидирует кэшированные данные fetch с тегом posts",
      "Удаляет маршрут posts",
      "Создаёт Server Action",
      "Принудительно использует Edge Runtime для страницы"
    ],
    "correctIndex": 0,
    "explanation": "Ответу fetch присвоен тег posts. Функция revalidateTag помечает соответствующие кэшированные данные как устаревшие, чтобы их можно было обновить.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Что происходит после выполнения этого Server Action?\\napp/actions.ts\\n\"use server\"\\nimport { revalidatePath } from \"next/cache\";\\nexport async function updatePost() {\\n  await savePost();\\n  revalidatePath(\"/blog\");\\n}",
    "options": [
      "Маршрут /blog удаляется",
      "Кэшированные данные для /blog инвалидируются для следующего запроса",
      "Браузер автоматически переходит на /blog",
      "Действие преобразуется в обработчик GET"
    ],
    "correctIndex": 1,
    "explanation": "Функция revalidatePath инвалидирует кэшированные данные для указанного пути. Следующий запрос к /blog сможет отрендериться с обновлёнными данными.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Как этот маршрут обновляется после деплоя?\\napp/products/page.tsx\\nexport const revalidate = 600;\\nexport default async function Page() {\\n  return <h1>Products</h1>;\\n}",
    "options": [
      "Каждый клик клиента запускает пересборку",
      "Маршрут никогда не кэшируется",
      "Страница остаётся статической, пока интервал в 600 секунд не позволит регенерацию",
      "Маршрут выполняется в Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурация сегмента revalidate включает временную статическую регенерацию. Вывод страницы можно перегенерировать после настроенного интервала.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Что происходит для /blog/unknown при такой конфигурации?\\napp/blog/[slug]/page.tsx\\nexport const dynamicParams = false;\\nexport async function generateStaticParams() {\\n  return [{ slug: \"known\" }];\\n}",
    "options": [
      "Он рендерится во время запроса с slug, равным unknown",
      "Он выполняет редирект на /blog",
      "Он использует Edge Runtime",
      "Он возвращает интерфейс not-found, поскольку параметр не был пре-рендерен"
    ],
    "correctIndex": 3,
    "explanation": "Значение false у dynamicParams отключает рендеринг для параметров вне generateStaticParams. Неизвестный slug отображает интерфейс not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Какие пути пре-рендерятся во время сборки?\\napp/blog/[slug]/page.tsx\\nexport async function generateStaticParams() {\\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\\n}",
    "options": [
      "/blog/alpha и /blog/beta",
      "Только /blog/index",
      "Каждый возможный slug",
      "Никакие пути до времени выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Функция generateStaticParams возвращает значения параметров для пре-рендеринга. Эти записи создают /blog/alpha и /blog/beta во время сборки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Что записывает next build при такой конфигурации?\\nnext.config.js\\nmodule.exports = {\\n  output: \"export\"\\n};",
    "options": [
      "Node.js-сервер в .next/standalone",
      "Статический сайт в каталог out",
      "Docker-образ",
      "Только source maps"
    ],
    "correctIndex": 1,
    "explanation": "Значение export у output создаёт статический HTML и ресурсы в каталоге out. Эти файлы можно отдавать с любого статического хостинга.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Что посетитель видит первым на этой странице?\\napp/page.tsx\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\\n}",
    "options": [
      "Ничего, пока Feed не завершится",
      "Ошибку, поскольку Suspense доступен только на сервере",
      "Сначала текст fallback, затем Feed, когда он будет готов",
      "Feed, отрендеренный дважды"
    ],
    "correctIndex": 2,
    "explanation": "Fallback компонента Suspense отправляется в начальной оболочке. Медленное содержимое передаётся потоком в границу, когда оно завершается.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Когда отображается этот интерфейс?\\napp/orders/loading.tsx\\nexport default function Loading() {\\n  return <p>Loading orders</p>;\\n}",
    "options": [
      "Только после сбоя запроса",
      "Только во время статического экспорта",
      "При каждом клике клиента где угодно в приложении",
      "Пока сегмент orders загружается, как fallback компонента Suspense"
    ],
    "correctIndex": 3,
    "explanation": "Файл loading.tsx создаёт границу Suspense для сегмента orders. Его интерфейс показывается, пока содержимое этого сегмента готовится.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Где выполняется этот обработчик?\\napp/api/edge/route.ts\\nexport const runtime = \"edge\";\\nexport async function GET() {\\n  return Response.json({ edge: true });\\n}",
    "options": [
      "В Edge Runtime",
      "По умолчанию в Node.js runtime",
      "Только во время сборки",
      "В браузере"
    ],
    "correctIndex": 0,
    "explanation": "Конфигурация сегмента runtime задана как edge. Это запускает Route Handler в Edge Runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Почему этот Edge Route Handler завершается с ошибкой?\\napp/api/edge/route.ts\\nexport const runtime = \"edge\";\\nimport fs from \"node:fs\";\\nexport async function GET() {\\n  return Response.json(fs.readdirSync(\".\"));\\n}",
    "options": [
      "GET не разрешён в Edge Runtime",
      "Модули, доступные только в Node.js, такие как node:fs, недоступны в Edge Runtime",
      "Response.json нельзя использовать с edge",
      "Route Handlers не могут экспортировать runtime"
    ],
    "correctIndex": 1,
    "explanation": "Edge Runtime не предоставляет API Node.js, такие как node:fs. Edge Route Handler должен использовать совместимые API.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Какой JSON-ответ возвращает GET /api/search?q=next?\\napp/api/search/route.ts\\nexport async function GET(request) {\\n  const q = request.nextUrl.searchParams.get(\"q\");\\n  return Response.json({ q });\\n}",
    "options": [
      "{ q: null }",
      "Ответ 404",
      "{ q: \"next\" }",
      "HTML-страницу, содержащую next"
    ],
    "correctIndex": 2,
    "explanation": "Выражение request.nextUrl.searchParams читает строку запроса. При q=next значение равно next, поэтому тело JSON содержит q со значением next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Что возвращает POST /api/echo с JSON-телом {\"ok\":true}?\\napp/api/echo/route.ts\\nexport async function POST(request) {\\n  const body = await request.json();\\n  return Response.json(body);\\n}",
    "options": [
      "Обычную текстовую строку",
      "Ответ 405 Method Not Allowed",
      "Пустой ответ 204",
      "То же JSON-тело"
    ],
    "correctIndex": 3,
    "explanation": "Экспорт POST обрабатывает запрос, а request.json разбирает тело JSON. Response.json отправляет разобранный объект обратно как JSON-ответ.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Какой запрос обрабатывает этот Route Handler?\\napp/api/item/route.ts\\nexport async function DELETE() {\\n  return Response.json({ deleted: true });\\n}",
    "options": [
      "DELETE /api/item",
      "GET /api/item",
      "POST /api/item",
      "PATCH /api/item"
    ],
    "correctIndex": 0,
    "explanation": "Имена методов Route Handler соответствуют заглавным HTTP-методам. Этот экспорт DELETE обрабатывает DELETE-запросы к /api/item.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Какой URL обслуживает этот API-обработчик Pages Router?\\npages/api/health.ts\\nexport default function handler(req, res) {\\n  res.status(200).json({ status: \"ok\" });\\n}",
    "options": [
      "/health",
      "/api/health",
      "/api/health.ts",
      "/pages/api/health"
    ],
    "correctIndex": 1,
    "explanation": "Файлы в pages/api доступны по префиксу /api без расширения файла. Этот обработчик обслуживает /api/health и возвращает JSON.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Что происходит при GET-запросе к этому API-маршруту?\\npages/api/only-post.ts\\nexport default function handler(req, res) {\\n  if (req.method !== \"POST\") {\\n    res.status(405).json({ error: \"Method not allowed\" });\\n    return;\\n  }\\n  res.status(200).json({ ok: true });\\n}",
    "options": [
      "Ответ 200 с ok true",
      "Ответ 404",
      "Ответ 405 с ошибкой",
      "Редирект на /api/only-post"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик проверяет req.method и отвечает статусом 405 для методов, отличных от POST. Поэтому GET-запрос возвращает JSON с ошибкой.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Что происходит после отправки этой формы?\\napp/page.tsx\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData);\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "Браузер отправляет данные в Route Handler по адресу /api/create",
      "Ничего не происходит, поскольку action требует строкового URL",
      "Происходит полная перезагрузка страницы на /",
      "Данные формы обрабатывает Server Action на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Server Action, переданный в action формы, получает FormData на сервере. Для этой мутации не нужен отдельный API-маршрут.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Что делает этот Server Action после сохранения?\\napp/actions.ts\\n\"use server\"\\nimport { redirect } from \"next/navigation\";\\nimport { revalidatePath } from \"next/cache\";\\nexport async function addTodo(formData) {\\n  await saveTodo(formData);\\n  revalidatePath(\"/todos\");\\n  redirect(\"/todos\");\\n}",
    "options": [
      "Инвалидирует кэшированные данные /todos и выполняет редирект на /todos",
      "Создаёт статический экспорт",
      "Только выполняет редирект, не касаясь кэшированных данных",
      "Выполняет редирект в браузере перед сохранением"
    ],
    "correctIndex": 0,
    "explanation": "Функция revalidatePath инвалидирует кэшированные данные для /todos после мутации. Затем redirect отправляет пользователя обратно на страницу списка дел.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "revalidation"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Где выполняется функция submit при вызове из клиентского кода?\\napp/actions.ts\\n\"use server\"\\nexport async function submit(value) {\\n  return await save(value);\\n}\\napp/button.tsx\\n\"use client\"\\nimport { submit } from \"../actions\";",
    "options": [
      "Только во время сборки",
      "На сервере",
      "В service worker",
      "Внутри браузерного бандла"
    ],
    "correctIndex": 1,
    "explanation": "Директива use server делает submit функцией Server Action. Импорт её в клиентский код создаёт вызов серверного выполнения.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Что этот Server Action читает из отправленной формы?\\napp/actions.ts\\n\"use server\"\\nexport async function create(formData) {\\n  const title = formData.get(\"title\");\\n  await save(title);\\n}",
    "options": [
      "Только заголовки запроса",
      "Текущий pathname",
      "Значение поля с именем title",
      "Всю строку запроса URL"
    ],
    "correctIndex": 2,
    "explanation": "Действие формы получает FormData. Выражение formData.get(\"title\") читает отправленное значение для входа с именем title.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Почему этот модуль недопустим?\\napp/actions.ts\\n\"use server\"\\nexport const version = 1;\\nexport async function save() {\\n  return true;\\n}",
    "options": [
      "Server Actions должны находиться в route.ts",
      "use server нельзя использовать с импортами",
      "Async-экспорты не разрешены в модуле use server",
      "Модуль use server не может экспортировать неасинхронную const"
    ],
    "correctIndex": 3,
    "explanation": "Экспорты из модуля use server должны быть асинхронными функциями. Неасинхронный экспорт version нарушает это правило.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Что происходит при включённых Cache Components?\\napp/lib/stats.ts\\nimport { cacheLife } from \"next/cache\";\\nexport async function getStats() {\\n  \"use cache\"\\n  cacheLife(\"days\");\\n  return db.query(\"SELECT * FROM stats\");\\n}",
    "options": [
      "Результат запроса кэшируется с профилем days",
      "Функция становится Server Action",
      "Всё кэширование отключается",
      "Функция выполняется только в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Директива use cache кэширует асинхронный результат, а cacheLife назначает ему профиль времени жизни days. Последующие вызывающие могут повторно использовать кэшированное значение.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Что инвалидирует revalidateTag(\"products\")?\\napp/lib/products.ts\\nimport { cacheTag } from \"next/cache\";\\nexport async function getProducts() {\\n  \"use cache\"\\n  cacheTag(\"products\");\\n  return db.query(\"SELECT * FROM products\"); }\\napp/actions.ts\\n\"use server\"\\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }",
    "options": [
      "Все Route Handlers в приложении",
      "Кэшированные данные с тегом products",
      "Только состояние клиентской навигации",
      "Файл макета /products"
    ],
    "correctIndex": 1,
    "explanation": "Функция cacheTag помечает кэшированный результат тегом products. Функция revalidateTag инвалидирует записи кэша с этим тегом.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Как Next.js обрабатывает этот ответ fetch?\nasync function getUser() {\n  const res = await fetch(\"https://api.example.com/user\", {\n    cache: \"force-cache\"\n  });\n  return res.json();\n}",
    "options": [
      "Всегда запрашивает заново при каждом запросе",
      "Сохраняет результат в localStorage",
      "Повторно использует кэшированный ответ fetch",
      "Преобразует запрос в редирект"
    ],
    "correctIndex": 2,
    "explanation": "Значение force-cache явно включает этот fetch в Data Cache. Последующие совпадающие запросы могут повторно использовать сохранённый ответ.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "При стандартном поведении fetch и без опций что происходит в этом Server Component?\\nasync function getData() {\\n  const res = await fetch(\"https://api.example.com/latest\");\\n  return res.json();\\n}",
    "options": [
      "Ответ кэшируется навсегда",
      "Запрос выполняется только в браузере",
      "Next.js автоматически создаёт статический маршрут",
      "Ответ запрашивается во время запроса, а не сохраняется в Data Cache"
    ],
    "correctIndex": 3,
    "explanation": "В стандартной модели fetch в Next.js fetch без опций кэширования не сохраняется в Data Cache. Явные опции, такие как force-cache или next.revalidate, включают кэширование.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Как обслуживается /catalog после первой генерации?\\napp/catalog/page.tsx\\nexport const revalidate = 300;\\nexport default function Page() {\\n  return <h1>Catalog</h1>;\\n}",
    "options": [
      "Он отдаётся из статического вывода, пока интервал в 300 секунд не позволит регенерацию",
      "Он рендерится только при каждом клике",
      "Он всегда обслуживается из Edge Runtime",
      "Он преобразуется в API-маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Экспорт revalidate настраивает регенерацию по времени. Страницу можно отдавать статически и обновлять после интервала.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Что этот Route Handler возвращает для /old?\\napp/old/route.ts\\nimport { NextResponse } from \"next/server\";\\nexport function GET(request) {\\n  return NextResponse.redirect(new URL(\"/home\", request.url));\\n}",
    "options": [
      "Рендерит /home, сохраняя /old в URL",
      "Редирект-ответ на /home",
      "Ответ 404",
      "JSON-тело с URL"
    ],
    "correctIndex": 1,
    "explanation": "NextResponse.redirect создаёт редирект-ответ с абсолютным URL. Браузер отправляется на /home.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Что получает запрос к /source от этого обработчика?\\napp/source/route.ts\\nimport { NextResponse } from \"next/server\";\\nexport function GET() {\\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\\n}",
    "options": [
      "Постоянный редирект на /destination",
      "Ответ 404",
      "Содержимое /destination при сохранении URL /source",
      "Обычный текстовый ответ"
    ],
    "correctIndex": 2,
    "explanation": "NextResponse.rewrite внутренне отдаёт другой маршрут. Адресная строка остаётся на исходном URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "На какой URL переходит этот Link?\\nimport Link from \"next/link\";\\nexport default function SearchLink() {\\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\\n}",
    "options": [
      "/search",
      "/search/pathname/query",
      "/search/next",
      "/search?q=next"
    ],
    "correctIndex": 3,
    "explanation": "Объект href компонента Link поддерживает поля pathname и query. Next.js строит URL /search?q=next для этого перехода.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Что меняет scroll={false} в этом Link?\\nimport Link from \"next/link\";\\nexport default function Nav() {\\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\\n}",
    "options": [
      "Навигация не прокручивает автоматически к началу",
      "Ссылку нельзя предзагружать",
      "Ссылка открывается в новой вкладке",
      "Браузер выполняет полную перезагрузку"
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию Link после навигации прокручивает к началу. Значение false у scroll сохраняет текущую позицию прокрутки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Что этот Client Component читает для /search?q=next?\\n\"use client\"\\nimport { useSearchParams } from \"next/navigation\";\\nexport default function Query() {\\n  return <p>{useSearchParams().get(\"q\")}</p>;\\n}",
    "options": [
      "Текущий pathname",
      "Значение запроса next",
      "Заголовки запроса",
      "Объект параметров маршрута"
    ],
    "correctIndex": 1,
    "explanation": "Хук useSearchParams читает строку запроса URL в Client Components App Router. При q=next он возвращает next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Почему здесь полезен default.tsx?\\napp/@modal/default.tsx\\nexport default function Default() {\\n  return null;\\n}\\napp/@modal/(.)photo/[id]/page.tsx\\nexport default function Photo() { return <dialog open>Photo</dialog>; }",
    "options": [
      "Он определяет корневой макет",
      "Он создаёт catch-all API-маршрут",
      "Он предоставляет запасной вариант для параллельного слота при жёсткой навигации",
      "Он принудительно выполняет редирект для каждого фото"
    ],
    "correctIndex": 2,
    "explanation": "Параллельным слотам маршрутов нужен default.tsx, поскольку Next.js не может восстановить состояние активного слота при полной загрузке страницы. Возврат null скрывает слот.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Какой пользовательский сценарий обеспечивает этот перехватывающий маршрут?\\napp/feed/(.)photo/[id]/page.tsx\\nexport default function PhotoModal() {\\n  return <dialog open>Photo</dialog>;\\n}",
    "options": [
      "Полную перезагрузку страницы при каждом клике по фото",
      "Route Handler, возвращающий JSON",
      "Статический экспорт без клиентских маршрутов",
      "Модальное окно поверх ленты при клиентской навигации, а прямой переход рендерит полную страницу"
    ],
    "correctIndex": 3,
    "explanation": "Соглашение (.) перехватывает маршрут того же уровня при клиентской навигации. Прямой переход по URL рендерит обычный маршрут полной страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "linking"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Что рендерит /blog/hello?\\napp/blog/[slug]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "<h1>hello</h1>",
      "<h1>[slug]</h1>",
      "<h1>undefined</h1>",
      "Страницу 404"
    ],
    "correctIndex": 0,
    "explanation": "Сегмент [slug] захватывает значение hello из URL. Ожидание params даёт slug со значением hello, поэтому заголовок рендерит hello.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "server-components"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Какие URL соответствуют этому файлу маршрута?\\napp/shop/[[...slug]]/page.tsx\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\\n}",
    "options": [
      "Только /shop/a/b",
      "И /shop, и /shop/a/b",
      "Только /shop",
      "Никакие URL, поскольку имя папки недопустимо"
    ],
    "correctIndex": 1,
    "explanation": "Необязательный catch-all сегмент соответствует базовому пути и любому числу следующих сегментов. Рендерятся и /shop, и /shop/a/b.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Какой URL обслуживает эту страницу?\\napp/(shop)/products/page.tsx\\nexport default function Products() {\\n  return <h1>Products</h1>;\\n}",
    "options": [
      "/(shop)/products",
      "/shop/products",
      "/products",
      "/products/shop"
    ],
    "correctIndex": 2,
    "explanation": "Группы маршрутов в скобках пропускаются в пути URL. Страница обслуживается по адресу /products.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Что здесь происходит, когда продукт отсутствует?\\napp/products/[id]/page.tsx\\nimport { notFound } from \"next/navigation\";\\nexport default function Page() {\\n  notFound();\\n}",
    "options": [
      "Страницу ошибки 500",
      "Пустую страницу со статусом 200",
      "Редирект на /products",
      "Ближайший интерфейс not-found со статусом 404"
    ],
    "correctIndex": 3,
    "explanation": "Функция notFound запускает интерфейс not-found для сегмента. Прямые запросы получают ответ 404.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Что делает POST /api/revalidate с телом {\"tag\":\"posts\"}?\\napp/api/revalidate/route.ts\\nimport { revalidateTag } from \"next/cache\";\\nexport async function POST(request) {\\n  const tag = (await request.json()).tag;\\n  revalidateTag(tag);\\n  return Response.json({ ok: true });\\n}",
    "options": [
      "Инвалидирует кэшированные данные с тегом posts и возвращает JSON",
      "Создаёт новый маршрут по адресу /posts",
      "Удаляет тело запроса",
      "Выполняет редирект на /api/posts"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик читает тег из тела JSON и вызывает revalidateTag. Совпадающие кэшированные данные инвалидируются, а обработчик возвращает JSON-ответ.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Как обрабатываются эти два fetch?\\napp/page.tsx\\nexport default async function Page() {\\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\\n  return <p>{cached.status} {fresh.status}</p>;\\n}",
    "options": [
      "Оба кэшируются навсегда",
      "Первый может повторно использовать кэшированные данные, второй запрашивает свежие во время запроса",
      "Оба пропускаются во время серверного рендеринга",
      "Первый выполняется в Edge Runtime, а второй в Node.js"
    ],
    "correctIndex": 1,
    "explanation": "Значение force-cache включает первый запрос в кэширование. Значение no-store исключает второй запрос, чтобы он запрашивал свежие данные во время запроса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Перед чем выполняется Next.js Proxy (ранее — middleware)?",
    "options": [
      "Он выполняется только после гидратации React в браузере",
      "Он выполняется до завершения запроса и до рендеринга маршрутов",
      "Он выполняется только во время next build и никогда при запросах",
      "Он выполняется только внутри Route Handlers"
    ],
    "correctIndex": 1,
    "explanation": "Next.js Proxy выполняется на сервере до завершения запроса и до рендеринга маршрутов. Он может выполнять редирект, rewrite или изменять заголовки запроса и ответа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Какая конвенция файла определяет код Next.js Proxy в корне проекта?",
    "options": [
      "proxy.ts или proxy.js",
      "app/proxy.ts",
      "pages/api/proxy.ts",
      "instrumentation.ts"
    ],
    "correctIndex": 0,
    "explanation": "Текущий Next.js использует proxy.ts или proxy.js в корне проекта либо внутри src, где применимо. Конвенция файла middleware устарела и переименована в proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Что даёт передача Server Action в атрибут action формы в Next.js?",
    "options": [
      "Преобразует форму в клиентский fetch только без серверного кода",
      "Принудительно выполняет полную перезагрузку страницы при каждой отправке",
      "Вызывает действие на сервере с FormData при отправке формы",
      "Отключает прогрессивное улучшение"
    ],
    "correctIndex": 2,
    "explanation": "React расширяет элемент form, чтобы Server Action Next.js можно было использовать как action. При отправке действие выполняется на сервере и получает FormData.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Какой аргумент Server Action автоматически получает при использовании как action формы в Next.js?",
    "options": [
      "Объект URL",
      "Объект Response",
      "Строку с путём маршрута",
      "Объект FormData"
    ],
    "correctIndex": 3,
    "explanation": "Действия форм Next.js автоматически получают FormData от отправленной формы. Действие может читать именованные поля методами FormData.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Какой API получает ошибки валидации Server Function как возвращаемое состояние в формах Next.js?",
    "options": [
      "API cookies",
      "useActionState с действием в качестве formAction",
      "API headers",
      "next/image с placeholder blur"
    ],
    "correctIndex": 1,
    "explanation": "Руководство Next.js по формам использует useActionState для отображения ошибок валидации, возвращаемых Server Function. Действие получает предыдущее состояние и данные формы.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "В Next.js где можно вызывать cookies().set?",
    "options": [
      "Только в Server Component во время рендеринга",
      "Только в Client Component после гидратации",
      "В Server Function или Route Handler",
      "Только в экспорте metadata"
    ],
    "correctIndex": 2,
    "explanation": "Next.js поддерживает запись исходящих cookie в Server Functions и Route Handlers. Server Components могут читать входящие cookie, но не могут устанавливать их во время рендеринга.",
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
    "question": "В Next.js что возвращает await cookies().get(\"theme\")?",
    "options": [
      "Объект с полями name и value для cookie",
      "Исходную строку заголовка Set-Cookie",
      "Объект Response",
      "Promise для полного хранилища cookie"
    ],
    "correctIndex": 0,
    "explanation": "Вызов с await возвращает хранилище cookie, а get возвращает объект с именем и значением cookie либо undefined, когда cookie отсутствует.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Какой объект Next.js headers() возвращает в Server Component?",
    "options": [
      "Изменяемый Map, способный устанавливать заголовки ответа",
      "Исходящий объект Response",
      "Хранилище cookie",
      "Объект для чтения Web Headers"
    ],
    "correctIndex": 3,
    "explanation": "В Next.js headers() возвращает объект Web Headers только для чтения для входящих заголовков запроса. Он не может устанавливать или удалять исходящие заголовки ответа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Какой эффект даёт вызов headers() на странице Next.js без Cache Components?",
    "options": [
      "Принудительный статический экспорт",
      "Перевод маршрута в динамический рендеринг",
      "Отключение потоковой передачи для всех маршрутов",
      "Кэширование заголовков навсегда"
    ],
    "correctIndex": 1,
    "explanation": "headers — это API времени запроса. Без Cache Components его использование на странице переводит маршрут в динамический рендеринг.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Какой экспорт определяет статическую metadata для страницы или макета Next.js?",
    "options": [
      "export default metadata = {...}",
      "export function getMetadata()",
      "export const metadata = {...}",
      "export const head = {}"
    ],
    "correctIndex": 2,
    "explanation": "Статическая metadata определяется экспортом объекта Metadata с именем metadata из макета или страницы Next.js. Динамическая metadata вместо этого использует generateMetadata.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "В metadata Next.js что предоставляет metadataBase?",
    "options": [
      "Базовый URL для относительных полей, таких как изображения Open Graph и canonical URL",
      "Домен, используемый для cookie",
      "Каталог для публичных ресурсов",
      "Загрузчик для next/script"
    ],
    "correctIndex": 0,
    "explanation": "metadataBase предоставляет базовый URL для URL-полей metadata в текущем сегменте и ниже. Это позволяет изображениям Open Graph и canonical URL использовать относительные пути.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Что next/image добавляет сверх элемента img в Next.js?",
    "options": [
      "CSS-сброс для всех изображений",
      "Клиентскую навигацию между изображениями",
      "Server Actions для загрузки изображений",
      "Изменение размера, современные форматы, ленивую загрузку и стабильность макета"
    ],
    "correctIndex": 3,
    "explanation": "Компонент Image в Next.js оптимизирует размер, отдаёт современные форматы, лениво загружает изображения и помогает предотвращать сдвиг макета.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Что требуется для использования удалённого URL как src в next/image с загрузчиком по умолчанию?",
    "options": [
      "Добавить изображение в app/not-found.tsx",
      "Настроить images.remotePatterns в next.config.js",
      "Задать strategy=\"lazyOnload\"",
      "Использовать metadataBase"
    ],
    "correctIndex": 1,
    "explanation": "Загрузчик изображений Next.js по умолчанию оптимизирует только удалённые хосты из белого списка. Удалённые URL должны соответствовать images.remotePatterns в next.config.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что next/font делает со шрифтами Google в Next.js?",
    "options": [
      "Они всегда загружаются с CDN Google во время выполнения",
      "Они работают только в Client Components",
      "Они размещаются самостоятельно во время сборки и убирают браузерные запросы к Google",
      "Они отключают предзагрузку шрифтов"
    ],
    "correctIndex": 2,
    "explanation": "next/font включает шрифты Google как статические ресурсы во время сборки. Браузер запрашивает их у источника деплоя вместо обращения к Google во время выполнения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Какая опция next/font открывает сгенерированную CSS-переменную для стилизации в Next.js?",
    "options": [
      "variable",
      "strategy",
      "remotePatterns",
      "priority"
    ],
    "correctIndex": 0,
    "explanation": "Опция variable возвращает сгенерированное имя CSS-переменной из next/font. Её можно применить к className макета или элемента.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Какова стратегия next/script по умолчанию в Next.js?",
    "options": [
      "beforeInteractive",
      "lazyOnload",
      "worker",
      "afterInteractive"
    ],
    "correctIndex": 3,
    "explanation": "Next.js по умолчанию загружает компоненты Script со стратегией afterInteractive. Это загружает скрипты рано, но после некоторой гидратации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Где должен размещаться next/script с beforeInteractive в App Router?",
    "options": [
      "В любом Client Component",
      "В корневом макете",
      "В Route Handler",
      "В файле not-found"
    ],
    "correctIndex": 1,
    "explanation": "В App Router скрипты beforeInteractive должны размещаться в корневом макете. Next.js встраивает их в начальный HTML для всего приложения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "В App Router Next.js куда обычно следует импортировать подлинно глобальный CSS?",
    "options": [
      "В файл middleware/proxy",
      "В next.config.js",
      "В корневой макет",
      "В Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Next.js рекомендует импортировать подлинно глобальные таблицы стилей в корневой макет, чтобы они применялись по всему приложению. Глобальные стили можно импортировать и в других местах, но таблицы стилей не удаляются при навигации.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Что даёт импорт файла .module.css в компонент App Router?",
    "options": [
      "Локально ограниченные имена классов через CSS Modules",
      "Глобальные стили, применяемые к каждому маршруту",
      "Автоматические утилиты Tailwind",
      "CSS-сброс, вставляемый в head"
    ],
    "correctIndex": 0,
    "explanation": "Файлы с окончанием .module.css обрабатываются в Next.js как CSS Modules. Они генерируют локально ограниченные имена классов во избежание коллизий.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Чем должен быть компонент app/dashboard/error.tsx в Next.js?",
    "options": [
      "Route Handler",
      "Модулем Server Action",
      "Файлом metadata",
      "Client Component"
    ],
    "correctIndex": 3,
    "explanation": "Файлы error.tsx в Next.js являются границами ошибок и должны быть Client Components. Они получают ошибку и функцию повторной попытки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Что делает функция повторной попытки в Next.js error.tsx?",
    "options": [
      "Выполняет редирект на главную страницу",
      "Пытается повторно отрендерить сбойный сегмент маршрута",
      "Очищает все cookie",
      "Пересобирает production-бандл"
    ],
    "correctIndex": 1,
    "explanation": "Функция повторной попытки в границе ошибок Next.js пытается восстановиться, повторно рендеря сбойный сегмент. Она не выполняет навигацию и не пересобирает приложение.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что создаёт app/feed/loading.tsx в Next.js?",
    "options": [
      "Страницу 404",
      "Глобальную границу ошибок",
      "Границу Suspense с интерфейсом мгновенной загрузки-заглушки",
      "Кэш статических ресурсов"
    ],
    "correctIndex": 2,
    "explanation": "Next.js оборачивает страницу и дочерние сегменты в границу Suspense с помощью loading.tsx. Его интерфейс показывается сразу, пока содержимое маршрута передаётся потоком.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Какой интерфейс остаётся интерактивным, пока новый сегмент маршрута загружается с loading.tsx?",
    "options": [
      "Общие макеты",
      "Route Handlers",
      "Файлы metadata",
      "Функции Proxy"
    ],
    "correctIndex": 0,
    "explanation": "Next.js сохраняет интерактивность общих макетов и делает навигацию прерываемой, пока для нового сегмента показывается интерфейс загрузки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Что делает вызов notFound() в сегменте маршрута Next.js?",
    "options": [
      "Он меняет только заголовок страницы",
      "Он выполняет редирект на страницу входа",
      "Он бросает необработанное исключение",
      "Он рендерит ближайший интерфейс not-found и отправляет 404 до начала потоковой передачи"
    ],
    "correctIndex": 3,
    "explanation": "Функция notFound запускает ближайший интерфейс not-found в Next.js. До начала потоковой передачи Next.js возвращает код состояния 404.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "В App Router Next.js какой файл обрабатывает несовпадающие URL для всего приложения?",
    "options": [
      "app/error.tsx",
      "app/not-found.tsx",
      "app/loading.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 1,
    "explanation": "Корневой app/not-found.tsx обрабатывает несовпадающие URL по всему приложению в App Router. Он также рендерится, когда notFound вызывается без более близкого файла.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какой инструмент тестирования Next.js рекомендован для сквозных тестов пользовательских сценариев в браузере?",
    "options": [
      "ESLint",
      "Компилятор TypeScript",
      "Playwright",
      "next/image"
    ],
    "correctIndex": 2,
    "explanation": "Руководство Next.js по тестированию перечисляет Playwright для сквозных тестов в браузерной среде. Cypress также перечислен для сквозных и компонентных тестов.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Какая команда запускает production-подобный сервер Next.js после next build для тестирования производительности?",
    "options": [
      "next start",
      "next dev",
      "next lint",
      "next export"
    ],
    "correctIndex": 0,
    "explanation": "После next build команда next start локально отдаёт production-сборку. Контрольный список для production рекомендует её перед измерением производительности.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Какая цель деплоя поддерживает все возможности Next.js при самостоятельном хостинге?",
    "options": [
      "Только статический экспорт",
      "Хостинг только в браузере",
      "CDN, отдающий только HTML-файлы",
      "Сервер Node.js"
    ],
    "correctIndex": 3,
    "explanation": "Сервер Node.js поддерживает все возможности Next.js. Деплой с Docker и проверенные адаптеры также поддерживают полный набор возможностей в зависимости от платформы.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Каково ограничение статического экспорта Next.js?",
    "options": [
      "Он не может отдавать CSS",
      "Он не поддерживает возможности, требующие сервера",
      "Он не может включать изображения",
      "Он отключает вывод HTML"
    ],
    "correctIndex": 1,
    "explanation": "Статический экспорт Next.js создаёт статические файлы, которые можно размещать на любом статическом веб-сервере. Он не поддерживает возможности, требующие сервера.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Какая оптимизация Next.js для production включена по умолчанию?",
    "options": [
      "Отключение всего кэширования",
      "Принудительные полные перезагрузки страниц",
      "Автоматическое разделение кода по сегментам маршрута",
      "Удаление metadata"
    ],
    "correctIndex": 2,
    "explanation": "Next.js автоматически разделяет код по сегментам маршрута и предзагружает ссылки. Server Components и пре-рендеринг также являются автоматическими оптимизациями.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Какой хук Next.js отправляет данные Core Web Vitals из Client Component?",
    "options": [
      "useReportWebVitals",
      "useRouter",
      "useSearchParams",
      "useFormStatus"
    ],
    "correctIndex": 0,
    "explanation": "useReportWebVitals — это хук Next.js для отправки метрик Core Web Vitals в аналитику. Его нужно использовать в Client Component.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "В кэшировании Next.js что делает revalidateTag?",
    "options": [
      "Устанавливает cookie ответа",
      "Минифицирует бандлы JavaScript",
      "Создаёт статический экспорт",
      "Инвалидирует кэшированные данные, связанные с тегом"
    ],
    "correctIndex": 3,
    "explanation": "Функция revalidateTag инвалидирует записи кэшированных данных, связанные с тегом кэша. Следующий запрос сможет затем запросить свежие данные.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Какая конвенция файла определяет API-эндпоинты в App Router Next.js?",
    "options": [
      "api.ts",
      "route.ts",
      "server.js",
      "middleware.ts"
    ],
    "correctIndex": 1,
    "explanation": "Route Handlers в App Router определяются в файлах route.js или route.ts. Они используют Web API Request и Response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Что директива use server отмечает в модуле Next.js?",
    "options": [
      "Хуки только для клиента",
      "Файлы глобального CSS",
      "Server Functions, которые можно вызывать из клиентского кода",
      "Файлы изображений metadata"
    ],
    "correctIndex": 2,
    "explanation": "Директива use server отмечает функции для выполнения на сервере. Next.js может открыть эти Server Functions для Client Components.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Какое поле next.config.js настраивает разрешённые имена удалённых хостов изображений в Next.js?",
    "options": [
      "images.remotePatterns",
      "image.domains",
      "fonts.remotePatterns",
      "scripts.allowedHosts"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns добавляет в белый список шаблоны удалённых URL для оптимизатора изображений Next.js. Шаблоны должны быть как можно более конкретными.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Что в проекте Next.js в первую очередь определяет каталог app?",
    "options": [
      "Только статические ресурсы",
      "Только тесты",
      "Переменные окружения",
      "Маршруты с использованием конвенций файлов"
    ],
    "correctIndex": 3,
    "explanation": "Каталог app в Next.js определяет маршруты и интерфейс с помощью специальных файлов, таких как page, layout, loading, error и route.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "В App Router какой специальный файл оборачивает вложенные маршруты общим интерфейсом в Next.js?",
    "options": [
      "loading.tsx",
      "layout.tsx",
      "route.ts",
      "global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "Файл layout.tsx определяет общий интерфейс для сегмента маршрута и его потомков. Макеты сохраняют состояние и остаются интерактивными во время навигации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Что делает папка с именем (marketing) в App Router Next.js?",
    "options": [
      "Динамический маршрут",
      "Catch-all маршрут",
      "Группу маршрутов, которая не появляется в URL",
      "Слот параллельного маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Скобки создают группу маршрутов в Next.js. Папка организует файлы, не добавляя своё имя в путь URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Что представляет app/products/[id]/page.tsx в Next.js?",
    "options": [
      "Динамический маршрут с доступным в params значением id",
      "Статический файл",
      "Catch-all маршрут",
      "Группу маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Квадратные скобки определяют динамический сегмент в App Router Next.js. Значение id доступно через prop params.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Какая конвенция Next.js соответствует нескольким сегментам пути, таким как /docs/a/b?",
    "options": [
      "[slug]",
      "(slug)",
      "@slug",
      "[...slug]"
    ],
    "correctIndex": 3,
    "explanation": "Catch-all сегмент использует [...slug] в Next.js. Он соответствует одному или нескольким сегментам пути ниже своего маршрута.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Что представляет папка @analytics в App Router Next.js?",
    "options": [
      "Группу маршрутов",
      "Слот параллельного маршрута",
      "Server Action",
      "Изображение metadata"
    ],
    "correctIndex": 1,
    "explanation": "Папка с префиксом @ определяет слот параллельного маршрута в Next.js. Слот передаётся как prop родительскому макету.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Какая конвенция файлов Next.js включает перехватывающие маршруты для навигации, похожей на модальные окна?",
    "options": [
      "@slot",
      "error.tsx",
      "Именование папок (..)",
      "loader.js"
    ],
    "correctIndex": 2,
    "explanation": "Перехватывающие маршруты используют именование сегментов, такое как (..), чтобы загрузить маршрут с другого уровня с сохранением текущего контекста, часто для модальных окон.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Где обычно находятся редиректы и rewrites для приложений Next.js?",
    "options": [
      "В next.config.js",
      "В app/error.tsx",
      "В app/loading.tsx",
      "В app/global.css"
    ],
    "correctIndex": 0,
    "explanation": "Редиректы и rewrites Next.js можно объявлять в next.config.js. Proxy также может обрабатывать логику маршрутизации во время запроса.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "В чём ключевое различие между Route Handlers App Router и API Routes Pages Router в Next.js?",
    "options": [
      "Route Handlers находятся в pages/api, а API Routes — в app/api",
      "Оба используют только helpers в стиле Node.js для запроса и ответа",
      "API Routes определяются файлами route.ts в каталоге app",
      "Route Handlers находятся в app и используют Web API Request и Response"
    ],
    "correctIndex": 3,
    "explanation": "Route Handlers App Router используют файлы route.ts и Web API Request и Response. API Routes Pages Router находятся в pages/api и используют helpers API-маршрутов Next.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Какая среда выполнения используется по умолчанию для Proxy в текущем Next.js?",
    "options": [
      "Только Edge runtime",
      "Node.js",
      "Главный поток браузера",
      "Только Deno deploy"
    ],
    "correctIndex": 1,
    "explanation": "Proxy текущего Next.js по умолчанию использует среду выполнения Node.js. Опция конфигурации runtime в файле Proxy не поддерживается.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "edge-runtime"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Что потоковая передача Next.js позволяет делать с loading.tsx и Suspense?",
    "options": [
      "Блокировать весь ответ, пока каждый компонент не завершится",
      "Отключать клиентскую навигацию",
      "Отправлять интерфейс частями по мере готовности данных",
      "Генерировать только JSON"
    ],
    "correctIndex": 2,
    "explanation": "Потоковая передача позволяет Next.js отправлять интерфейс частями по мере готовности данных. loading.tsx и Suspense предоставляют fallback для отложенного содержимого.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Какой префикс переменной окружения открывает значение для браузерного кода в Next.js?",
    "options": [
      "NEXT_PUBLIC_",
      "CLIENT_",
      "BROWSER_",
      "PUBLIC_"
    ],
    "correctIndex": 0,
    "explanation": "Next.js встраивает переменные с префиксом NEXT_PUBLIC_ в клиентский бандл. Секреты не должны использовать этот префикс.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Что плагин TypeScript для Next.js предоставляет для файлов App Router?",
    "options": [
      "Хостинг на сервере",
      "Оптимизацию изображений",
      "Загрузку скриптов",
      "Проверки типов и автодополнение для конвенций файлов и props Next.js"
    ],
    "correctIndex": 3,
    "explanation": "Встроенный плагин TypeScript улучшает поддержку в редакторе для конвенций файлов Next.js и props маршрутов. Он помогает рано выявлять ошибки конфигурации и типов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Какая команда запускает сервер разработки Next.js с Fast Refresh?",
    "options": [
      "next start",
      "next dev",
      "next build",
      "next export"
    ],
    "correctIndex": 1,
    "explanation": "Команда next dev запускает сервер разработки Next.js. Она предоставляет Fast Refresh и диагностику только для разработки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какой каталог содержит публичные статические ресурсы, отдаваемые из корневого URL в Next.js?",
    "options": [
      "app",
      "pages",
      "public",
      "lib"
    ],
    "correctIndex": 2,
    "explanation": "Файлы в каталоге public Next.js отдаются из базового URL. На них можно ссылаться путями, начинающимися со слэша.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Что происходит при запросе /dashboard?\\n// proxy.ts\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  return NextResponse.redirect(new URL(\"/login\", request.url));\\n}\\nexport const config = { matcher: \"/dashboard/:path*\" };",
    "options": [
      "Proxy не выполняется для путей /dashboard",
      "Ответ переписывается на /login без изменения URL",
      "Запрос перенаправляется на /login",
      "Сборка завершается с ошибкой, поскольку matchers не могут использовать строки"
    ],
    "correctIndex": 2,
    "explanation": "Matcher нацелен на /dashboard и его вложенные пути. Функция proxy возвращает редирект NextResponse, построенный из URL запроса.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Какие запросы нацелен этот matcher Proxy в Next.js?\\nexport const config = {\\n  matcher: \"/((?!api|_next/static|_next/image).*)\",\\n};",
    "options": [
      "Все пути, кроме api и путей статики Next.js или оптимизации изображений",
      "Только API-маршруты",
      "Только пути оптимизации изображений",
      "Никакие пути, поскольку regex matchers недопустимы"
    ],
    "correctIndex": 0,
    "explanation": "Отрицательный lookahead исключает пути api, _next/static и _next/image. Все остальные совпадающие пути запроса вызывают Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Что получает create при отправке этой формы Next.js?\\nasync function create(formData) {\\n  \"use server\";\\n  await save(formData.get(\"title\"));\\n}\\nexport default function Page() {\\n  return <form action={create}><input name=\"title\" /></form>;\\n}",
    "options": [
      "Объект NextRequest",
      "Строку URL",
      "Объект Response",
      "Объект FormData"
    ],
    "correctIndex": 3,
    "explanation": "Server Action, используемый как action формы, автоматически получает FormData. Действие читает поле title из этого объекта.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Почему в этой форме Next.js интерфейс ожидания вынесен в отдельный компонент?\\n\"use client\";\\nimport { useFormStatus } from \"react-dom\";\\nexport function Submit() {\\n  const { pending } = useFormStatus();\\n  return <button disabled={pending}>Save</button>;\\n}",
    "options": [
      "Server Actions нельзя использовать с формами",
      "useFormStatus читает статус ближайшей родительской формы",
      "Кнопка должна быть Server Component",
      "Состояние ожидания хранится в cookie"
    ],
    "correctIndex": 1,
    "explanation": "В руководстве Next.js по формам useFormStatus помещается в дочерний компонент, вложенный в форму. Он читает состояние ожидания этой родительской формы.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Какую сигнатуру должна иметь createUser для этой формы Next.js?\\n\"use client\";\\nimport { useActionState } from \"react\";\\nimport { createUser } from \"./actions\";\\nexport function Signup() {\\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\\n  return <form action={formAction}><p>{state.message}</p></form>;\\n}",
    "options": [
      "createUser(previousState, formData)",
      "createUser(request, response)",
      "createUser() без аргументов",
      "createUser(headers, cookies)"
    ],
    "correctIndex": 0,
    "explanation": "Когда Server Function передаётся в useActionState, она получает сначала предыдущее состояние, а вторым — FormData. Это позволяет ей возвращать сообщения валидации.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Что делает эта страница Next.js при посещении?\\nimport { cookies } from \"next/headers\";\\nexport default async function Page() {\\n  const theme = (await cookies()).get(\"theme\")?.value;\\n  return <p>{theme}</p>;\\n}",
    "options": [
      "Записывает cookie темы во время рендеринга",
      "Читает cookie из localStorage браузера",
      "Читает входящую cookie запроса во время запроса",
      "Создаёт статическую страницу во время сборки со значением cookie"
    ],
    "correctIndex": 2,
    "explanation": "Выражение await cookies читает cookie из входящего HTTP-запроса во время запроса. Затем значение доступно Server Component.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Где появляется заголовок Set-Cookie от этого кода Next.js?\\n\"use server\";\\nimport { cookies } from \"next/headers\";\\nexport async function login() {\\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\\n}",
    "options": [
      "В metadata, сгенерированной для маршрута",
      "В запросе оптимизации next/image",
      "В бандле JavaScript",
      "В ответе Server Action"
    ],
    "correctIndex": 3,
    "explanation": "cookies().set выполняется в Server Action, поэтому Next.js отправляет заголовок Set-Cookie в ответе этого действия. Cookie нельзя устанавливать во время рендеринга Server Component.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Что возвращает здесь h.get(\"x-region\")?\\nimport { headers } from \"next/headers\";\\nexport default async function Page() {\\n  const h = await headers();\\n  return <p>{h.get(\"x-region\")}</p>;\\n}",
    "options": [
      "Изменяемый установщик заголовка ответа",
      "Значение входящего заголовка запроса или null",
      "Ответ Route Handler",
      "Хранилище cookie"
    ],
    "correctIndex": 1,
    "explanation": "Функция headers возвращает объект Web Headers только для чтения для входящего запроса. Метод get возвращает значение заголовка строкой или null, когда заголовок отсутствует.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Как Server Component может прочитать значение, установленное здесь?\\nimport { NextResponse } from \"next/server\";\\nexport function proxy(request) {\\n  const h = new Headers(request.headers);\\n  h.set(\"x-user\", \"42\");\\n  return NextResponse.next({ request: { headers: h } });\\n}",
    "options": [
      "С помощью (await headers()).get(\"x-user\") в Server Component",
      "С помощью cookies().set(\"x-user\", \"42\") на странице",
      "С помощью metadataBase",
      "С помощью next/font"
    ],
    "correctIndex": 0,
    "explanation": "NextResponse.next с заголовками запроса делает изменённый заголовок доступным выше по цепочке. Затем Server Component может прочитать его с помощью headers().",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Какой заголовок рендерит дочерняя страница с title \"Blog\"?\\nexport const metadata = {\\n  title: { default: \"Acme\", template: \"%s | Acme\" },\\n};\\nexport default function Layout({ children }) { return children; }",
    "options": [
      "Acme",
      "Blog",
      "Blog | Acme",
      "Acme | Blog"
    ],
    "correctIndex": 2,
    "explanation": "title.template применяется к дочерним сегментам маршрутов, а %s заменяется заголовком дочерней страницы. Результат — Blog | Acme.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Какой заголовок генерируется для /posts/hello?\\nexport async function generateMetadata({ params }) {\\n  const { slug } = await params;\\n  return { title: slug.toUpperCase() };\\n}\\nexport default function Page() { return null; }",
    "options": [
      "posts/hello",
      "Hello",
      "Untitled",
      "HELLO"
    ],
    "correctIndex": 3,
    "explanation": "Динамический сегмент slug равен hello для /posts/hello. Функция generateMetadata ожидает params и возвращает значение в верхнем регистре как заголовок.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "dynamic-routes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Какой URL выдаётся для og:image?\\nexport const metadata = {\\n  metadataBase: new URL(\"https://acme.com\"),\\n  openGraph: { images: \"/og.png\" },\\n};",
    "options": [
      "/og.png",
      "https://acme.com/og.png",
      "https://og.png",
      "https://acme.com"
    ],
    "correctIndex": 1,
    "explanation": "metadataBase объединяется с относительным путём изображения Open Graph. Next.js выдаёт https://acme.com/og.png для og:image.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Какая ошибка возникает, если cdn.example.com не настроен?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\\n}",
    "options": [
      "Next.js отклоняет имя хоста, поскольку images.remotePatterns его не разрешает",
      "Изображение автоматически отдаётся без оптимизации",
      "Next.js обрабатывает его как локальное изображение",
      "Сборка завершается с ошибкой, поскольку alt должен быть пустым"
    ],
    "correctIndex": 0,
    "explanation": "Загрузчик изображений Next.js по умолчанию требует соответствия удалённых хостов images.remotePatterns. Хост, не входящий в список, отклоняется.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Почему родитель должен быть позиционирован в этом макете изображения Next.js?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\\n  </div>;\\n}",
    "options": [
      "fill отключает оптимизацию изображений",
      "fill преобразует изображение в CSS-фон",
      "fill абсолютно позиционирует изображение внутри родителя с заданным размером",
      "fill работает только с удалёнными изображениями"
    ],
    "correctIndex": 2,
    "explanation": "Свойство fill заставляет изображение Next.js абсолютно позиционироваться внутри родителя. Родителю нужны размер и контекст позиционирования для корректного макета.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Откуда браузер загружает файлы шрифтов в этом макете Next.js?\\nimport { Inter } from \"next/font/google\";\\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\\nexport default function Layout({ children }) {\\n  return <html className={inter.variable}><body>{children}</body></html>;\\n}",
    "options": [
      "Всегда с fonts.googleapis.com во время выполнения",
      "Из неоптимизированного встроенного скрипта",
      "Из папки public только как обычный CSS",
      "С источника деплоя, поскольку next/font размещает их самостоятельно"
    ],
    "correctIndex": 3,
    "explanation": "next/font/google скачивает и самостоятельно размещает файлы шрифтов во время сборки. Браузер запрашивает их с того же источника, что и задеплоенное приложение.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Что предоставляет здесь brand.className?\\nimport localFont from \"next/font/local\";\\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\\nexport default function Layout({ children }) {\\n  return <main className={brand.className}>{children}</main>;\\n}",
    "options": [
      "Путь к Route Handler",
      "Сгенерированный класс, применяющий оптимизированное начертание шрифта",
      "Объект CSS-модуля",
      "Заголовок metadata"
    ],
    "correctIndex": 1,
    "explanation": "next/font/local возвращает сгенерированный className, применяющий оптимизированное начертание шрифта и метрики. Применение его к элементу ограничивает шрифт этим поддеревом.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Когда загружается этот Script в Next.js?\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\\n}",
    "options": [
      "Во время простоя браузера после загрузки ресурсов страницы",
      "До любого кода Next.js",
      "Только после события клика",
      "Только во время серверного рендеринга"
    ],
    "correctIndex": 0,
    "explanation": "lazyOnload вставляет скрипт во время простоя браузера после загрузки ресурсов. Это предназначено для фоновых скриптов с низким приоритетом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Почему onLoad допустим на этой странице Next.js?\\n\"use client\";\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\\n}",
    "options": [
      "onLoad по умолчанию работает в Server Components",
      "onLoad работает со скриптами beforeInteractive",
      "Компонент является Client Component, а стратегия не beforeInteractive",
      "onLoad предназначен только для next/image"
    ],
    "correctIndex": 2,
    "explanation": "onLoad требует Client Component и не может использоваться с beforeInteractive. Эта страница помечена use client и использует стратегию afterInteractive по умолчанию.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Что такое styles.card в этом компоненте Next.js?\\nimport styles from \"./card.module.css\";\\nexport default function Card() {\\n  return <section className={styles.card}>Card</section>;\\n}",
    "options": [
      "Имя глобальной таблицы стилей",
      "Среда выполнения CSS-in-JS",
      "Пресет Tailwind",
      "Сгенерированное локально ограниченное имя класса"
    ],
    "correctIndex": 3,
    "explanation": "Next.js обрабатывает файлы .module.css как CSS Modules. styles.card — это сгенерированное имя класса, ограниченное этим модулем.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Каков эффект этого макета App Router?\\nimport \"./globals.css\";\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "Стили ограничены только компонентом макета",
      "Глобальные стили применяются к каждому маршруту под корневым макетом",
      "Таблица стилей обрабатывается как CSS Module",
      "Next.js пропускает CSS во время production-сборки"
    ],
    "correctIndex": 1,
    "explanation": "Импорт глобальной таблицы стилей в корневом макете применяет её к каждому маршруту под этим макетом. Это рекомендуемое место для подлинно глобального CSS.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Что делает этот файл Next.js при размещении в app/dashboard/error.tsx?\\n\"use client\";\\nexport default function Error({ error, retry }) {\\n  return <button onClick={() => retry()}>Retry</button>;\\n}",
    "options": [
      "Перехватывает необработанные ошибки у потомков сегмента dashboard и предлагает повтор",
      "Обрабатывает все ответы 404 для приложения",
      "Заменяет только корневой макет",
      "Выполняется перед каждым запросом как proxy"
    ],
    "correctIndex": 0,
    "explanation": "Файл error.tsx является границей ошибок Client Component для своего сегмента маршрута. Необработанные ошибки в дочерних компонентах рендерят его запасной интерфейс.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Почему этот global-error.tsx включает теги html и body?\\n\"use client\";\\nexport default function GlobalError({ retry }) {\\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\\n}",
    "options": [
      "Глобальные ошибки рендерятся как Route Handlers",
      "Next.js требует теги html только для CSS Modules",
      "Он заменяет корневой макет при ошибке корневого уровня",
      "Он требуется для генерации metadata"
    ],
    "correctIndex": 2,
    "explanation": "global-error.tsx заменяет корневой макет или шаблон при ошибке корневого уровня. Он должен определять собственные теги html и body.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Что предоставляет app/feed/loading.tsx с этим содержимым?\\nexport default function Loading() {\\n  return <p>Loading feed...</p>;\\n}",
    "options": [
      "Пользовательскую страницу 404 для feed",
      "Глобальную границу ошибок",
      "Ответ Route Handler",
      "Мгновенный запасной интерфейс, обёрнутый в границу Suspense"
    ],
    "correctIndex": 3,
    "explanation": "Next.js автоматически оборачивает страницу feed и её потомков в границу Suspense. Возвращаемый параграф является мгновенным запасным интерфейсом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Что происходит при первой навигации на /feed, когда существует app/feed/loading.tsx?\\nexport default async function Page() {\\n  const data = await fetchData();\\n  return <p>{data}</p>;\\n}",
    "options": [
      "Next.js ждёт все данные, прежде чем отправить любой HTML",
      "Ответ начинается со статуса 200 и сначала передаёт fallback потоком",
      "Маршрут всегда статически экспортируется",
      "Запрос перенаправляется на /loading"
    ],
    "correctIndex": 1,
    "explanation": "Fallback из loading.tsx запускает поток, поэтому ответ начинается со статуса 200. Содержимое страницы передаётся потоком и подставляется, когда будет готово.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Что рендерит /posts/old?\\nimport { notFound } from \"next/navigation\";\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  if (slug === \"old\") notFound();\\n  return <p>{slug}</p>;\\n}",
    "options": [
      "Ближайший интерфейс not-found с ответом 404 до начала потоковой передачи",
      "Компонент error.tsx по умолчанию",
      "Редирект на /posts",
      "Пустую страницу со статусом 200"
    ],
    "correctIndex": 0,
    "explanation": "Функция notFound прекращает рендеринг маршрута и рендерит ближайший интерфейс not-found. До начала потоковой передачи Next.js возвращает статус 404.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Какой файл обрабатывает URL, не соответствующий ни одному маршруту, когда включён globalNotFound?\\n// next.config.js\\nmodule.exports = { experimental: { globalNotFound: true } };\\n// app/global-not-found.tsx\\nexport default function GlobalNotFound() {\\n  return <html><body><h1>404</h1></body></html>;\\n}",
    "options": [
      "app/error.tsx",
      "app/loading.tsx",
      "app/global-not-found.tsx",
      "app/template.tsx"
    ],
    "correctIndex": 2,
    "explanation": "При включённой экспериментальной опции globalNotFound файл app/global-not-found.tsx обрабатывает несовпадающие маршруты. Он возвращает полный документ.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "next-config"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Что делает эта конфигурация тестирования Next.js?\\nimport { defineConfig } from \"@playwright/test\";\\nexport default defineConfig({\\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\\n  use: { baseURL: \"http://localhost:3000\" },\\n});",
    "options": [
      "Выполняет только next build",
      "Отключает всю клиентскую навигацию",
      "Настраивает image remotePatterns",
      "Запускает production-сервер для сквозных тестов Playwright"
    ],
    "correctIndex": 3,
    "explanation": "Команда webServer запускает собранное приложение Next.js перед выполнением Playwright. Затем baseURL нацелен на этот локальный production-сервер.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Что утверждает эта тестовая утилита Next.js?\\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);",
    "options": [
      "Что /test статически экспортируется",
      "Что Proxy не выполняется для /test с данной конфигурацией",
      "Что metadata передаётся потоком",
      "Что cookie зашифрованы"
    ],
    "correctIndex": 1,
    "explanation": "Функция unstable_doesMiddlewareMatch проверяет, будет ли Proxy выполняться для URL при данной конфигурации. Утверждение ожидает отсутствия совпадения для /test.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "middleware"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Какие команды здесь создают и обслуживают production-сборку Next.js?\\n{\\n  \"scripts\": {\\n    \"build\": \"next build\",\\n    \"start\": \"next start\"\\n  }\\n}",
    "options": [
      "npm run build, затем npm run start",
      "Только npm run dev",
      "npm run lint, затем npm run test",
      "Только next export"
    ],
    "correctIndex": 0,
    "explanation": "Скрипт build выполняет next build, а скрипт start обслуживает результат с помощью next start. Это стандартный сценарий деплоя на Node.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Что означает output export для деплоя?\\n// next.config.js\\nmodule.exports = { output: \"export\" };\\n// next build emits out/",
    "options": [
      "Требуется сервер Node.js для каждого маршрута",
      "Включает все серверные возможности Next.js",
      "Создаёт статические файлы, но отбрасывает возможности, требующие сервера",
      "Собирает только API-маршруты"
    ],
    "correctIndex": 2,
    "explanation": "output export создаёт статический каталог out для любого статического веб-сервера. Возможности, которым нужен сервер Next.js, не поддерживаются.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Для чего используется этот компонент Next.js?\\n\"use client\";\\nimport { useReportWebVitals } from \"next/web-vitals\";\\nexport function Vitals() {\\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\\n  return null;\\n}",
    "options": [
      "Предзагрузка маршрутов",
      "Установка cookie",
      "Генерация metadata",
      "Отправка метрик Core Web Vitals в аналитику"
    ],
    "correctIndex": 3,
    "explanation": "useReportWebVitals отправляет Core Web Vitals с клиента. Контрольный список для production рекомендует его для сбора полевых данных о производительности.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Что делает здесь priority на этом next/image?\\nimport Image from \"next/image\";\\nexport default function Page() {\\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\\n}",
    "options": [
      "Отключает оптимизацию для этого изображения",
      "Предзагружает изображение как ресурс с высоким приоритетом",
      "Делает изображение только лениво загружаемым",
      "Превращает изображение в фоновое изображение"
    ],
    "correctIndex": 1,
    "explanation": "priority говорит Next.js предзагрузить изображение вместо его ленивой загрузки. Это предназначено для важных изображений выше сгиба.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Как часто можно перегенерировать эту страницу Next.js?\\nexport const revalidate = 60;\\nexport default async function Page() {\\n  return <p>Items</p>;\\n}",
    "options": [
      "Не чаще одного раза в 60 секунд",
      "Только во время сборки и никогда снова",
      "При каждом запросе без кэширования",
      "Только когда меняются cookie"
    ],
    "correctIndex": 0,
    "explanation": "Интервал revalidate в 60 секунд позволяет перегенерировать страницу не чаще одного раза в 60 секунд. Первый запрос после этого окна запускает регенерацию.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Где этот обработчик Next.js должен размещаться, чтобы обслуживать /api/health?\\nimport { NextResponse } from \"next/server\";\\nexport async function GET() {\\n  return NextResponse.json({ ok: true });\\n}",
    "options": [
      "app/api/health/page.tsx",
      "pages/health.js",
      "app/api/health/route.ts",
      "app/health/route.js"
    ],
    "correctIndex": 2,
    "explanation": "Файл route.ts по адресу app/api/health/route.ts отображается на /api/health. Экспорт GET обрабатывает GET-запросы с помощью Web API Response.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Как клиентская форма вызывает это действие Next.js?\\n\"use server\";\\nexport async function updateName(formData) {\\n  await db.update(formData.get(\"name\"));\\n}",
    "options": [
      "Вызвав его внутри useEffect при монтировании",
      "Добавив его в metadata",
      "Поместив его в globals.css",
      "Передав импортированную функцию в action формы"
    ],
    "correctIndex": 3,
    "explanation": "Клиентская форма вызывает Server Action Next.js, передав импортированную функцию в свой prop action. Отправленные FormData передаются действию.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Какое значение будет открыто браузерному коду на этой странице Next.js?\\nexport default function Page() {\\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\\n}",
    "options": [
      "Только переменные окружения без префикса",
      "Переменную NEXT_PUBLIC_",
      "Только серверные секретные переменные",
      "Никакие переменные окружения"
    ],
    "correctIndex": 1,
    "explanation": "Next.js встраивает переменные NEXT_PUBLIC_ в браузерный бандл. Серверные секреты не должны использовать этот префикс.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Что включает этот next.config.js?\\nmodule.exports = {\\n  images: {\\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\\n  },\\n};",
    "options": [
      "Оптимизацию удалённых изображений с cdn.example.com с помощью next/image",
      "Загрузку шрифтов Google с этого хоста",
      "Разрешение скриптов с этого хоста",
      "Редирект всех запросов на этот хост"
    ],
    "correctIndex": 0,
    "explanation": "images.remotePatterns добавляет удалённый хост в белый список оптимизатора изображений Next.js. Совпадающие значения src затем можно использовать с next/image.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Почему этот корневой макет Next.js должен включать теги html и body?\\nexport default function RootLayout({ children }) {\\n  return <html><body>{children}</body></html>;\\n}",
    "options": [
      "Поскольку он является Client Component",
      "Поскольку он определяет Route Handler",
      "Поскольку корневой макет определяет оболочку документа для приложения",
      "Поскольку он включает CSS Modules"
    ],
    "correctIndex": 2,
    "explanation": "Корневой макет Next.js определяет оболочку документа для приложения. Он должен включать теги html и body.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Что рендерит app/blog/[slug]/page.tsx для /blog/hello?\\nexport default async function Page({ params }) {\\n  const { slug } = await params;\\n  return <h1>{slug}</h1>;\\n}",
    "options": [
      "Ошибку, поскольку params являются строками только в Pages Router",
      "Буквальный текст [slug]",
      "Страницу 404",
      "Элемент h1, содержащий hello"
    ],
    "correctIndex": 3,
    "explanation": "Значение динамического сегмента hello доступно как params.slug. Страница рендерит элемент h1 с этим значением.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Какой URL создаёт app/(marketing)/about/page.tsx?\\n// File path: app/(marketing)/about/page.tsx\\nexport default function Page() { return <p>About</p>; }",
    "options": [
      "/(marketing)/about",
      "/about",
      "/marketing/about",
      "/about/marketing"
    ],
    "correctIndex": 1,
    "explanation": "Папка в скобках является группой маршрутов и не вносит вклада в URL. Итоговый маршрут — /about.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Какой prop получает @analytics в этом макете Next.js?\\n// app/dashboard/@analytics/page.tsx\\nexport default function Analytics() { return <p>Analytics</p>; }\\n// app/dashboard/layout.tsx\\nexport default function Layout({ children, analytics }) { return children; }",
    "options": [
      "Prop analytics в макете dashboard",
      "Cookie с именем analytics",
      "Поле metadata",
      "Группу маршрутов с именем analytics"
    ],
    "correctIndex": 0,
    "explanation": "Слоты параллельных маршрутов передаются родительскому макету как props с именем папки без @. Слот @analytics становится analytics.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Что делает эта папка App Router Next.js?\\n// File path: app/feed/(..)photo/[id]/page.tsx\\nexport default function Page() { return <p>Modal photo</p>; }",
    "options": [
      "Создаёт группу маршрутов с именем photo",
      "Создаёт слот параллельного маршрута",
      "Перехватывает навигацию к соседнему маршруту photo из feed",
      "Отключает маршрутизацию для страниц photo"
    ],
    "correctIndex": 2,
    "explanation": "Сегмент (..) является соглашением перехватывающего маршрута. Он перехватывает навигацию к соседнему маршруту, чтобы интерфейс мог рендериться в текущем контексте.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Что делает эта конфигурация Next.js для /old?\\nmodule.exports = {\\n  async redirects() {\\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\\n  },\\n};",
    "options": [
      "Переписывает содержимое /new по адресу /old со статусом 200",
      "Возвращает 404",
      "Устанавливает только cookie",
      "Выполняет постоянный редирект на /new"
    ],
    "correctIndex": 3,
    "explanation": "Значение permanent true делает это постоянным редиректом в Next.js. Запросы к /old перенаправляются на /new.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Что означает revalidate 3600 на этой странице Next.js?\\nexport const revalidate = 3600;\\nexport default function Page() {\\n  return <p>Static content</p>;\\n}",
    "options": [
      "Страница рендерится при каждом запросе без кэша",
      "Статически сгенерированную страницу можно ревалидировать примерно каждый час",
      "Страница истекает после 3600 запросов",
      "Страница генерируется только в разработке"
    ],
    "correctIndex": 1,
    "explanation": "Конфигурация сегмента revalidate задаёт интервал регенерации по времени в секундах. 3600 секунд — это примерно один час.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Что передаёт потоком эта страница App Router?\\nimport { Suspense } from \"react\";\\nexport default function Page() {\\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\\n}",
    "options": [
      "Сначала HTML fallback, затем содержимое Followers, когда оно будет готово",
      "Только JSON",
      "Полностраничный редирект",
      "Ответ Server Action"
    ],
    "correctIndex": 0,
    "explanation": "Suspense позволяет App Router сначала передать потоком fallback, а затем заменить его содержимым асинхронного компонента, когда оно будет готово.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Что меняет эта конфигурация сегмента маршрута в Next.js?\\nexport const runtime = \"edge\";\\nexport default function Page() {\\n  return <p>Edge</p>;\\n}",
    "options": [
      "Она превращает страницу в статический ресурс",
      "Она отключает весь рендеринг",
      "Она выбирает Edge runtime для маршрута",
      "Она выполняет редирект на внешний edge CDN"
    ],
    "correctIndex": 2,
    "explanation": "Конфигурация сегмента runtime выбирает Edge runtime для маршрута Next.js. Затем маршрут выполняется в этой среде выполнения там, где она поддерживается.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Почему этот тестовый сценарий Next.js использует build и start?\\nnpm run build\\nnpm run start\\n// then run Playwright against http://localhost:3000",
    "options": [
      "Поскольку next start компилирует при каждом запросе",
      "Поскольку Playwright не может выполняться против localhost",
      "Поскольку next build создаёт только source maps",
      "Поскольку он тестирует production-сборку на production-подобном сервере"
    ],
    "correctIndex": 3,
    "explanation": "next build создаёт production-вывод, а next start локально отдаёт его. Выполнение сквозных тестов против этого сервера проверяет production-подобное поведение.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Какую возможность предоставляет эта настройка деплоя?\\n// package.json scripts\\n\"build\": \"next build\",\\n\"start\": \"next start\"\\n// provider runs npm run start",
    "options": [
      "Только хостинг статического HTML",
      "Сервер Node.js, поддерживающий все возможности Next.js",
      "Только API Routes в Pages Router",
      "Никакого серверного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "next build и next start — стандартные скрипты для деплоя Next.js на сервере Node.js. Эта цель поддерживает все возможности Next.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Что включает эта конфигурация Next.js?\\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\\n  enabled: process.env.ANALYZE === \"true\",\\n});\\nmodule.exports = withBundleAnalyzer({});",
    "options": [
      "Анализ бандла, когда ANALYZE равен true",
      "Автоматическую оптимизацию изображений",
      "Предзагрузку маршрутов",
      "CSS Modules"
    ],
    "correctIndex": 0,
    "explanation": "Контрольный список для production рекомендует @next/bundle-analyzer для проверки размера бандла JavaScript. Здесь он выполняется только когда ANALYZE равен true.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Какие оптимизации Next.js используются здесь?\\nimport Image from \"next/image\";\\nimport Script from \"next/script\";\\nexport default function Page() {\\n  return <>\\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\\n  </>;\\n}",
    "options": [
      "Только статический экспорт и клиентский CSS",
      "Только Server Actions и cookie",
      "Оптимизированные изображения и отложенные сторонние скрипты",
      "Только потоковая передача metadata и ISR"
    ],
    "correctIndex": 2,
    "explanation": "next/image оптимизирует изображение и предотвращает сдвиг макета. next/script со стратегией afterInteractive загружает скрипт после начала гидратации.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images",
      "scripts"
    ]
  }
];
