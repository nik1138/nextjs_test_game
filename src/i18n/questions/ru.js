// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
      "Только бандл сервера Node.js",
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
    "question": "Какие маршруты оборачивает этот макет?\napp/dashboard/layout.tsx\n\n```\nexport default function DashboardLayout({ children }) {\n  return <section><nav>Dashboard</nav>{children}</section>;\n}\n```",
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
    "question": "Что происходит с состоянием счётчика при навигации между /settings/profile и /settings/billing?\napp/settings/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [count, setCount] = useState(0);\n  return <div onClick={() => setCount(count + 1)}>{children}{count}</div>;\n}\n```",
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
    "question": "Что рендерится для URL /blog/hello?\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "Какие URL соответствуют этому файлу маршрута?\napp/shop/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"All\"}</p>;\n}\n```",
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
    "question": "Какой URL рендерит страницу ниже?\napp/(marketing)/about/page.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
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
    "question": "Как макет должен отрендерить слот @team?\napp/layout.tsx\n\n```\nexport default function Layout({ children, team, analytics }) {\n  return <main>{children}{team}{analytics}</main>;\n}\nПапки: app/@team/page.tsx, app/@analytics/page.tsx\n```",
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
    "question": "Что делает префикс (.) в папке маршрута ниже?\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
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
    "question": "Каков эффект этой конфигурации?\nnext.config.js\n\n```\nmodule.exports = {\n  basePath: \"/docs\"\n};\n```",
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
    "question": "Что включает эта настройка next.config.js?\nnext.config.js\n\n```\nconst nextConfig = {\n  reactStrictMode: true\n};\nexport default nextConfig;\n```",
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
    "question": "Какое значение доступно коду браузера на этой странице?\napp/page.tsx\n\n```\nexport default function Page() {\n  const secret = process.env.API_KEY;\n  const shown = process.env.NEXT_PUBLIC_ID;\n  return <p>{shown}</p>;\n}\n```",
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
    "question": "Что даёт эта настройка tsconfig.json в проекте Next.js?\n{\n\n```\n  \"compilerOptions\": {\n    \"baseUrl\": \".\",\n    \"paths\": { \"@/*\": [\"./*\"] }\n  }\n}\n```",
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
    "question": "Что происходит, когда эти два файла существуют в одном сегменте?\napp/page.tsx\n\n```\nexport default function Page() { return <h1>Home</h1>; }\napp/route.ts\nexport async function GET() { return Response.json({ ok: true }); }\n```",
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
    "question": "Какой URL отдаёт этот файл Pages Router?\npages/about.tsx\n\n```\nexport default function About() {\n  return <h1>About</h1>;\n}\n```",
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
    "question": "Какова роль этого файла Pages Router?\npages/_app.tsx\n\n```\nimport \"../styles/globals.css\";\nexport default function App({ Component, pageProps }) {\n  return <Component {...pageProps} />;\n}\n```",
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
    "question": "Что делает dev-скрипт в этом package.json?\n\n```\n{ \"scripts\": { \"dev\": \"next dev\", \"build\": \"next build\" } }\n```",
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
    "question": "Где должен лежать hero.png, чтобы быть доступным по адресу /hero.png?\nКорень проекта:\napp/\npages/\n\n```\npublic/\nnext.config.js\n```",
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
    "question": "Какой URL отдаёт этот файл App Router?\napp/page.tsx\n\n```\nexport default function Home() {\n  return <h1>Home</h1>;\n}\n```",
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
    "question": "Где выполняется этот компонент?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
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
    "question": "Что произойдёт, если убрать use client из этого файла?\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [n, setN] = useState(0);\n  return <button onClick={() => setN(n + 1)}>{n}</button>;\n}\n```",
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
    "question": "Что делает опция cache в этом вызове fetch?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/posts\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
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
    "question": "При включённых Cache Components, что делает эта функция?\napp/lib/data.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getUsers() {\n  \"use cache\"\n  cacheLife(\"hours\");\n  return db.query(\"SELECT * FROM users\");\n}\n```",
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
    "question": "Что делает этот Route Handler?\napp/api/revalidate/route.ts\n\n```\nimport { revalidatePath } from \"next/cache\";\nexport async function POST() {\n  revalidatePath(\"/blog\");\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "Что делает эта конфигурация сегмента маршрута?\napp/posts/page.tsx\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <h1>Latest posts</h1>;\n}\n```",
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
    "question": "Каков результат этой конфигурации?\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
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
    "question": "Что посетитель видит первым на этой странице?\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading list...</p>}><SlowList /></Suspense>;\n}\n```",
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
    "question": "Где выполняется этот Route Handler?\napp/api/hello/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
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
    "question": "Что возвращает GET /api/hello?\napp/api/hello/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "Какой URL обрабатывает этот файл API Pages Router?\npages/api/hello.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ name: \"Next.js\" });\n}\n```",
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
    "question": "Где выполняется функция submit при вызове из формы?\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(formData) {\n  await save(formData);\n}\n```",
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
    "question": "Что этот файл делает для совпадающих запросов?\nproxy.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\nexport const config = { matcher: \"/about/:path*\" };\n```",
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
    "question": "Что происходит при отправке этой формы?\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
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
    "question": "Что требуется, чтобы прочитать cookie в компоненте App Router?\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const token = (await cookies()).get(\"token\")?.value;\n  return <p>{token}</p>;\n}\n```",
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
    "question": "Что возвращает этот код?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-forwarded-for\")}</p>;\n}\n```",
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
    "question": "Что generateMetadata создаёт для /blog/hello?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug };\n}\n```",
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
    "question": "Почему здесь указаны width и height?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" width={800} height={600} alt=\"Hero\" />;\n}\n```",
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
    "question": "В чём преимущество этой настройки шрифта?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <body className={inter.className}>{children}</body>;\n}\n```",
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
    "question": "Когда загружается этот внешний скрипт?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"afterInteractive\" />;\n}\n```",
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
    "question": "Что делает этот импорт в корневом макете?\napp/layout.tsx\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "Какова цель этого файла?\napp/error.tsx\n\n```\n\"use client\"\nexport default function Error({ reset }) {\n  return <button onClick={reset}>Try again</button>;\n}\n```",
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
    "question": "Когда показывается интерфейс ниже?\napp/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading data...</p>;\n}\n```",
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
    "question": "Что делает этот вызов?\napp/posts/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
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
    "question": "Что происходит при нажатии этой кнопки?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Button() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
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
    "question": "Что здесь меняет свойство replace?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/about\" replace>About</Link>;\n}\n```",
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
    "question": "Что происходит для запроса на /old при этой конфигурации?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  }\n};\n```",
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
    "question": "Что делает этот экспорт страницы?\napp/page.tsx\n\n```\nexport const dynamic = \"force-dynamic\";\nexport default function Page() {\n  return <p>{Date.now()}</p>;\n}\n```",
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
    "question": "Что требует и делает скрипт start?\n\n```\n{ \"scripts\": { \"build\": \"next build\", \"start\": \"next start\" } }\n```",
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
    "question": "Каков эффект этой конфигурации?\nnext.config.js\n\n```\nmodule.exports = {\n  poweredByHeader: false\n};\n```",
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
    "question": "Почему default.tsx полезен здесь?\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\nПапка слота: app/@modal/(.)photo/[id]/page.tsx\n```",
    "options": [
      "Он определяет корневой макет для всех маршрутов",
      "Он предоставляет запасной вариант для слота при полной загрузке страницы (hard navigation)",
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
    "question": "Какие пути генерируются во время сборки этим файлом?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"a\" }, { slug: \"b\" }];\n}\nexport default function Page() { return <p>Post</p>; }\n```",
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
    "question": "Переписывание указано в массиве beforeFiles, возвращаемом функцией rewrites() в next.config. Когда оно применяется?",
    "options": [
      "После сопоставления динамических маршрутов",
      "До проверки страниц, публичных файлов и других маршрутов файловой системы",
      "Только во время сборки",
      "Только когда целевой адрес является внешним URL"
    ],
    "correctIndex": 1,
    "explanation": "Переписывания beforeFiles применяются до проверки страниц и публичных файлов из файловой системы, поэтому они могут переопределить страницу, которая в противном случае совпала бы. Переписывания afterFiles выполняются после этого, а fallback — только после динамических маршрутов.",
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
    "question": "Server Component нужно интерактивное состояние браузера (например, отслеживать положение мыши). Что должно измениться?",
    "options": [
      "Добавить useState прямо в Server Component",
      "Вынести интерактивную часть в Client Component (с пометкой \"use client\") и передавать ему данные через props",
      "Читать window.innerWidth во время рендеринга",
      "Ничего — Server Components уже выполняются в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Хуки (useState, useEffect) и браузерные API доступны только в Client Components. Интерактивная часть выделяется в компонент с директивой \"use client\", а Server Component продолжает получать данные и передаёт ему простые сериализуемые props.",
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
    "question": "Какое ограничение действует для Route Handler, работающего в Edge Runtime?",
    "options": [
      "Он не может экспортировать конфигурацию сегмента маршрута",
      "Он выполняется в V8 isolate без полного набора API Node.js, например без модуля fs",
      "Он не может использовать fetch",
      "Он не может быть динамическим маршрутом"
    ],
    "correctIndex": 1,
    "explanation": "Edge Runtime — это V8 isolate с подмножеством стандартных веб-API; встроенные модули Node.js, такие как fs, недоступны. Если обработчику они нужны, ему следует оставить среду выполнения Node.js по умолчанию — именно экспорт runtime = \"edge\" переводит обработчик на Edge.",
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
    "question": "Как статически сгенерированную ISR-страницу можно перегенерировать по запросу, не дожидаясь интервала ревалидации?",
    "options": [
      "Вызвать revalidatePath или revalidateTag из серверного кода (например, в Server Action или Route Handler)",
      "Перезапустить сервер разработки",
      "Добавить директиву \"use client\" на страницу",
      "Отключить кэш для всего приложения"
    ],
    "correctIndex": 0,
    "explanation": "revalidatePath(path) сбрасывает кэш конкретной страницы, а revalidateTag(tag) — страниц, использующих этот тег fetch. После этого следующий запрос сразу перегенерирует содержимое, а не ждёт интервал по времени.",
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
    "question": "Что меняет здесь prefetch={false}?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" prefetch={false}>Reports</Link>;\n}\n```",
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
    "question": "Что происходит при нажатии кнопки?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Go() {\n  const router = useRouter();\n  return <button onClick={() => router.push(\"/dashboard\")}>Go</button>;\n}\n```",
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
    "question": "Какое влияние на историю оказывает этот обработчик клика?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function LoginButton() {\n  const router = useRouter();\n  return <button onClick={() => router.replace(\"/login\")}>Login</button>;\n}\n```",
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
    "question": "Что содержит pathname при посещении /team/alpha?\n\n```\n\"use client\"\nimport { usePathname } from \"next/navigation\";\nexport default function Crumb() {\n  return <p>{usePathname()}</p>;\n}\n```",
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
    "question": "Какой ответ выдаёт этот Server Component для неавторизованного пользователя?\napp/dashboard/page.tsx\n\n```\nimport { redirect } from \"next/navigation\";\nexport default function Page() {\n  if (!isLoggedIn()) redirect(\"/login\");\n  return <h1>Dashboard</h1>;\n}\n```",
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
    "question": "Какой статус выдаёт этот серверный вызов?\n\n```\nimport { permanentRedirect } from \"next/navigation\";\nexport default function Page() {\n  permanentRedirect(\"/new-home\");\n}\n```",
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
    "question": "Что получит запрос к /old при такой конфигурации?\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/old\", destination: \"/new\" }];\n  }\n};\n```",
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
    "question": "Где выполняется этот запрос данных?\napp/posts/page.tsx\n\n```\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/posts\");\n  const posts = await res.json();\n  return <p>{posts.length}</p>;\n}\n```",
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
    "question": "Что устанавливает эта директива?\napp/counter.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```",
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
    "question": "Что происходит, когда рендерится этот Server Component?\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Counter value={new Date()} />;\n}\napp/counter.tsx\n\"use client\"\nexport default function Counter({ value }) { return <p>{String(value)}</p>; }\n```",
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
    "question": "Что делает cache: \"no-store\" в этом fetch?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/stats\", { cache: \"no-store\" });\n  return res.json();\n}\n```",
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
    "question": "Как обновляется этот кэшируемый fetch?\n\n```\nasync function getPosts() {\n  const res = await fetch(\"https://api.example.com/posts\", {\n    next: { revalidate: 60 }\n  });\n  return res.json();\n}\n```",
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
    "question": "Что здесь делает revalidateTag?\n\n```\nasync function getPosts() {\n  return fetch(\"https://api.example.com/posts\", {\n    next: { tags: [\"posts\"] }\n  });\n}\nexport async function refresh() { revalidateTag(\"posts\"); }\n```",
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
    "question": "Что происходит после выполнения этого Server Action?\napp/actions.ts\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updatePost() {\n  await savePost();\n  revalidatePath(\"/blog\");\n}\n```",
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
    "question": "Как этот маршрут обновляется после деплоя?\napp/products/page.tsx\n\n```\nexport const revalidate = 600;\nexport default async function Page() {\n  return <h1>Products</h1>;\n}\n```",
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
    "question": "Что происходит для /blog/unknown при такой конфигурации?\napp/blog/[slug]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ slug: \"known\" }];\n}\n```",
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
    "question": "Какие пути пре-рендерятся во время сборки?\napp/blog/[slug]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ slug: \"alpha\" }, { slug: \"beta\" }];\n}\n```",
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
    "question": "Что записывает next build при такой конфигурации?\nnext.config.js\n\n```\nmodule.exports = {\n  output: \"export\"\n};\n```",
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
    "question": "Что посетитель видит первым на этой странице?\napp/page.tsx\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading feed</p>}><Feed /></Suspense>;\n}\n```",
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
    "question": "Когда отображается этот интерфейс?\napp/orders/loading.tsx\n\n```\nexport default function Loading() {\n  return <p>Loading orders</p>;\n}\n```",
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
    "question": "Где выполняется этот обработчик?\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET() {\n  return Response.json({ edge: true });\n}\n```",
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
    "question": "Почему этот Edge Route Handler завершается с ошибкой?\napp/api/edge/route.ts\n\n```\nexport const runtime = \"edge\";\nimport fs from \"node:fs\";\nexport async function GET() {\n  return Response.json(fs.readdirSync(\".\"));\n}\n```",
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
    "question": "Какой JSON-ответ возвращает GET /api/search?q=next?\napp/api/search/route.ts\n\n```\nexport async function GET(request) {\n  const q = request.nextUrl.searchParams.get(\"q\");\n  return Response.json({ q });\n}\n```",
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
    "question": "Что возвращает POST /api/echo с JSON-телом {\"ok\":true}?\napp/api/echo/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json(body);\n}\n```",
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
    "question": "Какой запрос обрабатывает этот Route Handler?\napp/api/item/route.ts\n\n```\nexport async function DELETE() {\n  return Response.json({ deleted: true });\n}\n```",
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
    "question": "Какой URL обслуживает этот API-обработчик Pages Router?\npages/api/health.ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ status: \"ok\" });\n}\n```",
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
    "question": "Что происходит при GET-запросе к этому API-маршруту?\npages/api/only-post.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"POST\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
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
    "question": "Что происходит при отправке этой формы?\napp/page.tsx\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData);\n  redirect(\"/posts\");\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" required /></form>;\n}\n```",
    "options": [
      "Данные сохраняются, и браузер перенаправляется на /posts",
      "Форма отправляется в Route Handler по адресу /api/create",
      "Ничего не происходит — redirect() роняет сервер необработанной ошибкой",
      "Браузер перезагружает текущую страницу"
    ],
    "correctIndex": 0,
    "explanation": "redirect() выбрасывает специальный управляющий сигнал NEXT_REDIRECT, который Next.js перехватывает, чтобы отправить клиента на /posts после завершения сохранения. Это ожидаемое управляющее поведение, а не сбой сервера (и его нельзя оборачивать в try/catch, который поглотит сигнал).",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Что делает этот Server Action после сохранения?\napp/actions.ts\n\n```\n\"use server\"\nimport { redirect } from \"next/navigation\";\nimport { revalidatePath } from \"next/cache\";\nexport async function addTodo(formData) {\n  await saveTodo(formData);\n  revalidatePath(\"/todos\");\n  redirect(\"/todos\");\n}\n```",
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
    "question": "Где выполняется функция submit при вызове из клиентского кода?\napp/actions.ts\n\n```\n\"use server\"\nexport async function submit(value) {\n  return await save(value);\n}\napp/button.tsx\n\"use client\"\nimport { submit } from \"../actions\";\n```",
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
    "question": "Что этот Server Action читает из отправленной формы?\napp/actions.ts\n\n```\n\"use server\"\nexport async function create(formData) {\n  const title = formData.get(\"title\");\n  await save(title);\n}\n```",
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
    "question": "Почему этот модуль недопустим?\napp/actions.ts\n\n```\n\"use server\"\nexport const version = 1;\nexport async function save() {\n  return true;\n}\n```",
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
    "question": "Что происходит при включённых Cache Components?\napp/lib/stats.ts\n\n```\nimport { cacheLife } from \"next/cache\";\nexport async function getStats() {\n  \"use cache\"\n  cacheLife(\"days\");\n  return db.query(\"SELECT * FROM stats\");\n}\n```",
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
    "question": "Что инвалидирует revalidateTag(\"products\")?\napp/lib/products.ts\n\n```\nimport { cacheTag } from \"next/cache\";\nexport async function getProducts() {\n  \"use cache\"\n  cacheTag(\"products\");\n  return db.query(\"SELECT * FROM products\"); }\napp/actions.ts\n\"use server\"\nimport { revalidateTag } from \"next/cache\"; export async function refresh() { revalidateTag(\"products\"); }\n```",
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
    "question": "Как Next.js обрабатывает этот ответ fetch?\n\n```\nasync function getUser() {\n  const res = await fetch(\"https://api.example.com/user\", {\n    cache: \"force-cache\"\n  });\n  return res.json();\n}\n```",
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
    "question": "При стандартном поведении fetch и без опций что происходит в этом Server Component?\n\n```\nasync function getData() {\n  const res = await fetch(\"https://api.example.com/latest\");\n  return res.json();\n}\n```",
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
    "question": "Как обслуживается /catalog после первой генерации?\napp/catalog/page.tsx\n\n```\nexport const revalidate = 300;\nexport default function Page() {\n  return <h1>Catalog</h1>;\n}\n```",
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
    "question": "Что этот Route Handler возвращает для /old?\napp/old/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET(request) {\n  return NextResponse.redirect(new URL(\"/home\", request.url));\n}\n```",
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
    "question": "Что получает запрос к /source от этого обработчика?\napp/source/route.ts\n\n```\nimport { NextResponse } from \"next/server\";\nexport function GET() {\n  return NextResponse.rewrite(new URL(\"/destination\", \"https://example.com\"));\n}\n```",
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
    "question": "На какой URL переходит этот Link?\n\n```\nimport Link from \"next/link\";\nexport default function SearchLink() {\n  return <Link href={{ pathname: \"/search\", query: { q: \"next\" } }}>Search</Link>;\n}\n```",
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
    "question": "Что меняет scroll={false} в этом Link?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/reports\" scroll={false}>Reports</Link>;\n}\n```",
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
    "question": "Что этот Client Component читает для /search?q=next?\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Query() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n```",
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
    "question": "Почему здесь полезен default.tsx?\napp/@modal/default.tsx\n\n```\nexport default function Default() {\n  return null;\n}\napp/@modal/(.)photo/[id]/page.tsx\nexport default function Photo() { return <dialog open>Photo</dialog>; }\n```",
    "options": [
      "Он определяет корневой макет",
      "Он создаёт catch-all API-маршрут",
      "Он предоставляет запасной вариант для параллельного слота при полной загрузке страницы (hard navigation)",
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
    "question": "Какой пользовательский сценарий обеспечивает этот перехватывающий маршрут?\napp/feed/(.)photo/[id]/page.tsx\n\n```\nexport default function PhotoModal() {\n  return <dialog open>Photo</dialog>;\n}\n```",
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
    "question": "Что рендерит /blog/hello?\napp/blog/[slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "Какие URL охватывает этот обязательный catch-all маршрут и что такое params.slug для одного только /shop?\napp/shop/[...slug]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug.join(\"/\")}</p>;\n}\n```",
    "options": [
      "Только /shop, при этом slug равен undefined",
      "/shop/a/b, но не /shop один, поскольку требуется хотя бы один сегмент",
      "Любой URL, включая /shop, при этом slug — пустой массив",
      "Никакие URL: [...slug] недопустим"
    ],
    "correctIndex": 1,
    "explanation": "Обязательный catch-all [...slug] требует хотя бы один сегмент, поэтому один только /shop этому маршруту не соответствует. Для /shop/a/b значение slug — массив [\"a\", \"b\"].",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Какой URL обслуживает эту страницу?\napp/(shop)/products/page.tsx\n\n```\nexport default function Products() {\n  return <h1>Products</h1>;\n}\n```",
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
    "question": "Что здесь происходит, когда продукт отсутствует?\napp/products/[id]/page.tsx\n\n```\nimport { notFound } from \"next/navigation\";\nexport default function Page() {\n  notFound();\n}\n```",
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
    "question": "Что делает POST /api/revalidate с телом {\"tag\":\"posts\"}?\napp/api/revalidate/route.ts\n\n```\nimport { revalidateTag } from \"next/cache\";\nexport async function POST(request) {\n  const tag = (await request.json()).tag;\n  revalidateTag(tag);\n  return Response.json({ ok: true });\n}\n```",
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
    "question": "Как обрабатываются эти два fetch?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const cached = await fetch(\"https://api.example.com/a\", { cache: \"force-cache\" });\n  const fresh = await fetch(\"https://api.example.com/b\", { cache: \"no-store\" });\n  return <p>{cached.status} {fresh.status}</p>;\n}\n```",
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
      "Объект Web Headers только для чтения"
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
    "question": "Что происходит при запросе /dashboard?\n\n```\n// proxy.ts\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  return NextResponse.redirect(new URL(\"/login\", request.url));\n}\nexport const config = { matcher: \"/dashboard/:path*\" };\n```",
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
    "question": "На какие запросы нацелен этот matcher Proxy в Next.js?",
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
    "question": "Что получает create при отправке этой формы Next.js?\n\n```\nasync function create(formData) {\n  \"use server\";\n  await save(formData.get(\"title\"));\n}\nexport default function Page() {\n  return <form action={create}><input name=\"title\" /></form>;\n}\n```",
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
    "question": "Почему в этой форме Next.js интерфейс ожидания вынесен в отдельный компонент?\n\n```\n\"use client\";\nimport { useFormStatus } from \"react-dom\";\nexport function Submit() {\n  const { pending } = useFormStatus();\n  return <button disabled={pending}>Save</button>;\n}\n```",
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
    "question": "Какую сигнатуру должна иметь createUser для этой формы Next.js?\n\n```\n\"use client\";\nimport { useActionState } from \"react\";\nimport { createUser } from \"./actions\";\nexport function Signup() {\n  const [state, formAction] = useActionState(createUser, { message: \"\" });\n  return <form action={formAction}><p>{state.message}</p></form>;\n}\n```",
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
    "question": "Что делает эта страница Next.js при посещении?\n\n```\nimport { cookies } from \"next/headers\";\nexport default async function Page() {\n  const theme = (await cookies()).get(\"theme\")?.value;\n  return <p>{theme}</p>;\n}\n```",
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
    "question": "Где появляется заголовок Set-Cookie от этого кода Next.js?\n\n```\n\"use server\";\nimport { cookies } from \"next/headers\";\nexport async function login() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n}\n```",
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
    "question": "Что возвращает здесь h.get(\"x-region\")?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const h = await headers();\n  return <p>{h.get(\"x-region\")}</p>;\n}\n```",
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
    "question": "Как Server Component может прочитать значение, установленное здесь?\n\n```\nimport { NextResponse } from \"next/server\";\nexport function proxy(request) {\n  const h = new Headers(request.headers);\n  h.set(\"x-user\", \"42\");\n  return NextResponse.next({ request: { headers: h } });\n}\n```",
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
    "question": "Какой заголовок рендерит дочерняя страница с title \"Blog\"?\n\n```\nexport const metadata = {\n  title: { default: \"Acme\", template: \"%s | Acme\" },\n};\nexport default function Layout({ children }) { return children; }\n```",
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
    "question": "Какой заголовок генерируется для /posts/hello?\n\n```\nexport async function generateMetadata({ params }) {\n  const { slug } = await params;\n  return { title: slug.toUpperCase() };\n}\nexport default function Page() { return null; }\n```",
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
    "question": "Какой URL выдаётся для og:image?\n\n```\nexport const metadata = {\n  metadataBase: new URL(\"https://acme.com\"),\n  openGraph: { images: \"/og.png\" },\n};\n```",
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
    "question": "Какая ошибка возникает, если cdn.example.com не настроен?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"https://cdn.example.com/a.png\" alt=\"A\" width={400} height={300} />;\n}\n```",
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
    "question": "Почему родитель должен быть позиционирован в этом макете изображения Next.js?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <div style={{ position: \"relative\", width: 300, height: 200 }}>\n    <Image src=\"/hero.png\" alt=\"Hero\" fill />\n  </div>;\n}\n```",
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
    "question": "Откуда браузер загружает файлы шрифтов в этом макете Next.js?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"], variable: \"--font-inter\" });\nexport default function Layout({ children }) {\n  return <html className={inter.variable}><body>{children}</body></html>;\n}\n```",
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
    "question": "Что предоставляет здесь brand.className?\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", display: \"swap\" });\nexport default function Layout({ children }) {\n  return <main className={brand.className}>{children}</main>;\n}\n```",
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
    "question": "Когда загружается этот Script в Next.js?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/a.js\" strategy=\"lazyOnload\" />;\n}\n```",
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
    "question": "Почему onLoad допустим на этой странице Next.js?\n\n```\n\"use client\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"/sdk.js\" onLoad={() => console.log(\"ready\")} />;\n}\n```",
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
    "question": "Что такое styles.card в этом компоненте Next.js?\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.card}>Card</section>;\n}\n```",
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
    "question": "Каков эффект этого макета App Router?\n\n```\nimport \"./globals.css\";\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "Что делает этот файл Next.js при размещении в app/dashboard/error.tsx?\n\n```\n\"use client\";\nexport default function Error({ error, retry }) {\n  return <button onClick={() => retry()}>Retry</button>;\n}\n```",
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
    "question": "Почему этот global-error.tsx включает теги html и body?\n\n```\n\"use client\";\nexport default function GlobalError({ retry }) {\n  return <html><body><button onClick={() => retry()}>Retry</button></body></html>;\n}\n```",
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
    "question": "Что предоставляет app/feed/loading.tsx с этим содержимым?\n\n```\nexport default function Loading() {\n  return <p>Loading feed...</p>;\n}\n```",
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
    "question": "Что происходит при первой навигации на /feed, когда существует app/feed/loading.tsx?\n\n```\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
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
    "question": "Что рендерит /posts/old?\n\n```\nimport { notFound } from \"next/navigation\";\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  if (slug === \"old\") notFound();\n  return <p>{slug}</p>;\n}\n```",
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
    "question": "Какой файл обрабатывает URL, не соответствующий ни одному маршруту, когда включён globalNotFound?\n\n```\n// next.config.js\nmodule.exports = { experimental: { globalNotFound: true } };\n// app/global-not-found.tsx\nexport default function GlobalNotFound() {\n  return <html><body><h1>404</h1></body></html>;\n}\n```",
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
    "question": "Что делает эта конфигурация тестирования Next.js?\n\n```\nimport { defineConfig } from \"@playwright/test\";\nexport default defineConfig({\n  webServer: { command: \"npm run start\", url: \"http://localhost:3000\" },\n  use: { baseURL: \"http://localhost:3000\" },\n});\n```",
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
    "question": "Что утверждает эта тестовая утилита Next.js?\n\n```\nimport { unstable_doesMiddlewareMatch } from \"next/experimental/testing/server\";\nexpect(unstable_doesMiddlewareMatch({ config, nextConfig, url: \"/test\" })).toEqual(false);\n```",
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
    "question": "Какие команды здесь создают и обслуживают production-сборку Next.js?\n{\n\n```\n  \"scripts\": {\n    \"build\": \"next build\",\n    \"start\": \"next start\"\n  }\n}\n```",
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
    "question": "Что означает output export для деплоя?\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build emits out/\n```",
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
    "question": "Для чего используется этот компонент Next.js?\n\n```\n\"use client\";\nimport { useReportWebVitals } from \"next/web-vitals\";\nexport function Vitals() {\n  useReportWebVitals((metric) => console.log(metric.name, metric.value));\n  return null;\n}\n```",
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
    "question": "Что делает здесь priority на этом next/image?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={800} height={400} priority />;\n}\n```",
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
    "question": "Как часто можно перегенерировать эту страницу Next.js?\n\n```\nexport const revalidate = 60;\nexport default async function Page() {\n  return <p>Items</p>;\n}\n```",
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
    "question": "Где этот обработчик Next.js должен размещаться, чтобы обслуживать /api/health?\n\n```\nimport { NextResponse } from \"next/server\";\nexport async function GET() {\n  return NextResponse.json({ ok: true });\n}\n```",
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
    "question": "Как клиентская форма вызывает это действие Next.js?\n\n```\n\"use server\";\nexport async function updateName(formData) {\n  await db.update(formData.get(\"name\"));\n}\n```",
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
    "question": "Какое значение будет открыто браузерному коду на этой странице Next.js?\n\n```\nexport default function Page() {\n  return <p>{process.env.NEXT_PUBLIC_API_URL}</p>;\n}\n```",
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
    "question": "Что включает этот next.config.js?\n\n```\nmodule.exports = {\n  images: {\n    remotePatterns: [{ protocol: \"https\", hostname: \"cdn.example.com\" }],\n  },\n};\n```",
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
    "question": "Почему этот корневой макет Next.js должен включать теги html и body?\n\n```\nexport default function RootLayout({ children }) {\n  return <html><body>{children}</body></html>;\n}\n```",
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
    "question": "Что рендерит app/blog/[slug]/page.tsx для /blog/hello?\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <h1>{slug}</h1>;\n}\n```",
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
    "question": "Какой URL создаёт app/(marketing)/about/page.tsx?\n\n```\n// File path: app/(marketing)/about/page.tsx\nexport default function Page() { return <p>About</p>; }\n```",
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
    "question": "Какой prop получает @analytics в этом макете Next.js?\n\n```\n// app/dashboard/@analytics/page.tsx\nexport default function Analytics() { return <p>Analytics</p>; }\n// app/dashboard/layout.tsx\nexport default function Layout({ children, analytics }) { return children; }\n```",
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
    "question": "Что делает эта папка App Router Next.js?\n\n```\n// File path: app/feed/(..)photo/[id]/page.tsx\nexport default function Page() { return <p>Modal photo</p>; }\n```",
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
    "question": "Что делает эта конфигурация Next.js для /old?\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old\", destination: \"/new\", permanent: true }];\n  },\n};\n```",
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
    "question": "Что означает revalidate 3600 на этой странице Next.js?\n\n```\nexport const revalidate = 3600;\nexport default function Page() {\n  return <p>Static content</p>;\n}\n```",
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
    "question": "Что передаёт потоком эта страница App Router?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <Suspense fallback={<p>Loading...</p>}><Followers /></Suspense>;\n}\n```",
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
    "question": "Что меняет эта конфигурация сегмента маршрута в Next.js?\n\n```\nexport const runtime = \"edge\";\nexport default function Page() {\n  return <p>Edge</p>;\n}\n```",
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
    "question": "Почему этот тестовый сценарий Next.js использует build и start?\nnpm run build\nnpm run start\n\n```\n// then run Playwright against http://localhost:3000\n```",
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
    "question": "Какую возможность предоставляет эта настройка деплоя?\n\n```\n// package.json scripts\n\"build\": \"next build\",\n\"start\": \"next start\"\n// provider runs npm run start\n```",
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
    "question": "Что включает эта конфигурация Next.js?\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({\n  enabled: process.env.ANALYZE === \"true\",\n});\nmodule.exports = withBundleAnalyzer({});\n```",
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
    "question": "Какие оптимизации Next.js используются здесь?\n\n```\nimport Image from \"next/image\";\nimport Script from \"next/script\";\nexport default function Page() {\n  return <>\n    <Image src=\"/a.png\" alt=\"A\" width={200} height={100} />\n    <Script src=\"/a.js\" strategy=\"afterInteractive\" />\n  </>;\n}\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Какой сборщик обеспечивает работу dev-сервера в недавних релизах Next.js, если флаг сборщика не передан?",
    "options": [
      "Только Webpack, без других вариантов в разработке",
      "Turbopack",
      "Parcel, запущенный отдельным процессом",
      "Browserify, внедрённый React"
    ],
    "correctIndex": 1,
    "explanation": "В недавних релизах Next.js для `next dev` по умолчанию используется Turbopack, а production-сборки по-прежнему используют production-сборщик, если Turbopack явно не выбран. Он ориентирован на быстрый старт и инкрементную перекомпиляцию при разработке.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "project-structure"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Проект использует каталог `src`. Где находятся папки маршрутов App Router?",
    "options": [
      "Только в `src/pages`",
      "В корневом каталоге `routes`",
      "В `src/app`",
      "Рядом с `node_modules`"
    ],
    "correctIndex": 2,
    "explanation": "Когда присутствует каталог `src`, Next.js ищет App Router в `src/app`, а Pages Router — в `src/pages`. Вложенность папок внутри `app` затем определяет маршруты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "В App Router какие файлы превращают папку в публичный маршрут?",
    "options": [
      "Любой файл `.tsx` в папке",
      "Только файлы с именем `layout.tsx`",
      "Только файлы с именем `index.tsx`",
      "Файлы `page` или `route`, такие как `page.tsx` и `route.ts`"
    ],
    "correctIndex": 3,
    "explanation": "Файл `page` делает сегмент публично доступным, а файл `route` создаёт Route Handler. Другие файлы в `app`, такие как компоненты или утилиты, располагаются рядом, но сами маршруты не создают.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Как Pages Router определяет URL для `pages/blog/index.tsx` и `pages/index.tsx`?",
    "options": [
      "Они становятся `/blog` и `/` соответственно",
      "Они становятся `/blog/index` и `/index`",
      "Они остаются скрытыми до ссылки из макета",
      "Они оба становятся `/` и конфликтуют"
    ],
    "correctIndex": 0,
    "explanation": "В Pages Router файл `index` отображается на путь своей папки, поэтому `pages/index.tsx` — это `/`, а `pages/blog/index.tsx` — это `/blog`. Пути файлов внутри `pages` и есть таблица маршрутов.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Где выполняется код `next.config.js`?",
    "options": [
      "Только в браузере после гидратации",
      "В Node.js при запуске сервера или сборке",
      "Только внутри Edge Middleware",
      "Только внутри Client Components"
    ],
    "correctIndex": 1,
    "explanation": "Next.js загружает `next.config.js` в Node.js при сборке и запуске сервера, поэтому он может читать переменные окружения и вычислять опции там. Его значения не пересчитываются повторно в браузере.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что меняет `trailingSlash: true` в приложении Next.js?",
    "options": [
      "Добавляет слэш в тело каждого API-запроса",
      "Убирает слэш перед расширениями файлов в `public`",
      "Маршрутные URL заканчиваются завершающим слэшем, а URL без него перенаправляются",
      "Отключает редиректы с завершающим слэшем"
    ],
    "correctIndex": 2,
    "explanation": "При `trailingSlash: true` Next.js перенаправляет пути, такие как `/about`, на `/about/`, чтобы URL последовательно заканчивались слэшем. Значение по умолчанию `false` перенаправляет `/about/` обратно на `/about`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Какой файл окружения имеет наивысший приоритет загрузки для переменной при `next dev`?",
    "options": [
      "`.env`",
      "`.env.production.local`",
      "`.env.development`",
      "Уже заданная в окружении оболочки переменная, затем `.env.development.local`"
    ],
    "correctIndex": 3,
    "explanation": "Значения, уже присутствующие в окружении оболочки, не перезаписываются, и Next.js загружает `.env.development.local` перед `.env.development` и `.env` при разработке. Production-файлы при разработке пропускаются.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "configuration"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Для чего нужен генерируемый файл `next-env.d.ts` в TypeScript-проекте Next.js?",
    "options": [
      "Хранит генерируемые ссылки на типы Next.js, его следует коммитить и не редактировать вручную",
      "Полностью заменяет `tsconfig.json`",
      "Хранит каждую переменную окружения в открытом виде",
      "Компилирует компоненты в обычный JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Next.js генерирует `next-env.d.ts` со ссылками, такими как типы маршрутов и объявления модулей изображений, и его заголовок предупреждает, что файл нельзя редактировать. Настройки компилятора TypeScript по-прежнему принадлежат `tsconfig.json`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "В App Router что такое сегмент маршрута?",
    "options": [
      "Один параметр query-строки",
      "Папка в `app`, вносящая одну часть пути URL",
      "Фрагмент React, возвращаемый страницей",
      "Элемент `<section>` в макете"
    ],
    "correctIndex": 1,
    "explanation": "Каждая папка внутри `app` является сегментом пути URL и может содержать собственные специальные файлы `layout`, `page`, `loading` и другие. Вложенные папки строят более длинные пути.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Как вложенный макет получает страницу и дочерние сегменты, которые он оборачивает?",
    "options": [
      "Через импорт синглтона роутера",
      "Через глобальную переменную CSS",
      "Через prop `children` от React",
      "Через `document.querySelector`"
    ],
    "correctIndex": 2,
    "explanation": "Next.js рендерит вложенные сегменты в родительский макет и передаёт их как prop `children`. Это точка композиции, где общий UI окружает текущий маршрут.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "app-router"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Значения какого типа должна возвращать `generateStaticParams` для динамических сегментов?",
    "options": [
      "Элементы React",
      "Функции, рендерящие страницу",
      "Только числа, никогда строки",
      "Сериализуемые params, значения которых могут быть строками для каждого сегмента"
    ],
    "correctIndex": 3,
    "explanation": "`generateStaticParams` возвращает массив объектов params, обычно со строковыми значениями, соответствующими имени каждого динамического сегмента. Next.js использует их, чтобы заранее отрендерить эти конкретные пути при сборке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Соответствует ли обязательный catch-all маршрут `app/docs/[...slug]/page.tsx` сам по себе пути `/docs`?",
    "options": [
      "Нет; требуется хотя бы один сегмент после `/docs`",
      "Да; он всегда соответствует `/docs` и рендерит пустой slug",
      "Да; он соответствует каждому URL во всём приложении",
      "Нет; catch-all маршруты никогда не соответствуют"
    ],
    "correctIndex": 0,
    "explanation": "Обязательный catch-all `[...slug]` соответствует одному или нескольким оставшимся сегментам, поэтому `/docs` сам по себе ему не соответствует. Используйте необязательную форму `[[...slug]]`, если родительский путь тоже должен соответствовать.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Что происходит, если две группы маршрутов на одном уровне обе определяют страницу для `/about`?",
    "options": [
      "Next.js автоматически объединяет две страницы",
      "Next.js сообщает о конфликте маршрутов, поскольку обе разрешаются в `/about`",
      "Первая группа в алфавитном порядке молча выигрывает",
      "Обе страницы рендерятся рядом"
    ],
    "correctIndex": 1,
    "explanation": "Группы маршрутов удаляются из URL, поэтому `(marketing)/about/page.tsx` и `(shop)/about/page.tsx` обе претендовали бы на `/about`. Next.js выдаёт ошибку о неоднозначных параллельных маршрутах вместо того, чтобы угадывать.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Когда у слота параллельного маршрута нет соответствующей страницы для текущего URL, какой файл предоставляет его запасной UI?",
    "options": [
      "`loading.tsx` в слоте",
      "`error.tsx` в слоте",
      "`default.tsx` в слоте",
      "`not-found.tsx` в корне приложения"
    ],
    "correctIndex": 2,
    "explanation": "Слоту без соответствующего маршрута нужен запасной файл `default.tsx`, иначе Next.js может вернуть 404 для всего макета. Соседние слоты продолжают рендерить собственное соответствующее содержимое.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "На что указывает префикс перехватывающего маршрута `(..)`?",
    "options": [
      "Тот же уровень маршрутизации",
      "Каждый маршрут выше корня",
      "Только маршруты внутри `public`",
      "Сегмент на уровень выше текущей папки"
    ],
    "correctIndex": 3,
    "explanation": "`(..)` перехватывает сегмент на уровень выше папки, в которой он определён, тогда как `(.)` указывает на тот же уровень, а `(...)` — на корень. Это позволяет достигать подмаршрута модального окна в контексте.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "Почему для `Link` в Next.js важно рендерить настоящий якорь?",
    "options": [
      "Отрендеренный `<a href>` работает с открытием в новой вкладке, средствами доступности и без JS-усиленной навигации",
      "Это гарантирует, что целевая страница статична",
      "Это заменяет необходимость в роутере",
      "Это автоматически отключает предзагрузку"
    ],
    "correctIndex": 0,
    "explanation": "`next/link` рендерит настоящий элемент `<a>`, когда это возможно, поэтому ссылки остаются понятны браузерам и вспомогательным технологиям. Затем Next.js усиливает клики клиентской навигацией и предзагрузкой.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что делает `router.refresh()` в Client Component App Router?",
    "options": [
      "Жёстко перезагружает весь документ с диска",
      "Повторно запрашивает текущий маршрут у сервера и обновляет Server Components без полной перезагрузки",
      "Очищает все cookie браузера",
      "Перекомпилирует проект при разработке"
    ],
    "correctIndex": 1,
    "explanation": "`router.refresh()` просит сервер повторно отрендерить текущий маршрут и заменяет payload, сохраняя клиентское состояние там, где React его хранит. Это полезно после мутации, выполненной вне Server Action.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Какой код состояния использует временный редирект Next.js по умолчанию по сравнению с постоянным?",
    "options": [
      "401 для временного и 403 для постоянного",
      "200 для временного и 204 для постоянного",
      "307 для временного и 308 для постоянного",
      "404 для временного и 410 для постоянного"
    ],
    "correctIndex": 2,
    "explanation": "Редиректы в `next.config.js` по умолчанию используют временный статус 307, тогда как `permanent: true` отправляет 308, который браузеры и поисковые системы могут кэшировать. Rewrite не отправляет ни один из этих статусов и меняет URL внутренне.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Почему Server Components могут безопасно импортировать клиент базы данных или тяжёлую библиотеку только для сервера?",
    "options": [
      "Потому что модули Node.js копируются в браузерный бандл",
      "Потому что браузер загружает их лениво",
      "Потому что Next.js вырезает секреты из бандла",
      "Потому что их код выполняется на сервере и не отправляется клиенту"
    ],
    "correctIndex": 3,
    "explanation": "Server Components выполняются на сервере, поэтому их импорты остаются в серверном бандле и никогда не попадают в браузер. Это удерживает учётные данные и большие зависимости вне клиентского JavaScript.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Какой паттерн позволяет клиентскому интерактивному UI оборачивать содержимое, отрендеренное сервером, не делая это содержимое Client Component?",
    "options": [
      "Передать отрендеренное сервером содержимое как `children` из Server Component в клиентскую обёртку",
      "Импортировать серверную страницу в Client Component",
      "Добавить `use client` только в файл страницы",
      "Получать HTML серверной страницы через `window.location`"
    ],
    "correctIndex": 0,
    "explanation": "Композиция работает вниз: Server Component может отрендерить Client Component и передать уже отрендеренное серверное содержимое как `children` или prop. Клиентская обёртка получает интерактивность, не превращая своих потомков в клиентский код.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Как Server Component может избежать последовательного водопада выборки данных для независимых ресурсов?",
    "options": [
      "Заставляет каждую выборку выполняться при отдельной перезагрузке страницы",
      "Запускает независимые выборки вместе, например с помощью `Promise.all`, и ожидает их в компоненте",
      "Отключает кэширование для каждой выборки",
      "Перемещает каждую выборку в `useEffect` на клиенте"
    ],
    "correctIndex": 1,
    "explanation": "Независимые серверные выборки могут выполняться параллельно, если они запускаются вместе, а не ожидаются одна за другой. Вложенные компоненты, каждый из которых ожидает собственные данные, также могут передаваться потоком параллельно.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Что образует ключ для ответа, хранящегося в Data Cache Next.js?",
    "options": [
      "Только имя хоста разработчика",
      "Только код состояния HTTP",
      "URL fetch вместе с его опциями",
      "Имя компонента, который его вызвал"
    ],
    "correctIndex": 2,
    "explanation": "Кэшированные ответы fetch ключируются их URL и соответствующими опциями, поэтому один и тот же запрос можно повторно использовать в разных маршрутах и рендерах. Изменение опций, таких как теги или ревалидация, изменяет эту запись.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Чем ревалидация по запросу отличается от ревалидации по времени?",
    "options": [
      "Ревалидация по запросу работает только при сборке",
      "Ревалидация по запросу требует удаления деплоя",
      "Ревалидация по запросу предназначена только для файлов изображений",
      "Ревалидация по запросу очищает или обновляет конкретные кэшированные записи, когда код приложения её вызывает"
    ],
    "correctIndex": 3,
    "explanation": "Ревалидация по времени обновляет данные после настроенного интервала, тогда как ревалидация по запросу запускается кодом при изменении данных с использованием путей или тегов. Эти подходы можно сочетать.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Что означает статическая генерация для маршрута App Router?",
    "options": [
      "HTML маршрута предварительно рендерится до запросов и отдаётся как статический ответ",
      "Страница рендерится только в браузере",
      "Маршрут генерируется препроцессором CSS",
      "Каждый запрос выполняет запрос к базе данных"
    ],
    "correctIndex": 0,
    "explanation": "Статическая генерация предварительно рендерит маршрут при сборке или ревалидации, поэтому последующие запросы быстро отдают сохранённый HTML. Маршрут динамичен только если он явно выбирает данные или API времени запроса.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "isr"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "При ISR что происходит при первом запросе после того, как страница прошла свой интервал ревалидации?",
    "options": [
      "Посетитель ждёт полной пересборки приложения",
      "Устаревшая страница отдаётся, а свежая версия регенерируется в фоне",
      "Next.js возвращает 500, чтобы форсировать перезагрузку",
      "Страница удаляется до следующего деплоя"
    ],
    "correctIndex": 1,
    "explanation": "ISR сразу отдаёт кэшированную страницу, как только она устарела, и регенерирует её в фоне для последующих посетителей. Следующий запрос после регенерации видит новое содержимое.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "При потоковой передаче почему страница с медленным внутренним разделом всё равно сразу отправляет свою оболочку?",
    "options": [
      "Потому что сервер ждёт каждый компонент, прежде чем что-либо отправлять",
      "Потому что потоковая передача отключает JavaScript",
      "Потому что границы Suspense позволяют готовым частям отправляться, пока ожидающие показывают fallback",
      "Потому что медленный раздел молча отбрасывается"
    ],
    "correctIndex": 2,
    "explanation": "Потоковая передача сначала отправляет начальную HTML-оболочку и любое разрешённое содержимое Suspense, удерживая неразрешённые границы в состоянии fallback. Последующие чанки заменяют fallback по мере поступления данных.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Какие API характерны для Edge Runtime, а не для рантайма Node.js?",
    "options": [
      "Полный доступ к `node:fs` и процессу",
      "Только прямые драйверы баз данных",
      "DOM API, такие как `document`",
      "Веб-стандартные API, такие как `fetch`, `URL` и `Headers`, в лёгком изоляте"
    ],
    "correctIndex": 3,
    "explanation": "Код на Edge выполняется в изолятах V8 рядом с пользователями и предоставляет веб-стандартные API, а не полную поверхность API Node.js. Файловая система и многие нативные модули Node там недоступны.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Какое утверждение о Route Handlers App Router корректно?",
    "options": [
      "Файл `route.ts` может экспортировать обработчики, такие как `GET` и `POST`, для своего сегмента",
      "Route Handler должен быть компонентом React",
      "Route Handlers можно определять только в `pages/api`",
      "Каждый Route Handler выполняется в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Файл `route.ts` внутри сегмента может экспортировать функции HTTP-методов, выполняющиеся на сервере для этого URL. Они заменяют соглашение API-маршрутов Pages Router внутри `app`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "В файле Pages Router `pages/api/posts/[id].ts` откуда обработчик читает динамический `id`?",
    "options": [
      "Только из `request.nextUrl.params`",
      "Из `req.query.id` объекта API-запроса",
      "Из prop `params`, переданного обработчику",
      "Из href компонента `Link`"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики API Pages Router получают `(req, res)`, и значения динамических маршрутов объединяются в `req.query`, включая поля тела и query-строки. Обработчики App Router вместо этого получают параметры маршрута рядом с запросом.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Почему Server Action всё равно должна валидировать свои аргументы и авторизацию?",
    "options": [
      "Потому что она выполняется до того, как браузер добавит поля формы",
      "Потому что клиентские компоненты не могут её импортировать",
      "Потому что подделанный POST может вызвать открытые Server Actions, поэтому сервер не должен доверять данным от вызывающего",
      "Потому что Next.js отбрасывает аргументы из форм"
    ],
    "correctIndex": 2,
    "explanation": "Server Actions открыты как серверные конечные точки, поэтому клиент может отправить неожиданные или подделанные аргументы. Поэтому серверная валидация и проверки авторизации обязательны — точно так же, как в любом API.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Какова обычная цель `matcher` Proxy, исключающего `_next/static` и пути изображений?",
    "options": [
      "Заставить каждый ассет проходить аутентификацию",
      "Отключить Proxy только на API-маршрутах",
      "Заставить Proxy выполняться при сборке",
      "Пропускать работу Proxy для статических ассетов и файлов, которым не нужно перехватывать запрос"
    ],
    "correctIndex": 3,
    "explanation": "Matcher с негативным просмотром вперёд, такой как `/((?!api|_next/static|_next/image|.*\\.png$).*)`, ограничивает Proxy похожими на страницы запросами. Это позволяет избежать накладных расходов и случайных редиректов для ассетов, которых Proxy не нужно касаться.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Когда несколько полей ввода имеют одно и то же `name`, какой метод FormData извлекает все их отправленные значения?",
    "options": [
      "`formData.getAll(name)`",
      "Только `formData.get(name)`",
      "`formData.push(name)`",
      "`formData.query(name)`"
    ],
    "correctIndex": 0,
    "explanation": "Поля ввода с одинаковым именем отправляют несколько записей, и `formData.getAll(name)` возвращает их массивом. `get(name)` возвращает только первое совпавшее значение.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Как серверный код может удалить cookie, ранее установленную через `cookies().set(...)`?",
    "options": [
      "Установив `window.location` на путь cookie",
      "Вызвав `cookies().delete(name)` или установив cookie с истёкшим значением/max-age равным нулю",
      "Удалив запись из `document.cookie` в Server Component",
      "Cookie, установленные Next.js, никогда нельзя удалить"
    ],
    "correctIndex": 1,
    "explanation": "Серверные функции и Route Handlers могут вызвать `delete(name)` на хранилище cookies или установить истёкшую cookie. Клиентские компоненты не могут записывать `httpOnly` cookies, поэтому удаление принадлежит серверу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Что серверный код может делать с результатом `headers()` только для чтения?",
    "options": [
      "Напрямую изменять заголовки ответа",
      "Устанавливать cookies для ответа",
      "Читать заголовки запроса, такие как host, user agent или forwarded-for",
      "Внедрять скрипты в `<head>` страницы"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` открывает входящие заголовки запроса для чтения в Server Components, Route Handlers и Server Functions. Запись заголовков ответа выполняется через `NextResponse` в Route Handler или Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Как страница использует `title: { absolute: \"Checkout\" }` в своих метаданных?",
    "options": [
      "Добавляет имя страницы к шаблону родителя",
      "Удаляет родительский макет",
      "Устанавливает заголовок только для поисковых систем",
      "Обходит шаблоны заголовков предков и использует именно этот заголовок"
    ],
    "correctIndex": 3,
    "explanation": "Абсолютный заголовок `absolute` заменяет шаблонный заголовок для этого сегмента вместо интерполяции в родительский шаблон `%s`. Это запасной выход, когда странице нужен точный `<title>`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Что prop `sizes` сообщает `next/image` при использовании `fill`?",
    "options": [
      "Размеры, с которыми изображение будет рендериться при разной ширине вьюпорта, чтобы можно было выбрать подходящие кандидаты",
      "Точные размеры исходного файла в пикселях",
      "Сколько раз изображение следует предзагрузить",
      "Уровень сжатия для исходной загрузки"
    ],
    "correctIndex": 0,
    "explanation": "При `fill` изображение занимает размер родителя, и `sizes` описывает этот отрендеренный размер на разных брейкпоинтах. Next.js использует его, чтобы подбирать подходящие адаптивные кандидаты изображений вместо загрузки по умолчанию самого большого.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Чего достигает `display: \"swap\"` для шрифта `next/font`?",
    "options": [
      "Предзагружает каждое начертание шрифта",
      "Сразу заменяет текст запасным шрифтом и заменяет его при поступлении веб-шрифта",
      "Устанавливает шрифт на устройство пользователя",
      "Отключает подмножества"
    ],
    "correctIndex": 1,
    "explanation": "При `display: \"swap\"` текст рендерится запасным шрифтом, пока загружается веб-шрифт, затем меняется на него, избегая длительного периода невидимого текста. Шрифты по-прежнему размещаются самостоятельно и оптимизируются Next.js.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Когда колбэки, такие как `onLoad`, можно использовать на компоненте `next/script`?",
    "options": [
      "В любом Server Component без ограничений",
      "Только внутри `next.config.js`",
      "Только в Client Component, поскольку колбэк — это клиентский код",
      "Только в Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Колбэки событий скрипта содержат функции, которые должны выполняться в браузере, поэтому им требуется граница Client Component. Server Components могут рендерить `Script`, но не могут передавать эти колбэки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Что даёт импорт `styles.button` из файла `.module.css`?",
    "options": [
      "Глобальный стиль элемента `button`",
      "Доступ к сырому пути файла CSS для инлайн-стилей",
      "Скомпилированную утилиту Tailwind",
      "Локально ограниченное, захешированное имя класса для стилей этого компонента"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules генерируют уникальные имена классов на файл, экспортируемые как объект отображения, такой как `styles.button`. Это предотвращает коллизии имён классов одного компонента с глобальными именами другого.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Какие ошибки граница `error.tsx` сегмента НЕ перехватывает?",
    "options": [
      "Ошибки в макете того же сегмента",
      "Ошибки, выбрасываемые при рендеринге страницы этого сегмента и вложенных потомков",
      "Ошибки в клиентском дочернем компоненте",
      "Ошибки, выбрасываемые серверной выборкой данных на странице"
    ],
    "correctIndex": 0,
    "explanation": "`error.tsx` оборачивает страницу и потомков своего сегмента, но не макет, определённый в той же папке, потому что граница находится внутри этого макета. Ошибки там распространяются к родительской границе или глобальному обработчику.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Что происходит с общим макетом при навигации, запускающей `loading.tsx` соседнего сегмента?",
    "options": [
      "Корневой макет размонтируется и перезагружается",
      "Общий макет остаётся смонтированным и интерактивным, пока сегмент показывает свой fallback",
      "Всё клиентское состояние сбрасывается",
      "Навигация блокируется до завершения загрузки"
    ],
    "correctIndex": 1,
    "explanation": "`loading.tsx` создаёт автоматическую границу Suspense вокруг сегмента страницы, а не вокруг его родительского макета. Пользователи могут продолжать взаимодействовать с навигацией и общим UI, пока новый сегмент передаётся потоком.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Какой статус HTTP обычно даёт соответствующая страница `not-found.tsx`?",
    "options": [
      "200 с пользовательской страницей",
      "307 редирект на главную",
      "404 Not Found",
      "500 Internal Server Error"
    ],
    "correctIndex": 2,
    "explanation": "Рендеринг `not-found.tsx` устанавливает статус 404 для ответа, показывая при этом пользовательский UI. Поэтому его предпочтительнее простого отображения текста «not found» с успешным статусом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Какая пара соответствует инструментам тестирования, рекомендованным в руководстве Next.js по тестированию?",
    "options": [
      "Playwright для модульных тестов и Jest для браузеров",
      "Cypress только для CSS",
      "Selenium только для компонентных тестов",
      "Vitest или Jest с Testing Library для модульных/компонентных тестов, Playwright или Cypress — для сквозных тестов"
    ],
    "correctIndex": 3,
    "explanation": "Руководство рекомендует Vitest или Jest плюс React Testing Library для быстрых модульных и компонентных тестов, а Playwright или Cypress — для сквозных браузерных сценариев. Каждый инструмент нацелен на разный уровень приложения.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Что даёт установка `output: \"standalone\"` в `next.config.js` для самостоятельного хостинга?",
    "options": [
      "Создаёт минимальный серверный бандл только с файлами, нужными для запуска `next start`",
      "Полностью убирает необходимость в Node.js",
      "Превращает приложение в статический экспорт",
      "Отключает серверный рендеринг"
    ],
    "correctIndex": 0,
    "explanation": "Standalone-вывод отслеживает файлы, нужные production-серверу, в папку `.next/standalone`. Это подходит контейнеризованным деплоям или деплоям с пользовательским сервером, которые запускают `node server.js`, а не статическому хосту.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Какая практика лучше всего уменьшает сдвиг макета от веб-шрифтов и изображений на странице Next.js?",
    "options": [
      "Загружать шрифты блокирующим внешним stylesheet",
      "Резервировать место явными размерами изображений или родителями `fill` и использовать оптимизированную загрузку `next/font`",
      "Устанавливать каждому изображению `width={0}`",
      "Отключать production-оптимизацию"
    ],
    "correctIndex": 1,
    "explanation": "Явные размеры изображений и самостоятельно размещённые, подогнанные по размеру шрифты позволяют браузеру зарезервировать итоговое место макета до поступления ассетов. Это уменьшает кумулятивный сдвиг макета по сравнению с неизмеренными изображениями и блокирующим рендеринг CSS шрифтов.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "fonts"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Может ли один проект Next.js использовать одновременно App Router и Pages Router?",
    "options": [
      "Нет; включение `app` удаляет `pages`",
      "Только во время инструментария миграции, никогда во время выполнения",
      "Да; они могут сосуществовать, при этом маршруты `app` имеют приоритет при пересечении",
      "Только если проект преобразован в статический экспорт"
    ],
    "correctIndex": 2,
    "explanation": "Next.js поддерживает инкрементное внедрение: каталоги `app` и `pages` могут существовать вместе. Разрешение маршрутов сначала проверяет App Router для пересекающихся путей.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Как favicon предоставляется приложению App Router по файловому соглашению?",
    "options": [
      "Ссылкой на `/favicon.png` из `public` на каждой странице",
      "Добавлением `<link rel=\"icon\">` вручную в каждый макет",
      "Переименованием файла логотипа в `icon.png` где угодно",
      "Размещением `favicon.ico` или файла `icon` в каталоге `app`"
    ],
    "correctIndex": 3,
    "explanation": "App Router автоматически отдаёт `app/favicon.ico` или файлы метаданных/иконок, размещённые в `app` или сегменте маршрута. Файлы из `public` отдаются от корня, но не подхватываются как соглашение иконки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Чем `template.tsx` отличается от `layout.tsx` при навигации между соседними маршрутами?",
    "options": [
      "Новый экземпляр монтируется при навигации, сбрасывая локальное состояние",
      "Он никогда не перерендеривается",
      "Он заменяет корневой макет в каждом маршруте",
      "Хранит состояние в URL"
    ],
    "correctIndex": 0,
    "explanation": "Template получают `children`, как макеты, но перемонтируются при каждой навигации к дочернему сегменту, поэтому локальное состояние сбрасывается. Макеты сохраняют состояние при таких навигациях.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Какова роль `pages/_document.tsx` в Pages Router?",
    "options": [
      "Определяет выборку данных для каждой страницы",
      "Настраивает отрендеренный сервером HTML-документ, такой как `<html>` и `<body>`",
      "Это страница 404 для App Router",
      "Заменяет `pages/_app.tsx` для маршрутизации"
    ],
    "correctIndex": 1,
    "explanation": "`_document` выполняется только на сервере и настраивает начальный HTML-документ, например добавляя атрибуты или `lang`. `_app` вместо этого оборачивает страницы на уровне React.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Когда оцениваются `redirects()` из `next.config.js` относительно файловых маршрутов?",
    "options": [
      "После рендеринга файлов Pages Router",
      "Только после ответа 404",
      "До проверки файловой системы, чтобы они могли перехватывать входящие пути",
      "Только в Client Components после гидратации"
    ],
    "correctIndex": 2,
    "explanation": "Редиректы из конфига проверяются до файловых маршрутов, позволяя старому пути уйти в другое место до рендеринга любой страницы. Rewrites аналогично применяются до внутреннего поиска страниц.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Что настраивает выполнение этой команды создания проекта?\\nTerminal: npx create-next-app@latest shop --typescript --app --src-dir",
    "options": [
      "Только пустую папку с README",
      "Проект Pages Router только с JavaScript",
      "Обычное приложение Vite React",
      "Проект Next.js на TypeScript, использующий App Router с каталогом `src`"
    ],
    "correctIndex": 3,
    "explanation": "Флаги выбирают TypeScript, App Router и каталог `src` для генерируемого проекта `create-next-app`. Поэтому его файлы маршрутов находятся в `src/app`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Какие URL отдаёт эта структура проекта?\\nProject: src/app/page.tsx, public/logo.svg",
    "options": [
      "`/` для страницы и `/logo.svg` для ассета",
      "`/page` для страницы и `/public/logo.svg` для ассета",
      "Ничто не доступно до ссылки",
      "`/` для обоих, вызывая конфликт"
    ],
    "correctIndex": 0,
    "explanation": "Корневая страница App Router отдаётся по `/`, а файлы из `public` отдаются от корня сайта без имени папки. Тот же файл не должен также импортироваться как бандл-ассет для этого корневого URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Какие макеты оборачивают `app/about/team/page.tsx`?\\nFiles: app/layout.tsx, app/about/layout.tsx, app/about/team/page.tsx",
    "options": [
      "Только `app/about/layout.tsx`",
      "Корневой `app/layout.tsx`, затем `app/about/layout.tsx`, вокруг страницы team",
      "Только корневой макет",
      "Никакого макета, поскольку файл страницы вложен"
    ],
    "correctIndex": 1,
    "explanation": "Макеты компонуются от корня вниз через каждый сегмент-предок. Поэтому макет about рендерится внутри корневого макета и вокруг страницы team.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Что покажет этот компонент Pages Router при посещении `/posts/42`?\n\n```\n\"use client\"\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const { query } = useRouter();\n  return <p>{query.id}</p>;\n}\nFile: pages/posts/[id].tsx\n```",
    "options": [
      "`undefined`, поскольку query только для query-строк",
      "`42` как значение query-строки, при этом `[id]` — буквальное имя страницы",
      "`42`, объединённый в `query` из динамического сегмента",
      "`posts` из имени папки"
    ],
    "correctIndex": 2,
    "explanation": "В Pages Router значения динамических сегментов объединяются в `router.query`. При первом рендере статически оптимизированной страницы `query.id` может кратковременно быть пустым, затем заполняется.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "dynamic-routes"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Разработчик редактирует `next.config.js`, пока уже запущен `next start`, меняя `basePath`. Что должно произойти, прежде чем новое значение будет использовано?\nnext.config.js\n\n```\nmodule.exports = { basePath: \"/shop\" };\n```",
    "options": [
      "Ничего; браузеры получают конфиг вживую",
      "Нужно очистить только кэш браузера",
      "Его перезагружает только hot reload в `next dev`",
      "Production-сервер нужно перезапустить, поскольку конфиг загружается при старте"
    ],
    "correctIndex": 3,
    "explanation": "`next.config.js` оценивается Node.js при запуске сервера или сборке, а не передаётся потоком запущенным серверам. Изменение опций, таких как `basePath`, поэтому требует перезапуска или пересборки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "При этой конфигурации куда попадает запрос браузера на `/about`?\nnext.config.js\n\n```\nmodule.exports = { trailingSlash: true };\n```",
    "options": [
      "Перенаправляется на `/about/`",
      "Внутренне отдаётся из `/`",
      "Отвечает 404",
      "Переписывается на `/about.html`"
    ],
    "correctIndex": 0,
    "explanation": "Включение `trailingSlash` заставляет Next.js перенаправлять URL без слэша на его форму с завершающим слэшем. Целевая страница затем рендерится по `/about/`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "routing"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "После production-сборки `.env.local` меняет `NEXT_PUBLIC_API_URL` с `https://v1.example.com` на `https://v2.example.com`, а запущенный сервер не пересобирается. Какой URL используют браузерные компоненты?\n.env.local\n\n```\nNEXT_PUBLIC_API_URL=https://v2.example.com\n```",
    "options": [
      "Всегда сразу новый URL v2",
      "URL v1, вшитый при сборке, до пересборки приложения",
      "Никакой URL, поскольку публичные переменные существуют только при сборке",
      "Случайное значение на каждый запрос"
    ],
    "correctIndex": 1,
    "explanation": "Значения `NEXT_PUBLIC_` вшиваются в клиентский бандл при сборке. Редактирование `.env.local` после этого не меняет уже собранный production-бандл до его пересборки.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Что в текущих версиях Next.js страница должна сделать перед чтением slug?\napp/docs/[slug]/page.tsx\n\n```\nexport default function Page({ params }) {\n  return <h1>{params.slug}</h1>;\n}\n```",
    "options": [
      "Читать его только из `useSearchParams`",
      "Вызывать `params()` как функцию",
      "Ожидать (await) prop `params` со значением Promise, чтобы получить `{ slug }`",
      "Импортировать его из `next/headers`"
    ],
    "correctIndex": 2,
    "explanation": "Текущие версии App Router передают `params` как Promise в страницах, макетах и route handlers. Компонент должен дождаться его (await), прежде чем деструктурировать значения, такие как `slug`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Какой URL рендерит этот файл страницы?\napp/shop/[category]/item/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { category, id } = await params;\n  return <p>{category}-{id}</p>;\n}\n```",
    "options": [
      "Только `/shop/item`",
      "`/item/42`",
      "Буквально `/shop/[category]/item/[id]`",
      "`/shop/shoes/item/42` с показом `shoes-42`"
    ],
    "correctIndex": 3,
    "explanation": "Каждая папка в скобках вносит один динамический сегмент, поэтому `/shop/shoes/item/42` даёт `category=\"shoes\"` и `id=\"42\"`. Буквальные имена в скобках никогда не появляются в URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Для `/dashboard/billing` в каком порядке рендерятся эти макеты?\\napp/dashboard/layout.tsx renders <section>Dashboard{children}</section>\\napp/dashboard/billing/layout.tsx renders <div>Billing{children}</div>\\napp/dashboard/billing/page.tsx renders <p>Pay</p>",
    "options": [
      "Корень, затем раздел Dashboard, затем div Billing, затем Pay",
      "Div Billing, затем раздел Dashboard, затем Pay",
      "Только Pay",
      "Dashboard и Billing параллельно, без вложенности"
    ],
    "correctIndex": 0,
    "explanation": "Макеты-предки оборачивают сегменты-потомков, поэтому раздел dashboard окружает div billing, который окружает содержимое страницы. Визуальный порядок следует этой вложенности.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Что происходит для `/items/3` при этой конфигурации?\napp/items/[id]/page.tsx\n\n```\nexport const dynamicParams = false;\nexport async function generateStaticParams() {\n  return [{ id: \"1\" }, { id: \"2\" }];\n}\nexport default function Page() { return <p>Item</p>; }\n```",
    "options": [
      "Рендерится по запросу и затем кэшируется",
      "Возвращает страницу not-found, поскольку сгенерированы только id 1 и 2",
      "Перенаправляет на `/items/1`",
      "Рендерится с id `3` из query-строки"
    ],
    "correctIndex": 1,
    "explanation": "При `dynamicParams = false` для этого статического маршрута существуют только пути, возвращённые `generateStaticParams`. Любой другой id не генерируется по запросу и уходит в not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Какие URL соответствуют этой странице обязательного catch-all?\napp/files/[...path]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { path } = await params;\n  return <p>{path.join(\"/\")}</p>;\n}\n```",
    "options": [
      "Только `/files`",
      "Каждый URL на сайте",
      "`/files/a/b` показывает `a/b`, но `/files` сам по себе не соответствует",
      "Только URL с буквальным `[...path]`"
    ],
    "correctIndex": 2,
    "explanation": "Обязательный catch-all захватывает один или несколько завершающих сегментов как массив. Поэтому `/files/a/b` рендерит `a/b`, а для `/files` нужна необязательная форма catch-all.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Какие URL создают эти страницы групп маршрутов?\\napp/(admin)/dashboard/page.tsx\\napp/(marketing)/page.tsx",
    "options": [
      "`/admin/dashboard` и `/marketing`",
      "`/dashboard`, только если есть ссылка",
      "Обе являются скрытыми группами маршрутов без URL",
      "Они создают `/dashboard` и `/`"
    ],
    "correctIndex": 3,
    "explanation": "Имена групп в скобках опускаются из пути URL. Поэтому панель администратора — это `/dashboard`, а корневая страница marketing — это `/`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Что заполняет prop `panel` в этом макете?\napp/layout.tsx\n\n```\nexport default function Layout({ children, panel }) {\n  return <main>{children}<aside>{panel}</aside></main>;\n}\napp/@panel/page.tsx renders <p>Filters</p>\n```",
    "options": [
      "Содержимое `@panel/page.tsx` — «Filters» — в aside",
      "Содержимое корневого `page.tsx`",
      "Ничего, поскольку слотам нужен клиентский компонент",
      "`loading.tsx` из корня приложения"
    ],
    "correctIndex": 0,
    "explanation": "Папка с именем `@panel` становится prop `panel` макета в её родительском сегменте. Next.js рендерит соответствующую страницу этого слота там рядом с `children`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Пользователь программно переходит с `/feed` на `/feed/item/9`, затем жёстко загружает `/feed/item/9` в новой вкладке. Что отличается?\\napp/feed/(.)item/[id]/page.tsx renders a <dialog> overlay",
    "options": [
      "В обоих случаях всегда показывается одна и та же полная страница",
      "Программная навигация открывает перехватывающий диалог поверх ленты, а жёсткая загрузка рендерит каноническую страницу элемента",
      "Жёсткая загрузка показывает диалог, а программная навигация заменяет ленту",
      "Ни одна навигация не соответствует URL"
    ],
    "correctIndex": 1,
    "explanation": "Перехватывающие маршруты применяются к клиентским переходам, достигающим цели из соответствующего контекста. Прямая загрузка не имеет контекста ленты, поэтому Next.js рендерит настоящий маршрут элемента вместо оверлея.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "На какой URL указывает эта ссылка?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href={{ pathname: \"/docs/[slug]\", query: { slug: \"intro\" } }}>Intro</Link>;\n}\n```",
    "options": [
      "`/docs/intro?slug=intro`",
      "`/docs/[slug]?slug=intro`",
      "`/docs/intro`",
      "`/` поскольку динамические href не поддерживаются"
    ],
    "correctIndex": 2,
    "explanation": "Для динамического pathname Next.js подставляет значения query, соответствующие сегментам в скобках, в путь. Оставшиеся записи query, если есть, будут добавлены как search-параметры.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Что происходит при клике по этой кнопке?\n\n```\n\"use client\"\nimport { useRouter } from \"next/navigation\";\nexport default function Back() {\n  const router = useRouter();\n  return <button onClick={() => router.back()}>Back</button>;\n}\n```",
    "options": [
      "Переходит на `/`",
      "Добавляет новую запись истории для текущей страницы",
      "Обновляет только серверные данные",
      "Перемещается к предыдущей записи в истории браузера, если она есть"
    ],
    "correctIndex": 3,
    "explanation": "`router.back()` делегирует стеку истории браузера, двигаясь назад при наличии записи. Он не создаёт запасной маршрут, когда пользователь попал прямо на страницу.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Запрос на `/api/users` приходит с этой конфигурацией. Что его обслуживает и какой URL видит пользователь?\nnext.config.js\n\n```\nmodule.exports = {\n  async rewrites() {\n    return [{ source: \"/api/:path*\", destination: \"https://backend.example.com/:path*\" }];\n  }\n};\n```",
    "options": [
      "Бэкенд по адресу `https://backend.example.com/users` обслуживает его внутренне, а URL браузера остаётся `/api/users`",
      "Браузер перенаправляется на домен бэкенда",
      "Next.js возвращает собственную страницу 404",
      "Запрос отклоняется, поскольку назначения должны быть локальными"
    ],
    "correctIndex": 0,
    "explanation": "Rewrite проксирует соответствующие пути на назначение, не меняя URL браузера. Подстановочные сегменты пересылаются в путь назначения.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "next-config"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Откуда берётся счётчик и где он отображается?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const total = await db.count(\"orders\");\n  return <Badge total={total} />;\n}\napp/badge.tsx\n\"use client\"\nexport default function Badge({ total }) { return <p>{total}</p>; }\n```",
    "options": [
      "Браузер напрямую запрашивает базу данных перед показом бейджа",
      "Сервер запрашивает базу данных и передаёт сериализуемое число клиентскому бейджу",
      "Бейдж рендерится навсегда только на сервере",
      "Счётчик по умолчанию хранится в cookie"
    ],
    "correctIndex": 1,
    "explanation": "Страница Server Component ожидает базу данных на сервере и передаёт обычное число через границу. Клиентский бейдж затем рендерится и гидратируется с этим значением.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Что идёт не так с этим файлом при production-сборке?\napp/widget.tsx\n\n```\n\"use client\"\nimport { querySecret } from \"./db\";\nexport default function Widget() { return <p>{querySecret()}</p>; }\n```",
    "options": [
      "Ничего; клиентские компоненты могут безопасно импортировать модули базы данных",
      "Виджет автоматически становится Server Component",
      "Клиентский бандл пытается включить серверный код базы данных, который Next.js отклоняет или который утекает клиенту",
      "Перестаёт работать только CSS"
    ],
    "correctIndex": 2,
    "explanation": "Всё, что импортируется Client Component, бандлится для браузера, включая транзитивные серверные модули. Импорт клиента базы данных там нарушает границу и ставит секреты под риск.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Как выполняются эти две независимые выборки?\n\n```\nasync function getUser() { return fetch(\"https://api.example.com/me\").then(r => r.json()); }\nasync function getPosts() { return fetch(\"https://api.example.com/posts\").then(r => r.json()); }\nexport default async function Page() {\n  const user = await getUser();\n  const posts = await getPosts();\n  return <p>{user.name} {posts.length}</p>;\n}\n```",
    "options": [
      "Параллельно автоматически",
      "Только на клиенте после гидратации",
      "Из Data Cache без запросов",
      "Последовательно водопадом, поскольку второе ожидание начинается после разрешения первого"
    ],
    "correctIndex": 3,
    "explanation": "Ожидание `getUser()` перед вызовом `getPosts()` сериализует два независимых запроса. Запуск обоих промисов сначала и ожидание их вместе позволил бы им выполняться параллельно.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "performance"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Два Server Components выполняют выборку одного URL этим способом в рамках одной последовательности production-запросов. Что происходит при второй выборке?\n\n```\nawait fetch(\"https://api.example.com/config\", { cache: \"force-cache\" })\n```",
    "options": [
      "Кэшированный ответ Data Cache используется повторно без ещё одного сетевого запроса",
      "Каждый раз форсируется браузерный запрос",
      "Fetch всегда выбрасывает ошибку в production",
      "Next.js добавляет query-параметр сброса кэша"
    ],
    "correctIndex": 0,
    "explanation": "`force-cache` хранит ответ в Data Cache с ключом по URL и опциям. Более поздние одинаковые выборки могут обслуживаться из этого кэша до удаления записи ревалидацией.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "После того как это действие сохраняет продукт, когда обновляется помеченный список продуктов?\n\n```\n\"use server\"\nimport { revalidateTag } from \"next/cache\";\nexport async function saveProduct() {\n  await db.updateProduct();\n  revalidateTag(\"products\");\n}\n// fetch for products uses next: { tags: [\"products\"] }\n```",
    "options": [
      "Только после следующего деплоя",
      "Записи с тегом `products` инвалидируются, поэтому следующий запрос повторно их получит",
      "Браузер должен жёстко обновить каждого клиента",
      "Тег удаляется и со всех других маршрутов тоже"
    ],
    "correctIndex": 1,
    "explanation": "`revalidateTag(\"products\")` очищает записи Data Cache с этим тегом. Следующая соответствующая выборка возвращается к источнику и заново заполняет кэш.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Какие страницы существуют, когда завершается `next build` для этого маршрута?\napp/categories/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"shoes\" }, { name: \"hats\" }];\n}\nexport default function Page() { return <p>Category</p>; }\n```",
    "options": [
      "Никаких страниц; params должны идти только из URL",
      "Только `/categories`",
      "Предварительно рендерятся `/categories/shoes` и `/categories/hats`",
      "Каждая категория в базе данных, указана она или нет"
    ],
    "correctIndex": 2,
    "explanation": "`generateStaticParams` перечисляет конкретные пути для динамического сегмента при сборке. Next.js предварительно рендерит именно возвращённые комбинации и строит остальные по запросу, если не ограничено.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Страница рендерит `{Date.now()}` и экспортирует `revalidate = 10`. Посетитель приходит при t=11, затем другой приходит после регенерации. Что они видят?\n\n```\nexport const revalidate = 10;\nexport default function Page() { return <p>{Date.now()}</p>; }\n```",
    "options": [
      "Оба ждут пересборки и видят одно и то же время",
      "Оба видят ошибку 500",
      "Первый видит ровно t=11, а второй не видит страницы",
      "Посетитель при t=11 видит устаревшее кэшированное время, а более поздний посетитель видит регенерированное время"
    ],
    "correctIndex": 3,
    "explanation": "После истечения интервала ISR отдаёт устаревшую кэшированную страницу, регенерируя её в фоне. Следующий запрос после этой регенерации получает свежую метку времени.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Что посетитель видит первым для этой страницы?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Reports</h1><Suspense fallback={<p>Crunching numbers…</p>}><SlowChart /></Suspense></main>;\n}\n```",
    "options": [
      "Заголовок плюс «Crunching numbers…», пока диаграмма передаётся потоком",
      "Пустую страницу до завершения диаграммы",
      "Только диаграмму, без заголовка",
      "Страницу ошибки, поскольку Suspense нужен клиентский компонент"
    ],
    "correctIndex": 0,
    "explanation": "Оболочка с заголовком готова сразу, а неразрешённая диаграмма заменена её fallback. Потоковая передача затем подменяет диаграмму, не переотправляя заголовок.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Что возвращает `GET /api/region` для запроса с `x-region: eu-west`?\napp/api/region/route.ts\n\n```\nexport const runtime = \"edge\";\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ region: h.get(\"x-region\") });\n}\n```",
    "options": [
      "Ошибка файловой системы, поскольку у edge нет заголовков",
      "`{ \"region\": \"eu-west\" }` с использованием веб-стандартных API, доступных на edge",
      "Всегда `{ \"region\": null }`, поскольку заголовки только для Node",
      "HTML-страницу, отрендеренную React"
    ],
    "correctIndex": 1,
    "explanation": "Edge Runtime поддерживает `headers()` и веб-стандартную обработку запросов, поэтому обработчик может прочитать пересланный заголовок и вернуть JSON. Ограничение edge убирает модули только Node.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "headers"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Какой ответ даёт `POST /api/notes` с JSON `{\"title\":\"Hi\"}`?\napp/api/notes/route.ts\n\n```\nexport async function POST(request) {\n  const body = await request.json();\n  return Response.json({ title: body.title }, { status: 201 });\n}\n```",
    "options": [
      "Отрендеренную React-страницу заметки",
      "Редирект на `/`",
      "HTTP 201 с JSON `{ \"title\": \"Hi\" }`",
      "HTTP 200 с URL запроса обычным текстом"
    ],
    "correctIndex": 2,
    "explanation": "Экспортированный обработчик `POST` разбирает тело JSON и возвращает его в `Response.json` со статусом 201. Route Handlers возвращают HTTP-ответы напрямую, а не JSX.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "api-routes"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Что возвращает `GET /api/users/7` из этого обработчика Pages Router?\npages/api/users/[id].ts\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```",
    "options": [
      "`{ \"id\": \"users\" }`",
      "`{ \"id\": undefined }`",
      "HTML-страницу 404",
      "`{ \"id\": \"7\" }`"
    ],
    "correctIndex": 3,
    "explanation": "Динамический сегмент `[id]` объединяется в `req.query`, поэтому обработчик отдаёт `\"7\"` как JSON со статусом 200. API-обработчики Pages используют сигнатуру `(req, res)`.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Где и как выполняется `saveName`, когда клиентская кнопка его вызывает?\n\n```\n// app/actions.ts\n\"use server\"\nexport async function saveName(name) { return { saved: name }; }\n// app/button.tsx\n\"use client\"\nimport { saveName } from \"./actions\";\n<button onClick={async () => { await saveName(\"Ada\"); }}>\n```",
    "options": [
      "На сервере как POST-подобный вызов, возвращая `{ saved: \"Ada\" }` вызывающему",
      "Полностью в браузере, включая тело функции",
      "Только при `next build`",
      "Как рендер статической страницы"
    ],
    "correctIndex": 0,
    "explanation": "Импорт модуля `\"use server\"` в Client Component создаёт вызываемую ссылку; тело функции по-прежнему выполняется на сервере. Его возвращаемое значение сериализуется обратно клиенту.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Proxy добавляет заголовок этим способом. Что может прочитать серверный код ниже по цепочке в том же запросе?\n\n```\nconst h = new Headers(request.headers);\nh.set(\"x-forwarded-role\", \"admin\");\nreturn NextResponse.next({ request: { headers: h } });\n```",
    "options": [
      "Ничего; заголовки отбрасываются после Proxy",
      "Заголовок `x-forwarded-role: admin` через `headers()` в серверном коде",
      "Только cookie, установленные браузером",
      "Исходный путь URL в cookie"
    ],
    "correctIndex": 1,
    "explanation": "Пересылка изменённых заголовков запроса с помощью `NextResponse.next({ request: { headers } })` делает их видимыми страницам и Route Handlers. Это распространённый способ передачи идентичности от Proxy приложению.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "У этой формы два отмеченных флажка с именем `tag`. Что действие получает для них?\n\n```\nasync function create(formData) {\n  \"use server\";\n  const tags = formData.getAll(\"tag\");\n  await save(tags);\n}\n<form action={create}>\n  <input type=\"checkbox\" name=\"tag\" value=\"react\" defaultChecked />\n  <input type=\"checkbox\" name=\"tag\" value=\"next\" defaultChecked />\n</form>\n```",
    "options": [
      "Только строку `reactnext`",
      "Один объект `File`",
      "`[\"react\", \"next\"]` из `getAll(\"tag\")`",
      "Пустой массив, поскольку флажки — это клиентское состояние"
    ],
    "correctIndex": 2,
    "explanation": "Поля формы с одинаковыми именами отправляют повторяющиеся записи, и `getAll` собирает их по порядку. Поэтому действие сохраняет оба отмеченных значения тега.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "После ответа этого Route Handler где появляется cookie `session`?\n\n```\nimport { cookies } from \"next/headers\";\nexport async function POST() {\n  (await cookies()).set(\"session\", \"abc\", { httpOnly: true, path: \"/\" });\n  return Response.json({ ok: true });\n}\n```",
    "options": [
      "В `document.cookie` для чтения JavaScript",
      "Внутри тела JSON-ответа",
      "Только в заголовках запроса того же ответа",
      "В заголовке ответа `Set-Cookie`, отправленном браузеру"
    ],
    "correctIndex": 3,
    "explanation": "Установка cookie в Route Handler заставляет Next.js отправить `Set-Cookie` в ответе. Поскольку она `httpOnly`, браузерный JavaScript не может прочитать её значение, хотя браузер её хранит и отправляет.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Что сообщает этот обработчик для клиента с `user-agent: TestBot/1.0`?\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const ua = (await headers()).get(\"user-agent\");\n  return Response.json({ ua });\n}\n```",
    "options": [
      "`{ \"ua\": \"TestBot/1.0\" }`",
      "`{ \"ua\": null }`, поскольку user-agent вырезается",
      "HTML страницы для маршрута",
      "404, поскольку Route Handlers не могут читать заголовки"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` открывает входящие заголовки запроса Route Handlers, включая `user-agent`. Обработчик отдаёт это значение как JSON.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Какой `<title>` рендерит дочерняя страница с заголовком «Shoes» под этим макетом?\n\n```\nexport const metadata = { title: { default: \"Shop\", template: \"%s — Shop\" } };\nexport default function Layout({ children }) { return children; }\n```",
    "options": [
      "`Shop`",
      "`Shoes — Shop`",
      "`Shoes` без суффикса никогда",
      "Буквально `%s — Shop`"
    ],
    "correctIndex": 1,
    "explanation": "Родительский шаблон интерполирует дочерний заголовок в `%s`, давая `Shoes — Shop`. Значение `default` применяется только когда дочерний сегмент не определяет собственный заголовок.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "На телефоне шириной 390px какой кандидат предпочитает это значение `sizes` для hero-изображения на всю ширину?\n\n```\n<Image src=\"/hero.png\" alt=\"Hero\" fill sizes=\"(max-width: 600px) 100vw, 400px\" />\n```",
    "options": [
      "Всегда самое большое оригинал, на каждом устройстве",
      "Только кандидат 400px, даже на телефонах",
      "Кандидат размером на всю ширину вьюпорта на маленьких экранах",
      "Никакого адаптивного кандидата; fill отключает оптимизацию"
    ],
    "correctIndex": 2,
    "explanation": "`sizes` сообщает браузеру, какой ширины изображение будет рендериться на каждом брейкпоинте. На телефоне медиаусловие соответствует `100vw`, поэтому кандидат шириной вьюпорта уместен вместо десктопного размера 400px.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "После рендеринга этого макета, во что разрешается `var(--font-brand)` в CSS?\n\n```\nimport localFont from \"next/font/local\";\nconst brand = localFont({ src: \"./Brand.woff2\", variable: \"--font-brand\" });\nexport default function Layout({ children }) {\n  return <html className={brand.variable}><body>{children}</body></html>;\n}\n```",
    "options": [
      "В буквальный текст `Brand.woff2`",
      "В цвет, импортированный из `globals.css`",
      "В пустое значение до запуска JavaScript",
      "В сгенерированный font-family для Brand, доступный CSS через переменную"
    ],
    "correctIndex": 3,
    "explanation": "Опция `variable` присваивает сгенерированный шрифт классу HTML, который определяет CSS-переменную. Стили затем могут использовать `font-family: var(--font-brand)` где угодно под этим элементом.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Когда этот скрипт загружается относительно интерактивности страницы?\n\n```\nimport Script from \"next/script\";\nexport default function Page() {\n  return <Script src=\"https://example.com/analytics.js\" strategy=\"afterInteractive\" />;\n}\n```",
    "options": [
      "После гидратации, без блокировки первой отрисовки",
      "До отправки любого HTML, в блокирующей парсер позиции `<head>`",
      "Только когда сработало событие window `load` и главный поток простаивает",
      "Никогда; `afterInteractive` недопустим"
    ],
    "correctIndex": 0,
    "explanation": "`afterInteractive` загружает скрипт после гидратации страницы, поэтому он не блокирует начальный рендеринг. Это подходит аналитике и виджетам, не нужным для первой отрисовки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Что включает утилиты Tailwind, такие как `className=\"flex p-4\"`, в этом проекте App Router?\n\n```\n// app/globals.css\n@import \"tailwindcss\";\n// app/layout.tsx\nimport \"./globals.css\";\n```",
    "options": [
      "Компонент `next/script`",
      "Импорт stylesheet Tailwind один раз в глобальном CSS корневого макета с обработкой при сборке",
      "Добавление классов в `public/tailwind.js`",
      "Импорт Tailwind отдельно в каждый компонент"
    ],
    "correctIndex": 1,
    "explanation": "Глобальный CSS, импортированный в корневом макете, применяется ко всему приложению. Импорт Tailwind в `globals.css` обрабатывается при сборке, делая его утилитарные классы доступными по именам в компонентах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Эта страница панели управления выбрасывает ошибку при рендеринге. Что видит пользователь и что происходит с `/about`?\n\n```\n// app/dashboard/error.tsx\n\"use client\"\nexport default function Error() { return <p>Dashboard failed</p>; }\n// app/dashboard/page.tsx throws new Error(\"boom\")\n```",
    "options": [
      "Всё приложение показывает пустой экран",
      "`/about` также показывает «Dashboard failed»",
      "Сегмент dashboard показывает «Dashboard failed», а несвязанные маршруты рендерятся нормально",
      "Next.js молча рендерит пустую панель"
    ],
    "correctIndex": 2,
    "explanation": "`error.tsx` — это клиентская граница ошибок с областью действия своего сегмента. Навигация к соседнему маршруту вне этого сегмента не затронута.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Пока эта страница ожидает свои данные, что показывается для `/feed`?\n\n```\n// app/feed/loading.tsx\nexport default function Loading() { return <p>Loading feed…</p>; }\n// app/feed/page.tsx\nexport default async function Page() {\n  const data = await fetchData();\n  return <p>{data}</p>;\n}\n```",
    "options": [
      "Пустой документ до поступления данных",
      "Страница ошибки корневого макета",
      "Предыдущая страница, замороженная без обратной связи",
      "«Loading feed…» в сегменте feed, пока страница разрешается"
    ],
    "correctIndex": 3,
    "explanation": "`loading.tsx` оборачивает сегмент в границу Suspense, поэтому навигация сразу показывает его UI. Общий макет вокруг него остаётся смонтированным и интерактивным.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Что рендерится для `/products/missing`?\n\n```\n// app/products/[id]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/products/[id]/not-found.tsx renders <p>No such product</p>\n```",
    "options": [
      "«No such product» из ближайшего `not-found.tsx` со статусом 404",
      "Успешную страницу 200 с пустым заголовком",
      "Границу ошибок панели управления",
      "Редирект на `/products`, который браузер следует автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Вызов `notFound()` выбрасывает специальный сигнал not-found, рендеря ближайший `not-found.tsx` со статусом 404. Этот файл с узкой областью действия выигрывает у файла уровня приложения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Что утверждает этот тест Playwright при выполнении против `npm run start`?\n\n```\nimport { test, expect } from \"@playwright/test\";\ntest(\"home title\", async ({ page }) => {\n  await page.goto(\"/\");\n  await expect(page).toHaveTitle(/Shop/);\n});\n```",
    "options": [
      "Что сборка не содержит ошибок TypeScript",
      "Что заголовок документа главной страницы соответствует /Shop/",
      "Что Server Action возвращает JSON",
      "Что каждое изображение имеет ширину и высоту"
    ],
    "correctIndex": 1,
    "explanation": "Playwright управляет настоящим браузером, переходит на отданную production-страницу и утверждает её заголовок. Веб-сервер должен работать по настроенному базовому URL, чтобы тест мог до неё добраться.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "При `output: \"standalone\"` какая команда обслуживает сгенерированный `server.js` в контейнере?\n\n```\n// Dockerfile excerpt\nCOPY .next/standalone ./\nCMD [\"node\", \"server.js\"]\n```",
    "options": [
      "`next export` вообще без сервера",
      "`npm run dev` в production-режиме",
      "`node server.js` из папки standalone-вывода",
      "`next build` при каждом старте контейнера"
    ],
    "correctIndex": 2,
    "explanation": "Standalone-вывод создаёт самодостаточный `server.js` плюс отслеженные зависимости. Контейнеры запускают эту точку входа Node вместо вызова `next start` на полном проекте.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Почему это hero-изображение использует `priority`?\n\n```\nimport Image from \"next/image\";\nexport default function Page() {\n  return <Image src=\"/hero.png\" alt=\"Hero\" width={1200} height={600} priority />;\n}\n```",
    "options": [
      "Делает изображение Client Component",
      "Отключает адаптивное изменение размера",
      "Превращает PNG в шрифт",
      "Предзагружает вероятное изображение наибольшей содержательной отрисовки вместо ленивой загрузки"
    ],
    "correctIndex": 3,
    "explanation": "`priority` предзагружает изображение и исключает его из ленивой загрузки, улучшая наибольшую содержательную отрисовку для медиа выше сгиба. Его следует резервировать для первого hero, а не для каждого изображения.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "После `npm run build` что делает эта команда?\n\n```\n{ \"scripts\": { \"start\": \"next start -p 4000\" } }\n```",
    "options": [
      "Запускает production-сервер на порту 4000",
      "Запускает dev-сервер с hot reload",
      "Пересобирает проект в `out/`",
      "Запускает тестовый набор"
    ],
    "correctIndex": 0,
    "explanation": "`next start -p 4000` отдаёт существующую production-сборку, здесь на порту 4000. Он ожидает, что `next build` предварительно создал вывод `.next`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Какой из этих файлов создаёт публичный маршрут?\\n- src/components/SearchBox.tsx\\n- src/app/search/page.tsx\\n- src/lib/format.ts\\n- public/banner.png",
    "options": [
      "`src/components/SearchBox.tsx`",
      "`src/app/search/page.tsx`, отдающий `/search`",
      "`public/banner.png`, отдающий `/search`",
      "Ни один из них не создаёт маршрут"
    ],
    "correctIndex": 1,
    "explanation": "Только файл `page` внутри `app` определяет маршрут; компоненты, библиотеки и публичные ассеты — вспомогательные файлы. Баннер отдаётся по `/banner.png`, а не как страница.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Счётчик живёт в `app/shop/template.tsx`. При навигации с `/shop/shoes` на `/shop/hats` — что происходит со счётчиком?\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Template({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}{n}</div>;\n}\n```",
    "options": [
      "Сохраняет значение, как макет",
      "Хранится в query-строке URL",
      "Сбрасывается до 0, поскольку template перемонтируются при навигации",
      "Автоматически увеличивается при каждой навигации"
    ],
    "correctIndex": 2,
    "explanation": "Template создаёт новый экземпляр компонента для каждой навигации к дочернему сегменту, поэтому его локальное состояние сбрасывается. Макеты, напротив, сохраняют состояние при навигациях между соседними сегментами.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Какой файл в проекте Pages Router может добавить атрибут `lang=\"en\"` к `<html>`?\\npages/_app.tsx wraps every page\\npages/_document.tsx extends ServerDocument methods such as getInitialProps",
    "options": [
      "`pages/_app.tsx`, поскольку он оборачивает страницы",
      "Любой компонент страницы через `useEffect`",
      "Макет в App Router, автоматически объединяемый",
      "`pages/_document.tsx`, который управляет серверным документом"
    ],
    "correctIndex": 3,
    "explanation": "`_document` — единственный файл Pages Router, которому разрешено настраивать начальные `<html>` и `<body>` на сервере. `_app` компонует компоненты страниц внутри этого документа.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "project-structure"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "При этой конфигурации какой статус и местоположение получает `GET /old/guide`?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old/:path*\", destination: \"/new/:path*\", permanent: true }];\n  }\n};\n```",
    "options": [
      "Редирект 308 на `/new/guide`",
      "Rewrite 200, отдающий `/old/guide` без изменений",
      "Редирект 307 на `/`",
      "404 со страницы not-found"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` отправляет кэшируемый 308, а подстановка `:path*` переносит `guide` из источника в назначение. Затем браузер запрашивает новый URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "На какие возможности React опирается модель рендеринга App Router?",
    "options": [
      "Только классовые компоненты и `componentDidMount`",
      "Server Components, Server Actions и потоковая передача с Suspense",
      "Манипуляцию DOM через refs к документу",
      "Только серверный рендеринг `_app` Pages Router"
    ],
    "correctIndex": 1,
    "explanation": "App Router построен на возможностях React для серверного рендеринга: Server Components, Server Actions и потоковая передача на основе Suspense. Client Components добавляются на явных границах внутри этой модели.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Для чего используется `instrumentation.ts` при запуске сервера Next.js?",
    "options": [
      "Определения корневого макета",
      "Хранения публичных ассетов",
      "Регистрации мониторинга или телеметрии, такой как OpenTelemetry, при старте сервера",
      "Замены `next.config.js`"
    ],
    "correctIndex": 2,
    "explanation": "Хук инструментирования выполняется один раз при старте экземпляра сервера, что делает его местом инициализации OpenTelemetry, отчётов об ошибках или других интеграций наблюдаемости. Он не определяет маршруты или конфигурацию.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "configuration"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Какие возможности специфичны для файловых соглашений App Router, а не Pages Router?",
    "options": [
      "Файловая навигация `<Link>`",
      "Отдача статических файлов из `public`",
      "Выборка данных через `getStaticProps`",
      "Параллельные и перехватывающие маршруты, определяемые папками `@slot` и `(.)`"
    ],
    "correctIndex": 3,
    "explanation": "Слоты и перехватывающие папки — соглашения App Router, компонующие макет из нескольких деревьев маршрутов. У Pages Router нет ни одного из этих соглашений.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Когда выполняется `getServerSideProps` в Pages Router?",
    "options": [
      "При каждом запросе на сервере, передавая свежие props странице",
      "Только один раз при сборке",
      "Только в браузере после гидратации",
      "Только внутри API-маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "`getServerSideProps` выполняется на каждый запрос и сериализует возвращённые им props в страницу. Это исключает страницу из статической оптимизации в пользу данных времени запроса.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Какие формы может принимать `next.config.js`?",
    "options": [
      "Только JSON-файл, разбираемый браузером",
      "Модуль конфига на JavaScript или TypeScript, включая async-функцию, возвращающую объект конфига",
      "Только переменные окружения",
      "CSS-файл с комментарием конфига"
    ],
    "correctIndex": 1,
    "explanation": "Конфиг — это модуль Node и может экспортировать объект напрямую или async-функцию, которая его вычисляет. Такая гибкость позволяет ему читать переменные окружения при старте.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что делает `compiler: { removeConsole: { exclude: ['error'] } }` при production-сборке?",
    "options": [
      "Удаляет React из бандла",
      "Записывает каждый вызов console в файл",
      "Вырезает вызовы console, кроме `console.error`, при компиляции",
      "Отключает всю обработку ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Опция компилятора использует преобразования при сборке, чтобы вырезать допустимые вызовы `console.*` из production-вывода, сохраняя исключённые категории. Это настройка компилятора, а не runtime-логгер.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "performance"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Почему значение `NEXT_PUBLIC_` не является runtime-переключателем для задеплоенного клиентского бандла?",
    "options": [
      "Потому что браузер удаляет неизвестные переменные",
      "Потому что публичные переменные шифруются при хранении",
      "Потому что их читает только middleware",
      "Потому что Next.js вшивает их при сборке, поэтому их изменение требует пересборки, чтобы достигнуть бандла"
    ],
    "correctIndex": 3,
    "explanation": "Публичные значения подставляются в клиентский код при сборке бандла. Одно лишь изменение окружения во время выполнения не может переписать код, уже доставленный браузерам.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "deployment"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Какой риск несёт `typescript.ignoreBuildErrors: true`?",
    "options": [
      "Ошибки типов перестают ронять `next build`, поэтому сломанные типы могут уйти незамеченными",
      "TypeScript удаляется из проекта",
      "Каждая страница становится динамической",
      "Runtime-ошибки становятся невозможны"
    ],
    "correctIndex": 0,
    "explanation": "Игнорирование ошибок сборки лишь подавляет сигнал на этапе сборки; лежащие в основе несоответствия типов остаются в исходниках. Это должен быть временный запасной выход, а не постоянная настройка.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Как определяется таблица маршрутов App Router по сравнению с рукописным конфигом роутера?",
    "options": [
      "Массивом строк путей в `next.config.js`",
      "Иерархией папок и специальных файлов под `app`",
      "Записями в клиентском объекте маршрутов",
      "Именами CSS-модулей"
    ],
    "correctIndex": 1,
    "explanation": "Папки, динамические сегменты, группы и специальные файлы под `app` образуют дерево маршрутов. Центрального массива маршрутов, который нужно синхронизировать, нет.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Может ли макет быть асинхронным Server Component, выбирающим общие данные?",
    "options": [
      "Нет; макеты должны быть синхронными",
      "Нет; выбирать могут только страницы",
      "Да; макеты могут ожидать серверные данные и передавать их вложенным серверным или клиентским потомкам",
      "Только через `getServerSideProps`"
    ],
    "correctIndex": 2,
    "explanation": "Макеты рендерятся на сервере по умолчанию и могут быть `async`, поэтому они могут один раз загрузить данные сессии или навигации для своего поддерева. Потомки по-прежнему поступают через props.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Как в текущих версиях Next.js Route Handlers получают значения динамических сегментов?",
    "options": [
      "Как props компоненту React",
      "Из `req.query` запроса в стиле Pages",
      "Только из строки URL, без API",
      "Как второй аргумент `context`, чей `params` — Promise, который нужно дождаться"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик, такой как `GET(request, context)`, получает `context.params` как Promise в текущих версиях. Его ожидание даёт значения сегментов для этого запроса.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "route-handlers"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Что такое `params.slug` для `/docs` при необязательном catch-all `[[...slug]]`?",
    "options": [
      "`undefined`, поскольку сегменты не захвачены",
      "Всегда пустая строка",
      "Массив `[\"docs\"]`",
      "`null` с редиректом"
    ],
    "correctIndex": 0,
    "explanation": "Необязательный catch-all соответствует родительскому пути без захваченных сегментов, оставляя `slug` неопределённым. Код должен обрабатывать этот случай, а не предполагать наличие массива.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Зачем проекту давать разным группам маршрутов разные корневые макеты?",
    "options": [
      "Чтобы дублировать одну и ту же главную страницу",
      "Чтобы предоставлять разные оболочки документа, такие как маркетинговый сайт и аутентифицированное приложение, в отдельных деревьях URL",
      "Чтобы отключить App Router",
      "Чтобы имена групп появлялись в URL"
    ],
    "correctIndex": 1,
    "explanation": "Каждый корневой макет в группе маршрутов верхнего уровня предоставляет собственные `<html>` и `<body>` для маршрутов под этой группой. Само имя группы остаётся вне URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Что означает независимость слотов параллельных маршрутов?",
    "options": [
      "Они разделяют один файл `page.tsx`",
      "Они должны перемещаться вместе",
      "Каждый слот может соответствовать, загружаться и показывать свой fallback независимо от остальных",
      "Они рендерятся только на клиенте"
    ],
    "correctIndex": 2,
    "explanation": "Слоты — отдельные поддеревья с собственными соответствиями и fallback, поэтому один может обновляться, пока другой сохраняет содержимое. Макет компонует результаты.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "app-router"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Какой перехватывающий префикс достигает сегмента в корне приложения из глубоко вложенной папки?",
    "options": [
      "`(.)`",
      "`(..)`",
      "Только `(..;..)`",
      "`(...)`"
    ],
    "correctIndex": 3,
    "explanation": "Три точки разрешаются в корневой сегмент независимо от глубины вложенности, тогда как группы из одной и двух точек поднимаются на один или два уровня. Это делает соглашение предсказуемым в глубоких деревьях.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Каково поведение предзагрузки по умолчанию production-`Link` на статический маршрут?",
    "options": [
      "Предзагружает, когда ссылка входит во вьюпорт",
      "Никогда не предзагружает",
      "Скачивает весь сайт",
      "Предзагружает только после клика"
    ],
    "correctIndex": 0,
    "explanation": "В production `Link` предзагружает статические маршруты по мере их приближения ко вьюпорту, поэтому навигация ощущается мгновенной. Динамические маршруты по умолчанию предзагружают только свои общие/загрузочные части, если не настроено иное.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Почему `useSearchParams` следует оборачивать в границу Suspense на статически сгенерированной странице?",
    "options": [
      "Чтобы включить Edge Runtime",
      "Потому что иначе search-параметры выводят страницу из статического пререндеринга в клиентский рендеринг",
      "Потому что он возвращает Promise",
      "Потому что он может выполняться только в Route Handlers"
    ],
    "correctIndex": 1,
    "explanation": "Чтение search-параметров на клиенте при пререндеринге форсировало бы клиентский выход из пререндеринга для всей границы. Граница Suspense ограничивает этот выход компонентом, которому нужны значения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Что контролируют фазы rewrite, такие как `beforeFiles`, `afterFiles` и `fallback`?",
    "options": [
      "Порядок загрузки stylesheet",
      "Какие шрифты скачиваются",
      "Когда rewrites проверяются относительно файловых страниц и динамических маршрутов",
      "Как сжимаются изображения"
    ],
    "correctIndex": 2,
    "explanation": "Rewrite фазы `beforeFiles` выполняются до страниц, `afterFiles` — после проверок файловой системы, но до динамических маршрутов, а `fallback` — последней. Фаза решает, выиграет ли настоящая страница или rewrite.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "routing"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Какое преимущество даёт Server Component то, что он является async-функцией?",
    "options": [
      "Может использовать хуки React для выборки",
      "Выполняется в браузере с `await`",
      "Автоматически становится Client Component",
      "Может напрямую ожидать данные при серверном рендеринге"
    ],
    "correctIndex": 3,
    "explanation": "Async Server Components могут ожидать выборки или вызовы базы данных инлайн и рендериться с разрешёнными данными. Для этой серверной работы клиентские эффекты выборки не нужны.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Что происходит с Client Component при начальном серверном ответе?",
    "options": [
      "Предварительно рендерится в HTML на сервере, затем гидратируется в браузере",
      "Полностью пропускается до клика",
      "Всегда выполняется только в веб-воркере",
      "Преобразуется в Server Action"
    ],
    "correctIndex": 0,
    "explanation": "Client Components участвуют в SSR, создавая начальный HTML на сервере, после чего React гидратирует их для интерактивности. Браузера ждёт именно интерактивность, а не рендеринг.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Что делает React `cache()` для функции, вызываемой многократно во время одного серверного рендера?",
    "options": [
      "Хранит её в localStorage",
      "Мемоизирует результаты на запрос, поэтому одинаковые вызовы разделяют одно выполнение",
      "Кэширует её навсегда в Data Cache",
      "Перемещает её на клиент"
    ],
    "correctIndex": 1,
    "explanation": "React `cache()` дедуплицирует вызовы с одинаковыми аргументами на время рендера одного запроса. Он не сохраняет ответы между запросами, как Data Cache.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что хранит Full Route Cache для статического маршрута?",
    "options": [
      "Только сырые таблицы базы данных",
      "Только клиентские cookie",
      "Отрендеренные RSC payload и HTML, чтобы маршрут можно было отдавать без повторного рендеринга",
      "Исходные карты для каждого компонента"
    ],
    "correctIndex": 2,
    "explanation": "Предварительно отрендеренные статические маршруты хранят свой отрендеренный вывод в Full Route Cache и на сервере/CDN. Именно передеплой или ревалидация заменяют этот сохранённый ответ.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Что происходит, когда `revalidatePath('/blog/[slug]', 'page')` вызывается с динамическим шаблоном?",
    "options": [
      "Удаляет папку блога",
      "Перенаправляет каждый URL блога",
      "Очищает историю браузера",
      "Инвалидирует кэшированные страницы, соответствующие этому шаблону динамического маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Передача шаблона маршрута с типом ревалидирует сгенерированные страницы для этого шаблона, а не один буквальный URL. Буквальный путь нацеливался бы только на эту страницу.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Что из этого заставляет маршрут рендериться динамически вместо статического по умолчанию?",
    "options": [
      "Использование API времени запроса, таких как `headers()`, `cookies()` или некэшируемый `fetch`",
      "Экспорт объекта `metadata`",
      "Использование вложенного макета",
      "Добавление файла `loading.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "Зависящие от запроса API включают маршруту динамический рендеринг, поскольку их значения различаются для каждого посетителя. Сами по себе метаданные, макеты и файлы загрузки не форсируют рендеринг на каждый запрос.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "data-fetching"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Как ISR можно запускать по запросу, а не только по времени?",
    "options": [
      "Перезапуском браузера",
      "Вызовом `revalidatePath` или `revalidateTag` при изменении данных, чтобы следующий запрос регенерировал страницу",
      "Удалением `node_modules`",
      "Изменением favicon"
    ],
    "correctIndex": 1,
    "explanation": "Ревалидация по запросу очищает конкретные кэшированные записи из кода приложения. Затем следующий запрос регенерирует эти страницы, пока другие статические страницы остаются в кэше.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Почему размещение границы Suspense близко к медленному компоненту улучшает потоковую передачу?",
    "options": [
      "Вместо этого загружает компонент на клиенте",
      "Отключает кэширование для всей страницы",
      "Только медленное поддерево ждёт за своим fallback, пока окружающее содержимое сразу передаётся потоком",
      "Преобразует компонент в Route Handler"
    ],
    "correctIndex": 2,
    "explanation": "Размещение границы контролирует радиус воздействия: граница вокруг медленного компонента позволяет всему вне её отрендериться и отправиться первым. Граница в корне страницы удерживала бы весь сегмент.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Какой компромисс несёт выполнение маршрута на Edge Runtime?",
    "options": [
      "Маршруты становятся только статическим HTML",
      "Каждый запрос платит полный старт сервера",
      "Браузер должен установить Node.js",
      "Низкая задержка рядом с пользователями ценой ограниченной поверхности веб-стандартных API"
    ],
    "correctIndex": 3,
    "explanation": "Изоляты Edge стартуют близко к пользователю и быстро масштабируются, но в них отсутствует большая часть Node.js. Работа, нуждающаяся в файловой системе или нативных модулях, вместо этого принадлежит рантайму Node.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Какие ответы Route Handlers по умолчанию допустимы для статического кэширования?",
    "options": [
      "`GET` без динамических функций или данных запроса, который можно предварительно отрендерить и кэшировать",
      "`POST`, создающий записи",
      "Обработчик, читающий cookie при каждом запросе",
      "Обработчик, возвращающий заголовки `Set-Cookie`"
    ],
    "correctIndex": 0,
    "explanation": "Кэшируемые обработчики `GET` без динамических API могут трактоваться как статические маршруты. Мутирующие методы и зависящие от запроса чтения отказываются от этого, поскольку их ответы различаются.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Чем API-маршрут Pages Router отличается по форме от Route Handler App Router?",
    "options": [
      "Оба используют именованные экспорты методов",
      "API-маршруты Pages используют один обработчик по умолчанию `(req, res)`, ветвящийся по `req.method`",
      "API-маршруты Pages рендерят JSX",
      "Route Handlers используют `res.status().json()`"
    ],
    "correctIndex": 1,
    "explanation": "Файлы API Pages экспортируют один обработчик по умолчанию, получающий объекты запроса и ответа в стиле Node. Обработчики App Router вместо этого экспортируют функции по методам, возвращающие веб-ответы.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Какое условие требуется для значений, которые Server Action возвращает клиентскому вызывающему?",
    "options": [
      "Они должны быть элементами React",
      "Они должны быть функциями",
      "Они должны быть сериализуемы через границу сервер–клиент",
      "Они должны сначала храниться в cookie"
    ],
    "correctIndex": 2,
    "explanation": "Результаты Server Action путешествуют по HTTP к клиенту, поэтому через границу могут проходить только сериализуемые значения. Экземпляры классов, функции и другие несериализуемые объекты отклоняются.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что Proxy может сделать с запросом до его достижения маршрута?",
    "options": [
      "Запустить эффекты React в браузере",
      "Скомпилировать TypeScript",
      "Отрендерить корневой макет",
      "Перенаправлять, переписывать или устанавливать заголовки запроса и ответа для нижестоящего кода"
    ],
    "correctIndex": 3,
    "explanation": "Proxy перехватывает запрос достаточно рано, чтобы перенаправить, переписать на другой путь или переслать изменённые заголовки. Затем страницы и обработчики видят тот запрос, который Proxy решил пропустить.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Почему неконтролируемые поля ввода с `defaultValue` рекомендуются в формах server-action в React/Next.js?",
    "options": [
      "Их начальное значение отправляется без прокладки клиентского состояния",
      "Они отключают валидацию",
      "Они рендерятся только на клиенте",
      "Хранят значения в URL"
    ],
    "correctIndex": 0,
    "explanation": "Неконтролируемые поля ввода позволяют браузеру владеть значениями полей и отправлять их как FormData, что хорошо соответствует формам Server Action. Сервер напрямую читает отправленные записи.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Где в App Router можно читать `cookies().get(...)`?",
    "options": [
      "В Client Component через замену `document.cookie`",
      "В Server Components, Server Functions и Route Handlers на сервере",
      "Только внутри `next.config.js`",
      "Только в CSS-файлах"
    ],
    "correctIndex": 1,
    "explanation": "API cookies из `next/headers` — серверный API, поэтому чтение происходит при серверном рендеринге или обработке. Браузерный код использовал бы собственный доступ к cookie для cookie не `httpOnly`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Почему объект, возвращаемый `headers()`, описывается как только для чтения?",
    "options": [
      "Он заморожен браузером",
      "Он повторяет блок заголовков CSS",
      "Входящие заголовки запроса можно осматривать, но нельзя изменять для ответа через этот API",
      "Он истекает после одного рендера"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` открывает пришедший запрос, поэтому серверные компоненты могут читать значения, такие как host или `referer`. Изменение заголовков ответа принадлежит Proxy или ответу Route Handler.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "metadata"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Какое файловое соглашение генерирует изображение соцкарточки на `opengraph-image` для сегмента?",
    "options": [
      "Размещение `og.png` в `public` и ручная ссылка на него",
      "Добавление его в `sitemap.xml`",
      "Экспорт его из CSS",
      "Размещение изображения, такого как `opengraph-image.jpg`, рядом со страницей сегмента"
    ],
    "correctIndex": 3,
    "explanation": "Специальные файлы изображений рядом с маршрутом автоматически подхватываются как изображение Open Graph этого сегмента. Папка `public` отдаёт файлы, но не привязывает их к метаданным сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Когда `placeholder=\"blur\"` на `next/image` нужен `blurDataURL`?",
    "options": [
      "Для удалённых изображений без локально сгенерированного placeholder",
      "Для каждого статического импорта",
      "Только когда установлен `priority`",
      "Никогда; blur всегда автоматически скачивает миниатюру"
    ],
    "correctIndex": 0,
    "explanation": "Placeholder с размытием нуждается в крошечном инлайн-значении. Статически импортированные локальные изображения предоставляют его автоматически, тогда как удалённые URL, переданные строками, требуют явного `blurDataURL`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Как `adjustFontFallback` в `next/font` помогает производительности веба?",
    "options": [
      "Убирает необходимость в подмножествах",
      "Подгоняет размер запасного шрифта, чтобы уменьшить сдвиг макета во время загрузки веб-шрифта",
      "Встраивает шрифт в каждое изображение",
      "Отключает опции `display`"
    ],
    "correctIndex": 1,
    "explanation": "Next.js вычисляет метрики fallback, чтобы текст занимал почти то же место до и после замены. Это уменьшает кумулятивный сдвиг макета, вызванный подменой шрифта.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Куда в App Router можно поместить скрипт `beforeInteractive`?",
    "options": [
      "Куда угодно в теле страницы",
      "Только внутри Route Handler",
      "Только в корневой макет, поскольку он должен находиться в начальной области `<head>` HTML",
      "Только в CSS-файл"
    ],
    "correctIndex": 2,
    "explanation": "Скрипты `beforeInteractive` внедряются в начальный HTML и ограничены корневым макетом в App Router. Размещение на уровне страницы было бы слишком поздним, чтобы гарантировать эту позицию.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Откуда можно импортировать глобальные стили в App Router?",
    "options": [
      "Только из `_app.tsx`",
      "Только из `pages/index.tsx`",
      "Только через теги `<link>`",
      "Из любого макета, страницы или компонента под `app` с действием на эту часть дерева"
    ],
    "correctIndex": 3,
    "explanation": "В отличие от Pages Router, App Router разрешает импорты глобального CSS в макетах, страницах и компонентах внутри `app`. Импорт в корневом макете — обычный способ сделать стили общесайтовыми.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "app-router"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Почему `global-error.tsx` должен рендерить собственные `<html>` и `<body>`?",
    "options": [
      "Он заменяет корневой макет, когда сам корневой макет терпит неудачу, поэтому должен предоставить оболочку документа",
      "Рендерится внутри iframe",
      "Браузерам требуются два элемента body",
      "Он заменяет `not-found.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "Глобальная граница ошибок находится вне корневого макета, поэтому падающая оболочка недоступна. Поэтому fallback сам должен предоставить полную структуру документа.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Что сохраняет мгновенное состояние загрузки из `loading.tsx` при навигации?",
    "options": [
      "Спиннер полной перезагрузки страницы, покрывающий всё",
      "Родительский макет и уже загруженный окружающий UI, пока сегмент ожидает",
      "Точный скролл предыдущей страницы без обновления",
      "Все серверные компоненты без повторного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "Автоматическая граница Suspense находится внутри общего макета, поэтому навигация может сразу показать fallback, не размонтируя этот макет. Ждёт только ожидающий сегмент.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Какой `not-found.tsx` обрабатывает URL, не соответствующий ни одному маршруту App Router вообще?",
    "options": [
      "Страница ближайшего сегмента",
      "`error.tsx` сегмента",
      "Корневой `app/not-found.tsx`",
      "Файл в `public`"
    ],
    "correctIndex": 2,
    "explanation": "Несоответствующие URL App Router рендерят корневой файл not-found со статусом 404. Файлы уровня сегмента сначала обрабатывают вызовы `notFound()` внутри собственных маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "app-router"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "В каком окружении обычно выполняются модульные/компонентные тесты с Jest или Vitest для компонентов Next.js?",
    "options": [
      "На настоящем production CDN",
      "Только внутри `next dev`",
      "Внутри Route Handlers",
      "В симулированном DOM, таком как jsdom, без настоящей браузерной сети"
    ],
    "correctIndex": 3,
    "explanation": "Компонентные тесты рендерятся в jsdom и симулируют события, делая их быстрыми и изолированными. Для сквозного браузерного поведения по-прежнему нужен браузерный раннер, такой как Playwright.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Почему standalone-вывод подходит деплоям в Docker?",
    "options": [
      "Отслеживает только файлы, нужные production-серверу, уменьшая образ",
      "Удаляет весь JavaScript",
      "Превращает маршруты в статический HTML",
      "Запускает сборку внутри браузера"
    ],
    "correctIndex": 0,
    "explanation": "Next.js отслеживает нужные файлы в папку standalone, поэтому контейнер может скопировать этот минимальный рантайм. Это позволяет не поставлять исходники и dev-зависимости в образе.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "performance"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Как удержание тяжёлой библиотеки в Server Component уменьшает размер клиентского бандла?",
    "options": [
      "Предзагружает библиотеку на каждой странице",
      "Её код остаётся в серверном бандле и никогда не отправляется в браузер",
      "Сжимает библиотеку в CSS",
      "Перемещает библиотеку в `public`"
    ],
    "correctIndex": 1,
    "explanation": "Импорты только для сервера выполняются и бандлятся на сервере, поэтому их байты не скачиваются клиентами. В браузер проходит только сериализованный результат.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Какие встроенные оптимизации предоставляет Next.js без добавления отдельных плагинов оптимизации?",
    "options": [
      "Только маршрутизацию",
      "Только сбросы CSS",
      "Оптимизацию изображений, шрифтов и скриптов через `next/image`, `next/font` и `next/script`",
      "Только тестовые раннеры"
    ],
    "correctIndex": 2,
    "explanation": "Фреймворк поставляет оптимизации на уровне компонентов для изображений, шрифтов и скриптов в дополнение к маршрутизации и рендерингу. Они интегрируются с конвейером сборки, а не требуют обёрток.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "performance"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Какой сгенерированный каталог следует добавить в gitignore в проекте Next.js?",
    "options": [
      "`app`",
      "`public`",
      "`src`",
      "`.next` — каталог вывода сборки"
    ],
    "correctIndex": 3,
    "explanation": "`.next` содержит сгенерированный вывод сборки и кэша, который пересоздаётся командами `next build` и `next dev`. Его коммит конфликтовал бы между машинами и деплоями.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "deployment"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Может ли `page.tsx` в App Router быть async-функцией?",
    "options": [
      "Да; может ожидать серверные данные перед возвратом JSX",
      "Нет; страницы должны быть классовыми компонентами",
      "Нет; async-страницам нужна директива use client",
      "Только Route Handlers могут быть async"
    ],
    "correctIndex": 0,
    "explanation": "Страницы по умолчанию являются Server Components и могут быть async, ожидая выборки перед рендерингом. Добавление директивы use client переместило бы их на клиент и изменило бы это поведение.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Какие API Pages Router предоставляют выборку данных при сборке и во время запроса?",
    "options": [
      "`generateStaticParams` и `cacheLife`",
      "`getStaticProps`/`getStaticPaths` для времени сборки и `getServerSideProps` на каждый запрос",
      "Server Actions и `revalidateTag`",
      "`use server` и `cookies()`"
    ],
    "correctIndex": 1,
    "explanation": "Pages Router сочетает `getStaticProps` и `getStaticPaths` для пререндеринга с `getServerSideProps` для props на каждый запрос. App Router заменяет эту модель серверными компонентами и API кэша.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Что настраивает запись `headers()` в `next.config.js`?",
    "options": [
      "Заголовки запроса, читаемые в CSS",
      "Вывод в консоль браузера",
      "Пользовательские заголовки ответа, применяемые к соответствующим маршрутам",
      "Порядок шрифтов в `<head>`"
    ],
    "correctIndex": 2,
    "explanation": "`headers()` в конфиге возвращает правила source/key/value, которые Next.js применяет к соответствующим ответам. Это заголовки ответа, отличные от заголовков запроса, читаемых через `headers()`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "configuration",
      "headers"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Что меняет выполнение этой команды на машине разработчика?\\nTerminal: npx next telemetry disable",
    "options": [
      "Отключает React Strict Mode",
      "Удаляет `node_modules`",
      "Останавливает dev-сервер",
      "Отказывает этой машине от сбора анонимной телеметрии Next.js"
    ],
    "correctIndex": 3,
    "explanation": "Подкоманда telemetry управляет сбором анонимных данных использования Next.js для локальной установки. Она не влияет на код приложения, вывод сборки или запущенные серверы.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Запрос на `/favicon.ico` приходит, и этот файл существует. Как он отдаётся?\\nProject: src/app/favicon.ico",
    "options": [
      "Автоматически как иконка приложения по соглашению каталога `app`",
      "Только если каждая страница ссылается на `/src/app/favicon.ico`",
      "Из `public` по `/app/favicon.ico`",
      "Отдаёт 404, поскольку иконки должны жить в `pages`"
    ],
    "correctIndex": 0,
    "explanation": "Файлы метаданных App Router в `app` отдаются по своим обычным URL без ручных ссылок. Расположение `src/app` работает так же, когда проект использует каталог `src`.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Счётчик кликнули дважды на `/docs/guide`, затем пользователь переходит на `/docs/api`. Какое значение покажет общий макет?\napp/docs/layout.tsx\n\n```\n\"use client\"\nimport { useState } from \"react\";\nexport default function Layout({ children }) {\n  const [n, setN] = useState(0);\n  return <div onClick={() => setN(n + 1)}>{children}<span>{n}</span></div>;\n}\n```",
    "options": [
      "Сбрасывается до 0, поскольку макеты перемонтируются на каждого потомка",
      "По-прежнему показывает 2, поскольку общий макет остаётся смонтированным при навигации между соседними сегментами",
      "Вместо этого показывает старый заголовок страницы",
      "Выбрасывает ошибку, поскольку состояние не может жить в макетах"
    ],
    "correctIndex": 1,
    "explanation": "Навигация между потомками одного макета не перемонтирует этот макет, поэтому его клиентское состояние сохраняется. Это ключевое отличие от `template.tsx` в том же сегменте.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Когда этот заголовок Pages Router выбирается и рендерится?\npages/about.tsx\n\n```\nexport async function getStaticProps() {\n  return { props: { title: \"About us\" } };\n}\nexport default function About({ title }) { return <h1>{title}</h1>; }\n```",
    "options": [
      "В браузере после каждого клика",
      "На сервере при каждом запросе навсегда",
      "Один раз при сборке, затем отдаётся как предварительно отрендеренная страница с этим заголовком",
      "Только внутри API-маршрута"
    ],
    "correctIndex": 2,
    "explanation": "`getStaticProps` выполняется при сборке, и его props запекаются в предварительно отрендеренную страницу. Более поздние запросы отдают этот статический результат без повторного запуска функции.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Какой базовый путь использует production-сервер при старте с этой функцией конфига?\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n// environment: BASE_PATH=/portal\n```",
    "options": [
      "`/` поскольку async-конфиг игнорируется",
      "URL браузера без изменений",
      "`/docs`, жёстко заданный Next.js",
      "`/portal`, разрешённый Node.js при загрузке конфига"
    ],
    "correctIndex": 3,
    "explanation": "Async-функция конфига ожидается Node.js при старте, поэтому присутствующие тогда значения окружения формируют опции. Приложение затем отдаётся под `/portal`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Что происходит, когда страница рендерит это удалённое изображение во время выполнения?\n\n```\nmodule.exports = { images: { remotePatterns: [{ protocol: \"https\", hostname: \"images.example.com\" }] } };\n<Image src=\"https://images.example.com/shoe.png\" alt=\"Shoe\" width={400} height={300} />\n```",
    "options": [
      "HTTPS-изображение разрешено совпадающим шаблоном",
      "Next.js всегда блокирует удалённые изображения",
      "Изображение вместо этого берётся из `public`",
      "Оптимизируются только HTTP URL, поэтому HTTPS отклоняется"
    ],
    "correctIndex": 0,
    "explanation": "Шаблон разрешает HTTPS-изображения с именно этого хоста, поэтому загрузчик по умолчанию оптимизирует запрос. Другой хост или протокол был бы отклонён.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Jest выполняется с `NODE_ENV=test`. Какое значение этот код прочитает первым?\n\n```\nasync function getApi() { return process.env.API_URL; }\n// .env.test.local: API_URL=https://test.example.com\n// .env.local: API_URL=https://dev.example.com\n```",
    "options": [
      "Dev-значение, поскольку `.env.local` всегда выигрывает",
      "Тестовое значение из `.env.test.local`, загруженного для тестового окружения",
      "Пустую строку, поскольку env-файлы существуют только при сборке",
      "Значение из `public`"
    ],
    "correctIndex": 1,
    "explanation": "Next.js загружает файлы, специфичные для текущего `NODE_ENV`, при этом в тесте приоритет имеет `.env.test.local`. Это удерживает тестовые конечные точки отдельно от значений разработки.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "testing"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "При этой настройке что происходит с `next build` для ошибки типа ниже?\n\n```\n// next.config.js\nmodule.exports = { typescript: { ignoreBuildErrors: true } };\n// app/page.tsx: const n: number = \"three\";\n```",
    "options": [
      "Сборка всегда громко падает",
      "TypeScript отключается во время выполнения",
      "Сборка проходит несмотря на ошибку, скрывая несоответствие, пока оно не вызовет runtime-проблему",
      "Строка автоматически преобразуется в NaN"
    ],
    "correctIndex": 2,
    "explanation": "`ignoreBuildErrors` подавляет падения проверки типов при production-сборке. Ошибочный код всё ещё может быть сгенерирован, поэтому дефект проявляется позже, а не при сборке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "configuration"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Какой URL рендерит эту страницу группы и динамического маршрута?\napp/(shop)/items/[id]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { id } = await params;\n  return <p>Item {id}</p>;\n}\n```",
    "options": [
      "`/shop/items/42`",
      "Буквально `/items/[id]`",
      "Только `/`",
      "`/items/42` с показом «Item 42»"
    ],
    "correctIndex": 3,
    "explanation": "Группа `(shop)` исчезает из пути, оставляя `/items/[id]`. Посещение `/items/42` поэтому даёт странице `id=\"42\"`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Что заголовок показывает при запросе от вошедшего пользователя с именем «Mina»?\napp/layout.tsx\n\n```\nexport default async function Layout({ children }) {\n  const user = await getCurrentUser();\n  return <html><body><Header name={user.name} />{children}</body></html>;\n}\n```",
    "options": [
      "«Mina», выбранное на сервере в async-макете и переданное заголовку",
      "Пустое имя, поскольку макеты не могут выбирать данные",
      "Имя, введённое в клиентское поле ввода",
      "Значение, прочитанное из `localStorage` при SSR"
    ],
    "correctIndex": 0,
    "explanation": "Async корневой макет ожидает текущего пользователя на сервере и передаёт обычную строку вниз. Заголовок получает это значение, является ли он серверным или клиентским компонентом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Какие страницы авторов генерирует этот файл?\napp/authors/[name]/page.tsx\n\n```\nexport async function generateStaticParams() {\n  return [{ name: \"ada\" }, { name: \"grace\" }];\n}\nexport default function Page() { return <p>Author</p>; }\n```",
    "options": [
      "Только `/authors`",
      "`/authors/ada` и `/authors/grace`",
      "Каждого автора, когда-либо созданного",
      "Никаких страниц авторов, поскольку params идут только из ссылок"
    ],
    "correctIndex": 1,
    "explanation": "Каждый возвращённый объект становится одним конкретным путём для динамического сегмента. Поэтому вывод сборки содержит страницы ada и grace.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Что рендерится для `/docs` при этом необязательном catch-all?\napp/docs/[[...slug]]/page.tsx\n\n```\nexport default async function Page({ params }) {\n  const { slug } = await params;\n  return <p>{slug ? slug.join(\"/\") : \"Docs home\"}</p>;\n}\n```",
    "options": [
      "404, поскольку slug пуст",
      "Буквальный текст `[[...slug]]`",
      "«Docs home», поскольку `slug` неопределён для родительского пути",
      "«undefined» как значение slug"
    ],
    "correctIndex": 2,
    "explanation": "Необязательный catch-all соответствует родительскому маршруту `/docs` без захваченных сегментов. Поэтому тернарный оператор берёт запасную ветвь и рендерит «Docs home».",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Какая оболочка оборачивает каждую страницу?\\napp/(public)/layout.tsx renders a marketing header\\napp/(app)/layout.tsx renders an app sidebar\\napp/(public)/pricing/page.tsx\\napp/(app)/settings/page.tsx",
    "options": [
      "Обе страницы получают обе оболочки",
      "Ни одна страница не получает макет",
      "Сайдбар оборачивает `/pricing`",
      "`/pricing` получает маркетинговый заголовок, а `/settings` — сайдбар приложения"
    ],
    "correctIndex": 3,
    "explanation": "Каждая страница наследует макет собственной группы маршрутов, а имя группы остаётся вне URL. Поэтому два дерева URL могут иметь разные корневые оболочки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Пользователь жёстко загружает `/feed/photo/5` в новой вкладке. Что появляется в слоте `@modal`?\n\n```\n// app/@modal/default.tsx returns null\n// app/@modal/(.)photo/[id]/page.tsx renders a dialog\n// app/feed/photo/[id]/page.tsx renders the full photo page\n```",
    "options": [
      "Ничего из модального слота (`default.tsx` возвращает null); рендерится полная страница фото",
      "Перехватывающий диалог, поскольку жёсткие загрузки тоже перехватываются",
      "И диалог, и полная страница дважды",
      "404 для всего макета, поскольку страница слота не соответствует"
    ],
    "correctIndex": 0,
    "explanation": "При жёсткой загрузке перехватывать нечего — клиентской навигации нет, поэтому каноническая страница соответствует в `children`, а не соответствующий слот откатывается к `default.tsx`. Возврат null оставляет этот слот пустым.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "На какой канонический URL указывает эта перехватывающая папка изнутри `app/feed`?\\napp/feed/(..)photo/[id]/page.tsx",
    "options": [
      "`/feed/photo/[id]` на том же уровне",
      "`/photo/[id]`, на уровень выше `feed`",
      "Каждый URL фото в приложении",
      "Только `public/photo/[id]`"
    ],
    "correctIndex": 1,
    "explanation": "`(..)` поднимается ровно на один сегмент от папки, содержащей его. Определённый в `feed`, он перехватывает соседний маршрут `/photo/…` вместо вложенного элемента ленты.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "На какое поведение предзагрузки в production выбирает эта ссылка?\n\n```\nimport Link from \"next/link\";\nexport default function Nav() {\n  return <Link href=\"/billing\" prefetch={false}>Billing</Link>;\n}\n```",
    "options": [
      "Всегда предзагружает сразу при монтировании",
      "Никогда не может быть предзагружена, даже после взаимодействия",
      "Пропускает предзагрузку при входе во вьюпорт, хотя наведение в production всё ещё может запустить предзагрузку",
      "Превращает ссылку в обычную GET-форму"
    ],
    "correctIndex": 2,
    "explanation": "`prefetch={false}` отключает автоматическую предзагрузку при входе во вьюпорт. Наведение на ссылку в production всё ещё может запустить предзагрузку, поэтому флаг — это ограничение, а не абсолютный запрет.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Что сообщает `next build` об этом статически предварительно отрендеренном компоненте страницы?\napp/search/page.tsx\n\n```\n\"use client\"\nimport { useSearchParams } from \"next/navigation\";\nexport default function Search() {\n  return <p>{useSearchParams().get(\"q\")}</p>;\n}\n// No Suspense boundary wraps Search\n```",
    "options": [
      "Ничего; search-параметры всегда статичны",
      "Автоматически перенаправляет на `/search`",
      "Преобразует страницу в API-маршрут",
      "Предупреждение о CSR-выходе: `useSearchParams` нужен граница Suspense при пререндеринге"
    ],
    "correctIndex": 3,
    "explanation": "Без границы чтение search-параметров при статической генерации выводит страницу из пререндеринга. Обёртка читателя в Suspense ограничивает этот выход компонентом, которому нужен query.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "static-generation"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Существует настоящий `app/promo/page.tsx`. При этой конфигурации что происходит с `GET /promo`?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/promo\", destination: \"/sale\", permanent: false }];\n  }\n};\n```",
    "options": [
      "Временный редирект на `/sale` происходит до рассмотрения файловой страницы",
      "Страница promo рендерится, поскольку файловые маршруты выигрывают",
      "Оба ответа объединяются",
      "Next.js удаляет файл страницы"
    ],
    "correctIndex": 0,
    "explanation": "Редиректы из конфига оцениваются до файловых маршрутов. Поэтому временный редирект перехватывает `/promo`, даже если там существует страница.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Откуда берутся продукты в этом клиентском списке?\napp/page.tsx\n\n```\nexport default async function Page() {\n  const products = await db.products();\n  return <PriceList products={products} />;\n}\napp/price-list.tsx\n\"use client\"\nexport default function PriceList({ products }) {\n  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;\n}\n```",
    "options": [
      "Из клиентской выборки в `useEffect`",
      "Выбираются на сервере и передаются сериализуемыми props клиентскому списку",
      "Читаются соскребанием HTML страницы",
      "Хранятся в cookie драйвером базы данных"
    ],
    "correctIndex": 1,
    "explanation": "Страница Server Component ожидает базу данных и отправляет обычные данные продуктов через границу. Клиентский компонент только рендерит эти данные и гидратирует свою интерактивность.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Какая сторона рендерит `<Chart />` в этой композиции?\napp/page.tsx\n\n```\nexport default function Page() {\n  return <Shell><Chart /></Shell>;\n}\napp/chart.tsx\nexport default async function Chart() {\n  const rows = await db.rows();\n  return <p>{rows.length}</p>;\n}\napp/shell.tsx\n\"use client\"\nexport default function Shell({ children }) { return <section>{children}</section>; }\n```",
    "options": [
      "Полностью в браузере, поскольку Shell — клиентский компонент",
      "Исчезает, поскольку потомки не могут пересекать границы",
      "На сервере; Shell получает его уже отрендеренным как `children`",
      "Только после выборки в `useEffect`"
    ],
    "correctIndex": 2,
    "explanation": "React рендерит серверных потомков перед передачей их в клиентскую обёртку, поэтому async-диаграмма остаётся на сервере. Клиентская оболочка получает интерактивность вокруг серверно отрендеренного содержимого.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Сколько раз запрос пользователя в основе выполняется в этом запросе?\n\n```\nimport { cache } from \"react\";\nconst getUser = cache(async () => db.user());\nexport default async function Page() {\n  const a = await getUser();\n  const b = await getUser();\n  return <p>{a.name}{b.name}</p>;\n}\n```",
    "options": [
      "Дважды, по одному разу на вызов",
      "Один раз в час",
      "Никогда, поскольку cache мемоизирует навсегда",
      "Один раз для этого рендера, поскольку React `cache()` дедуплицирует одинаковые вызовы на запрос"
    ],
    "correctIndex": 3,
    "explanation": "React `cache()` мемоизирует обёрнутую функцию для текущего серверного запроса, поэтому второй одинаковый вызов повторно использует первый результат. Новый запрос начинает свежую область мемоизации.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Почему эта страница рендерится на каждый запрос в production?\n\n```\nimport { headers } from \"next/headers\";\nexport default async function Page() {\n  const ua = (await headers()).get(\"user-agent\");\n  const res = await fetch(\"https://api.example.com/feed\", { cache: \"no-store\" });\n  return <p>{ua}</p>;\n}\n```",
    "options": [
      "И динамическое чтение `headers()`, и выборка `no-store` исключают её из статического кэширования",
      "Макеты всегда форсируют динамический рендеринг",
      "Выборка на странице всегда ошибка",
      "Статические маршруты не могут читать user-agent"
    ],
    "correctIndex": 0,
    "explanation": "Заголовки запроса различаются для каждого посетителя, и некэшируемая выборка должна выполняться свежей, поэтому маршрут нельзя предварительно отрендерить один раз для всех. Next.js рендерит его динамически.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "После того как администратор редактирует продукт 42, выполняется это действие. Какие страницы обновятся следующими?\n\n```\n\"use server\"\nimport { revalidatePath } from \"next/cache\";\nexport async function updateProduct() {\n  await db.update(42);\n  revalidatePath(\"/products/[id]\", \"page\");\n}\n```",
    "options": [
      "Только вкладка браузера администратора",
      "Кэшированные страницы, соответствующие шаблону `/products/[id]`, инвалидируются для регенерации",
      "Весь деплой пересобирается",
      "Обновляются только статические изображения"
    ],
    "correctIndex": 1,
    "explanation": "Ревалидация динамического шаблона с типом `page` нацелена на каждую сгенерированную страницу этого маршрута. Следующее посещение затронутого продукта регенерирует его с новыми данными.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Что `next build` делает с этим маршрутом?\napp/status/page.tsx\n\n```\nexport const dynamic = \"force-static\";\nexport default async function Page() {\n  const res = await fetch(\"https://api.example.com/status\", { cache: \"force-cache\" });\n  return <p>ok</p>;\n}\n```",
    "options": [
      "Рендерит его при каждом запросе навсегда",
      "Падает, поскольку fetch запрещён на статических страницах",
      "Предварительно рендерит его при сборке и отдаёт статический результат",
      "Перемещает его на Edge Runtime"
    ],
    "correctIndex": 2,
    "explanation": "`force-static` включает маршруту статическое пререндеринг, а выборка с принудительным кэшем разрешается при сборке. Затем запросы отдают сохранённый вывод.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Куратор публикует исправление и вызывает вебхук ниже. Когда `/news` его покажет?\napp/api/revalidate/route.ts\n\n```\nexport async function POST() {\n  revalidateTag(\"news\");\n  return Response.json({ ok: true });\n}\n// /news fetches with next: { tags: [\"news\"] }\n```",
    "options": [
      "Сразу для уже загруженных посетителей, без запроса",
      "Только после полного передеплоя",
      "Никогда; тегам нужно изменение макета",
      "При следующем запросе после очистки тега, когда `/news` регенерирует"
    ],
    "correctIndex": 3,
    "explanation": "Очистка тега `news` инвалидирует кэшированную выборку, поэтому следующий запрос `/news` повторно выбирает данные и регенерирует страницу. Уже открытые вкладки сохраняют загруженное.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Что приходит в первом потоковом чанке для этой страницы?\n\n```\nimport { Suspense } from \"react\";\nexport default function Page() {\n  return <main><h1>Account</h1><Suspense fallback={<p>Loading profile…</p>}><Profile /></Suspense><Suspense fallback={<p>Loading orders…</p>}><Orders /></Suspense></main>;\n}\n```",
    "options": [
      "Заголовок плюс оба fallback, при этом каждый раздел передаётся потоком по мере разрешения",
      "Ничего, пока не завершатся и Profile, и Orders",
      "Только Orders, поскольку он последний",
      "Клиентская ошибка, поскольку Suspense нужна только одна граница на страницу"
    ],
    "correctIndex": 0,
    "explanation": "Каждая граница Suspense передаётся потоком независимо, поэтому оболочка и fallback отправляются первыми. Более быстрые разделы заменяют свои fallback, не дожидаясь медленных соседей.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Где рендерится эта страница?\napp/api/geo/route.ts\n\n```\nexport const runtime = \"edge\";\nexport async function GET(request) {\n  return Response.json({ url: request.nextUrl.pathname });\n}\n```",
    "options": [
      "В браузере как Client Component",
      "На Edge Runtime с веб-стандартными API запросов",
      "Только при сборке, никогда на запрос",
      "Внутри `public` как статический файл"
    ],
    "correctIndex": 1,
    "explanation": "Конфиг сегмента `runtime = \"edge\"` помещает этот обработчик в Edge Runtime. Он обрабатывает запрос рядом с пользователем с API `Request`/`Response`.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "При отсутствии динамических API в этом обработчике как трактуется его ответ `GET`?\napp/api/version/route.ts\n\n```\nexport async function GET() {\n  return Response.json({ version: 3 });\n}\n```",
    "options": [
      "Только как клиентская навигация",
      "Как отклонённый метод, поскольку GET нужна страница",
      "Его можно предварительно отрендерить и кэшировать как статический ответ `GET`",
      "Как результат Server Action"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик `GET` без зависящих от запроса вызовов можно статически сгенерировать и кэшировать. Добавление cookies, заголовков или данных `no-store` сделало бы его динамическим.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Что получает запрос `PUT /api/ping`?\npages/api/ping.ts\n\n```\nexport default function handler(req, res) {\n  if (req.method !== \"GET\") {\n    res.status(405).json({ error: \"Method not allowed\" });\n    return;\n  }\n  res.status(200).json({ ok: true });\n}\n```",
    "options": [
      "HTTP 200 с `{ \"ok\": true }`",
      "Отрендеренную React-страницу",
      "Редирект на `/`",
      "HTTP 405 с `{ \"error\": \"Method not allowed\" }`"
    ],
    "correctIndex": 3,
    "explanation": "Один обработчик Pages API ветвится по `req.method`, поэтому не-GET запросы в этом коде идут по пути 405. Обработчики App Router вместо этого опирались бы на экспорты методов и обработку 405 фреймворком.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Пользователь отправляет пустой заголовок. Что показывает форма?\n\n```\n\"use client\"\nimport { useActionState } from \"react\";\nimport { createPost } from \"./actions\";\nexport function Form() {\n  const [state, action] = useActionState(createPost, { message: \"\" });\n  return <form action={action}><p>{state.message}</p><input name=\"title\" /></form>;\n}\n// createPost returns { message: \"Title is required\" } for empty input\n```",
    "options": [
      "«Title is required» из состояния действия, возвращённого клиенту",
      "Жёсткую перезагрузку с полем ввода в качестве URL",
      "Сырой объект FormData, отрендеренный текстом",
      "Ничего, поскольку действия не могут возвращать ошибки"
    ],
    "correctIndex": 0,
    "explanation": "`useActionState` хранит сериализуемое значение, возвращённое серверной функцией, и перерендеривается с ним. Ветвь пустого заголовка поэтому показывает своё сообщение рядом с полем.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Какие запросы проходят через этот Proxy?\n\n```\nexport const config = {\n  matcher: [\"/account/:path*\", \"/checkout/:path*\"]\n};\nexport function proxy() { return; }\n```",
    "options": [
      "Только `/`",
      "Запросы под `/account/...` и `/checkout/...`, но не `/about`",
      "Каждый запрос, включая статические файлы",
      "Никакие запросы, поскольку массивы недопустимы"
    ],
    "correctIndex": 1,
    "explanation": "Каждый шаблон matcher ограничивает выполнение Proxy путями, которые он описывает. Здесь соответствуют поддеревья `/account` и `/checkout`, а несвязанные маршруты полностью пропускают Proxy.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Что получает `deletePost` при клике по кнопке Delete?\n\n```\nasync function deletePost(id, formData) {\n  \"use server\";\n  await db.remove(id);\n}\nexport default function Row({ id }) {\n  const action = deletePost.bind(null, id);\n  return <form action={action}><button>Delete</button></form>;\n}\n```",
    "options": [
      "Только элемент нажатой кнопки",
      "Весь объект props страницы",
      "Сначала привязанный `id`, затем отправленный `FormData`",
      "Объект `Request` первым аргументом"
    ],
    "correctIndex": 2,
    "explanation": "`bind` подставляет id строки в начало аргументов действия, а отправка формы предоставляет после него FormData. Поэтому серверная функция получает `(id, formData)` в этом порядке.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Что происходит с cookie `draft` после выполнения этого действия?\n\n```\n\"use server\"\nimport { cookies } from \"next/headers\";\nexport async function discardDraft() {\n  (await cookies()).delete(\"draft\");\n}\n```",
    "options": [
      "Скрывается только в этой вкладке",
      "Перемещается в `localStorage`",
      "Переименовывается в `session`",
      "Ответ истекает её, поэтому браузер больше её не отправляет"
    ],
    "correctIndex": 3,
    "explanation": "Удаление через серверный API cookies отправляет в ответе истёкшую cookie. Браузер удаляет эту запись вместо её отправки в следующих запросах.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Какой хост сообщает этот обработчик за прокси, переславшим `x-forwarded-host: shop.example.com`?\n\n```\nimport { headers } from \"next/headers\";\nexport async function GET() {\n  const h = await headers();\n  return Response.json({ host: h.get(\"x-forwarded-host\") });\n}\n```",
    "options": [
      "`shop.example.com` из пересланного заголовка запроса",
      "Всегда `localhost:3000`",
      "`null`, поскольку заголовки host вырезаются",
      "Значение CSS-свойства `host`"
    ],
    "correctIndex": 0,
    "explanation": "`headers()` открывает пересланные заголовки запроса в том виде, как они получены. Чтение `x-forwarded-host` поэтому сообщает публичный хост, предоставленный доверенным прокси.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Какой заголовок Open Graph выдаёт `/gear` с этими метаданными макета?\n\n```\nexport const metadata = {\n  title: { default: \"Trail Shop\", template: \"%s · Trail Shop\" },\n  openGraph: { title: \"Gear guide\" }\n};\n// app/gear/page.tsx exports no metadata of its own\n```",
    "options": [
      "Сырой текст шаблона `%s`",
      "`Gear guide`, унаследованный из openGraph.title макета",
      "Пустой заголовок, поскольку страница его не определяет",
      "`Trail Shop` как HTML-страницу"
    ],
    "correctIndex": 1,
    "explanation": "Метаданные наследуются вниз по дереву сегмент за сегментом, поэтому `openGraph.title` макета применяется, пока потомок его не переопределит. Эта страница метаданных не определяет, поэтому выдаётся унаследованное значение.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Какая загрузка изображения разрешена этой конфигурацией?\n\n```\nmodule.exports = {\n  images: { remotePatterns: [{ protocol: \"https\", hostname: \"cdn.shop.com\", pathname: \"/products/**\" }] }\n};\n// Candidates: https://cdn.shop.com/products/shoe.png and https://evil.example.com/products/shoe.png\n```",
    "options": [
      "Любой хост, поскольку pathname достаточно",
      "Только `evil.example.com`, поскольку он сортируется первым",
      "Изображение `cdn.shop.com/products/...`; другой хост не соответствует шаблону",
      "Ни то, ни другое, поскольку удалённым шаблонам нужен `fill`"
    ],
    "correctIndex": 2,
    "explanation": "Все поля шаблона должны соответствовать вместе: протокол, хост и pathname. Путь продукта CDN магазина соответствует, а несвязанный хост отклоняется оптимизатором изображений.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Польский текст использует символы вне базового латинского подмножества. Что происходит с этим шрифтом?\n\n```\nimport { Inter } from \"next/font/google\";\nconst inter = Inter({ subsets: [\"latin\"] });\nexport default function Layout({ children }) {\n  return <main className={inter.className}>{children}</main>;\n}\n```",
    "options": [
      "Next.js скачивает Inter с Google во время выполнения на каждый запрос",
      "Сборка вычёркивает середину слов",
      "Автоматически добавляет каждый глиф офлайн",
      "Бандлятся только глифы латинского подмножества; символам, нуждающимся в другом подмножестве, нужно это подмножество добавить"
    ],
    "correctIndex": 3,
    "explanation": "`subsets: [\"latin\"]` ограничивает самостоятельно размещённые файлы шрифта этим набором символов. Тексту, нуждающемуся в глифах Latin Extended, требуется добавить соответствующее подмножество в опции шрифта.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Куда в документе попадает этот скрипт, когда корневой макет его рендерит?\n\n```\n// app/layout.tsx\nimport Script from \"next/script\";\nexport default function Layout({ children }) {\n  return <html><head><Script id=\"theme-init\" strategy=\"beforeInteractive\" src=\"/theme.js\" /></head><body>{children}</body></html>;\n}\n```",
    "options": [
      "Внедряется в начальный HTML до интерактивной гидратации из корневого макета",
      "Добавляется в конец `<body>` только после window load",
      "Выполняется Edge Runtime",
      "Хранится в CSS-бандле"
    ],
    "correctIndex": 0,
    "explanation": "Скрипты `beforeInteractive` в корневом макете включаются в начальный HTML, чтобы выполняться до кода гидратации Next.js. Такое размещение подходит крошечной инициализации темы, которая должна предшествовать отрисовке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Класс `.missing` никогда не был определён в модуле. С чем это рендерится?\n\n```\nimport styles from \"./card.module.css\";\nexport default function Card() {\n  return <section className={styles.missing}>Card</section>;\n}\n```",
    "options": [
      "Глобальный класс `missing` из браузера",
      "`className` со значением `undefined`, поэтому раздел не получает scoped-стиля от этого поиска",
      "Буквальная строка `styles.missing` в DOM",
      "Ошибка сборки только при разработке"
    ],
    "correctIndex": 1,
    "explanation": "CSS Modules экспортируют отображение определённых имён классов на сгенерированные. Доступ к неопределённому ключу даёт `undefined`, оставляя элемент без этого scoped-класса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Корневой макет выбрасывает ошибку при рендеринге. Какой fallback всё ещё можно показать?\n\n```\n// app/global-error.tsx\n\"use client\"\nexport default function GlobalError() {\n  return <html><body><p>Something broke</p></body></html>;\n}\n```",
    "options": [
      "`error.tsx` сегмента, поскольку он оборачивает корневой макет",
      "Ничего; упавшая оболочка всегда пуста",
      "Пользовательский `not-found.tsx` со статусом 500",
      "Документ `global-error.tsx`, поскольку он предоставляет собственные html и body вне корневого макета"
    ],
    "correctIndex": 3,
    "explanation": "Границы сегментов находятся внутри корневого макета, поэтому они не могут восстановиться, если сам этот макет падает. Глобальная граница заменяет весь документ и должна отрендерить оболочку.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "По этой ссылке переходят с `/home`, пока `/orders` медленный. Что показывается сразу по пути?\n\n```\n// app/orders/loading.tsx renders <p>Loading orders…</p>\nimport Link from \"next/link\";\n<Link href=\"/orders\">Orders</Link>\n```",
    "options": [
      "Главная страница заморожена до завершения заказов",
      "Пустая вкладка браузера",
      "404, пока грузятся данные",
      "Fallback `loading.tsx` заказов в сегменте при сохранении общего макета смонтированным"
    ],
    "correctIndex": 3,
    "explanation": "Навигация фиксируется на новом сегменте и передаёт его загрузочный UI потоком, пока разрешаются данные страницы. Окружающий макет остаётся доступным вместо замораживания предыдущего экрана.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Что рендерится для `/teams/missing`?\n\n```\n// app/teams/[slug]/page.tsx\nimport { notFound } from \"next/navigation\";\nexport default function Page() { notFound(); }\n// app/teams/[slug]/not-found.tsx renders <p>Team not found</p>\n// app/not-found.tsx renders <p>App not found</p>\n```",
    "options": [
      "«Team not found» из ближайшего not-found файла сегмента",
      "«App not found», поскольку корневые файлы всегда выигрывают",
      "Редирект на `/teams`",
      "Пустой заголовок 200"
    ],
    "correctIndex": 0,
    "explanation": "`notFound()` рендерит ближайший `not-found.tsx` в иерархии сегментов. Файл сегмента teams ближе, чем fallback уровня приложения, поэтому выигрывает он.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Что проверяет этот компонентный тест?\n\n```\nimport { render, screen, fireEvent } from \"@testing-library/react\";\ntest(\"counter increments\", () => {\n  render(<Counter />);\n  fireEvent.click(screen.getByRole(\"button\"));\n  expect(screen.getByText(\"1\")).toBeInTheDocument();\n});\n```",
    "options": [
      "Что для счётчика требуется production-сервер",
      "Что клик по кнопке обновляет отрендеренный счётчик до 1 в симулированном DOM",
      "Что роутер Next.js предзагружает страницу",
      "Что шрифты скачиваются с Google"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library рендерит компонент в jsdom, запускает настоящее событие клика и утверждает итоговый DOM. Production-сервер и браузерная навигация не участвуют.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Команда деплоит эту сборку на чисто статический хост. Какого ожидания им следует придерживаться?\n\n```\n// next.config.js\nmodule.exports = { output: \"export\" };\n// next build writes the out/ folder\n```",
    "options": [
      "Server Actions и Route Handlers продолжают работать на хосте",
      "Хост автоматически запускает `next start`",
      "Им нужно убрать серверные возможности, такие как API Route Handlers, из экспортированного вывода",
      "Изображения оптимизируются загрузчиком по умолчанию без сервера"
    ],
    "correctIndex": 2,
    "explanation": "Статический экспорт содержит HTML и ассеты без сервера Next.js для выполнения обработчиков или действий. Поэтому серверные возможности не могут быть частью этого деплоя.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Запуск сборки с `ANALYZE=true` против этого конфига даёт что?\n\n```\nconst withBundleAnalyzer = require(\"@next/bundle-analyzer\")({ enabled: process.env.ANALYZE === \"true\" });\nmodule.exports = withBundleAnalyzer({});\n```",
    "options": [
      "Балл производительности lighthouse",
      "План миграции базы данных",
      "Статический экспорт в `out/`",
      "Визуализации клиентского/серверного бандла для инспекции того, что поставляется"
    ],
    "correctIndex": 3,
    "explanation": "Включение плагина анализатора бандла выдаёт при сборке интерактивные отчёты о составе бандла. Эти отчёты помогают находить тяжёлые клиентские зависимости, которые нужно переместить или удалить.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Оба роутера определяют `/about`. Какой обслуживает запрос?\n\n```\n// app/about/page.tsx renders “App about”\n// pages/about.tsx renders “Pages about”\n```",
    "options": [
      "Страница App Router, поскольку маршруты `app` имеют приоритет при пересечении",
      "Страница Pages Router, поскольку `pages` старше",
      "Случайный роутер на каждый запрос",
      "Ни один; пересекающиеся маршруты удаляются"
    ],
    "correctIndex": 0,
    "explanation": "Проект может содержать оба роутера во время миграции, и разрешение маршрутов сначала проверяет App Router. Поэтому для `/about` выигрывает `app/about/page.tsx`.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Как ссылаются на `logo.png`, если он находится в `public`?\n\n```\n<File tree: public/logo.png>\n// Candidate code:\n<img src=\"/logo.png\" alt=\"Logo\" />\n```",
    "options": [
      "Его нужно импортировать, чтобы получить захешированный URL",
      "Он отдаётся по `/logo.png` и ссылается корневым пути, а не импортом",
      "Отдаётся только по `/public/logo.png`",
      "Автоматически встраивается в CSS"
    ],
    "correctIndex": 1,
    "explanation": "Файлы из `public` копируются как есть и отдаются от корня сайта. Ссылка `/logo.png` работает напрямую; импорты предназначены для ассетов, обрабатываемых сборщиком.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Программная навигация с `/feed` на `/photo/7` с этим файлом показывает что?\\napp/@modal/(..)photo/[id]/page.tsx renders <dialog>Photo 7</dialog>\\napp/@modal/default.tsx returns null",
    "options": [
      "404, поскольку каноническая страница вне feed",
      "Полную страницу фото без диалога при каждой навигации",
      "Диалог в модальном слоте поверх ленты",
      "Страница ленты, продублированная дважды"
    ],
    "correctIndex": 2,
    "explanation": "Сегмент `(..)` перехватывает соседний маршрут фото при программной навигации из контекста ленты. Его рендеринг в модальный слот накладывает диалог, пока лента остаётся позади него.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "app-router",
      "intercepting-routes"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Странице Pages Router нужно внедрить аналитический скрипт в серверный `<head>`. Какой файл может это сделать?\\npages/_document.tsx extends the server document\\npages/_app.tsx wraps page components in React",
    "options": [
      "`pages/_app.tsx`, поскольку он оборачивает каждую страницу",
      "Любой клиентский компонент через `useEffect` до отрисовки",
      "Импорт CSS-модуля",
      "`pages/_document.tsx`, который управляет начальным серверным документом, включая `<head>`"
    ],
    "correctIndex": 3,
    "explanation": "Только `_document` настраивает отрендеренную сервером оболочку документа в Pages Router. `_app` компонует деревья React внутри этой оболочки и не может изменить её структуру head.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "scripts"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Запрос на `/old-shoes` приходит с этой конфигурацией. Какой статус и назначение получаются?\nnext.config.js\n\n```\nmodule.exports = {\n  async redirects() {\n    return [{ source: \"/old-shoes\", destination: \"/shoes\", permanent: true }];\n  }\n};\n```",
    "options": [
      "Редирект 308 на `/shoes`",
      "200, отдающий `/old-shoes` внутренне",
      "Редирект 307 на `/`",
      "404 из `not-found.tsx`"
    ],
    "correctIndex": 0,
    "explanation": "`permanent: true` заставляет редирект использовать кэшируемый статус 308, указывая браузеру на `/shoes`. Сама исходная страница для этого запроса никогда не рендерится.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  }
];
