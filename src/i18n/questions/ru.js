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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Зачем выбирать React-фреймворк вроде Next.js вместо обычного React в одностраничном приложении?",
    "options": [
      "Потому что он объединяет маршрутизацию, рендеринг, получение данных и соглашения о развёртывании в одну цепочку инструментов",
      "Потому что обычный React не умеет рендерить компоненты",
      "Потому что он заменяет JavaScript другим языком",
      "Потому что он полностью устраняет необходимость в этапе сборки"
    ],
    "correctIndex": 0,
    "explanation": "Next.js добавляет окружающую инфраструктуру, которой один React не предоставляет, поэтому решения о маршрутизации и рендеринге задаются соглашениями, а не собираются вручную.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Что означает гибридный рендеринг для приложения на Next.js?",
    "options": [
      "Каждая страница должна использовать один и тот же метод рендеринга",
      "Способ рендеринга выбирается для каждого маршрута отдельно, смешивая статический, динамический, серверный и клиентский рендеринг",
      "Сервер и браузер должны рендерить идентичные деревья",
      "Только домашняя страница рендерится на сервере"
    ],
    "correctIndex": 1,
    "explanation": "У разных маршрутов разные потребности в свежести данных и интерактивности, поэтому Next.js позволяет каждому маршруту выбрать подходящую стратегию рендеринга вместо навязывания одной модели глобально.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "static-generation"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Как маршрутизация по файловой системе сокращает конфигурацию по сравнению с роутером, написанным вручную?",
    "options": [
      "Маршруты хранятся в таблице базы данных",
      "Маршруты генерируются из комментариев в компонентах",
      "Маршруты объявляются добавлением файлов в папки с установленными соглашениями",
      "Маршруты должны быть зарегистрированы в next.config.js"
    ],
    "correctIndex": 2,
    "explanation": "Размещение файлов страниц в ожидаемых каталогах автоматически создаёт маршруты, поскольку фреймворк сканирует структуру папок вместо чтения центрального списка маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "routing"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Является ли create-next-app зависимостью времени выполнения у сгенерированного приложения?",
    "options": [
      "Да, каждая страница импортирует его",
      "Да, производственный сервер запускает его",
      "Нет, сгенерированным приложениям вообще не нужны зависимости",
      "Нет, он только создаёт каркас файлов проекта; во время выполнения приложение зависит от next и react"
    ],
    "correctIndex": 3,
    "explanation": "Инструмент создания каркаса записывает шаблон и устанавливает зависимости, но работающий сервер использует next и React, а не инструмент каркаса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Какова основная цель руководства по обновлению Next.js и кодмодов при переходе на мажорную версию?",
    "options": [
      "Переименовать или удалить устаревшие API в существующем коде и конфигурации",
      "Автоматически переработать интерфейс приложения",
      "Заменить менеджер пакетов",
      "Мигрировать к другому хостинг-провайдеру"
    ],
    "correctIndex": 0,
    "explanation": "Мажорные релизы удаляют старые API, поэтому кодмоды механически преобразуют места вызовов, а руководство объясняет ручные изменения, которые инструмент выполнить не может.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "configuration"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Почему версии пакетов next, react и react-dom следует обновлять вместе?",
    "options": [
      "Потому что один пакет содержит все три",
      "Потому что Next.js проверяет и зависит от совместимого релиза React",
      "Потому что они выпускаются под одним номером версии",
      "Потому что разные версии отклоняются npm"
    ],
    "correctIndex": 1,
    "explanation": "Next.js сам рендерит серверные компоненты React, поэтому он тестируется с конкретными сборками React, и несовпадающие версии могут сломать протоколы рендеринга.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Что отличает работу во время сборки от работы во время выполнения при развёртывании Next.js?",
    "options": [
      "Работа во время сборки выполняется только в браузере",
      "Работа во время выполнения должна происходить до развёртывания",
      "Работа во время сборки компилирует страницы; работа во время выполнения обслуживает запросы и может получать данные для каждого запроса",
      "Различия нет; каждый запрос запускает пересборку"
    ],
    "correctIndex": 2,
    "explanation": "Разделение фаз позволяет создать статический результат один раз во время сборки, тогда как динамические маршруты вычисляются при поступлении запросов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Для чего используется папка .next, создаваемая командой next build?",
    "options": [
      "Это репозиторий исходного кода",
      "В ней хранятся загруженные пользовательские файлы",
      "Она заменяет package.json",
      "В ней находится результат сборки, который производственный сервер читает во время выполнения"
    ],
    "correctIndex": 3,
    "explanation": "Производственный сервер обслуживает маршруты из скомпилированного результата в .next, поэтому next start требует предварительной успешной сборки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Какой роутер выбирает create-next-app при создании нового приложения сегодня, если флаги не говорят иного?",
    "options": [
      "App Router в каталоге app",
      "Pages Router в каталоге pages",
      "Никакой роутер, пока он не установлен",
      "Роутер на основе хэша в браузере"
    ],
    "correctIndex": 0,
    "explanation": "App Router является выбором по умолчанию для новых проектов, поскольку он поддерживает серверные компоненты, потоковую передачу и вложенные макеты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Может ли одно приложение Next.js смешивать файлы JavaScript и TypeScript?",
    "options": [
      "Нет, один проект должен выбрать один язык",
      "Да, поддержка TypeScript инкрементальна, и типизированные файлы могут соседствовать с обычным JavaScript",
      "Только в тестовых файлах",
      "Только в pages/api"
    ],
    "correctIndex": 1,
    "explanation": "Next.js не навязывает миграцию по принципу «всё или ничего», поэтому команда может типизировать новые модули, пока старые файлы JavaScript продолжают работать.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Где может находиться корневая папка App Router, если в проекте используется каталог src?",
    "options": [
      "Только внутри src, чтобы маршруты стали /src/...",
      "Как src/app рядом с папками components и lib",
      "Только в корне репозитория, никогда в src",
      "Внутри public, чтобы она отдавалась статически"
    ],
    "correctIndex": 1,
    "explanation": "Next.js обнаруживает каталог app в корне или внутри src, а имя папки app является маркером соглашения, а не сегментом URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Почему файлы, не являющиеся маршрутами, например вспомогательные модули и компоненты, могут находиться внутри папок app, не становясь страницами?",
    "options": [
      "Next.js игнорирует каждый файл, который не является page или layout",
      "Только файлы route.ts создают маршруты",
      "Папка становится публичным маршрутом только тогда, когда содержит page.js или route.js",
      "Файлы внутри app всегда приватны"
    ],
    "correctIndex": 2,
    "explanation": "Создание маршрутов управляется специальными файлами, поэтому компоненты и утилиты, размещённые рядом, доступны через импорт, но не по URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Что даёт префикс подчёркивания у папки app, например _components?",
    "options": [
      "Папка сортируется первой по алфавиту",
      "Все файлы внутри становятся публичными",
      "Для этой папки включается Edge Runtime",
      "Папка помечается приватной и исключается из маршрутизации"
    ],
    "correctIndex": 3,
    "explanation": "Папки с префиксом подчёркивания служат механизмом исключения, позволяющим размещать рядом код, который никогда не должен трактоваться как сегмент маршрута.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Что представляет собой в дереве проекта папка с именем, начинающимся с символа @, например @sidebar?",
    "options": [
      "Слот параллельного маршрута, а не сегмент URL",
      "Приватная папка",
      "Группа маршрутов",
      "Публичная папка ресурсов"
    ],
    "correctIndex": 0,
    "explanation": "Префикс @ создаёт именованный слот, заполняемый родительским макетом, поэтому папка организует параллельный интерфейс, не добавляя текста в путь.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "parallel-routes"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Какой набор содержит только специальные файлы App Router, а не обычные имена компонентов?",
    "options": [
      "Header, Sidebar, Footer, Card",
      "page, layout, loading, error, not-found",
      "index, main, home, root",
      "styles, utils, hooks, types"
    ],
    "correctIndex": 1,
    "explanation": "Эти зарезервированные имена файлов запускают поведение фреймворка для сегмента, тогда как обычные имена являются просто модулями, которые импортирует разработчик.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "app-router"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Какое соглашение об именах файлов предоставляет манифест веб-приложения для сегмента App Router?",
    "options": [
      "app.json в корне проекта",
      "public/config.json, указанный вручную",
      "manifest.json или manifest.ts в сегменте",
      "meta.json внутри папки layout"
    ],
    "correctIndex": 2,
    "explanation": "Соглашение о файле манифеста создаёт манифест и ссылается на него, поэтому метаданные устанавливаемого приложения следуют той же модели на основе папок, что и другие соглашения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Чем импорт изображения из src/assets отличается от ссылки на файл в public?",
    "options": [
      "Публичные импорты проверяются по типам, а импорты ресурсов нет",
      "Публичные файлы можно использовать только в клиентских компонентах",
      "Импортированные ресурсы требуют записи remotePatterns",
      "Импортированные ресурсы могут быть оптимизированы и хэшированы сборщиком, тогда как публичные файлы отдаются как есть"
    ],
    "correctIndex": 3,
    "explanation": "Импорты модулей проходят через конвейер сборки для определения размеров и хэширования, тогда как публичные файлы минуют обработку и сохраняют стабильные URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Где должен находиться прокси-файл относительно каталога app, чтобы Next.js его обнаружил?",
    "options": [
      "В корне проекта или в корне src, если используется каталог src",
      "Внутри app в корневом сегменте",
      "Внутри public рядом со статическими файлами",
      "Вложенным в любой сегмент маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Прокси выполняется до маршрутизации, поэтому он находится рядом с корнем app, а не внутри маршрутизируемого сегмента.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "middleware"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Какие записи обычно входят в .gitignore для сгенерированного проекта Next.js?",
    "options": [
      "src/app и package.json",
      "node_modules, .next и .env.local",
      "Папка public и next.config.js",
      "Только файл README"
    ],
    "correctIndex": 1,
    "explanation": "Зависимости, результат сборки и локальные секреты либо генерируются заново, либо специфичны для машины, поэтому их коммит вызывает шум и утечку учётных данных.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "environment-variables"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Какова роль next-env.d.ts в дереве проекта?",
    "options": [
      "Это написанная вручную точка входа, которая должна экспортировать компонент",
      "Он направляет запросы в каталог app",
      "Он генерируется, чтобы ссылаться на типы Next.js и React для TypeScript",
      "В нём хранятся значения переменных окружения"
    ],
    "correctIndex": 2,
    "explanation": "Сгенерированный файл объявлений даёт редактору и компилятору типы фреймворка, не требуя ручного редактирования.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "typescript"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Как App Router представляет вложенность между папкой dashboard и папкой billing внутри неё?",
    "options": [
      "Как соседние маршруты без общего интерфейса",
      "Как единый плоский список маршрутов в конфигурационном файле",
      "Как вложенные сегменты, где родительские макеты оборачивают дочерние страницы",
      "Как перенаправления от родителя к потомку"
    ],
    "correctIndex": 2,
    "explanation": "Вложенность папок отражает вложенность маршрутов, поэтому каждый родительский сегмент может добавлять макеты, а также границы загрузки и ошибок вокруг своих дочерних элементов.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "routing"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Почему приложение на App Router может использовать разные корневые макеты для разных разделов верхнего уровня?",
    "options": [
      "Корневые макеты генерируются случайно для каждого запроса",
      "Загружается только первый корневой макет в алфавитном порядке",
      "Корневые макеты должны дублироваться на страницах",
      "Группы маршрутов позволяют каждой группе предоставлять собственный корневой макет, не разделяя одну оболочку"
    ],
    "correctIndex": 3,
    "explanation": "Несколько корневых макетов допустимы, когда они разделены группами маршрутов, что позволяет маркетинговым страницам и страницам приложения иметь разные оболочки документа.",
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
    "question": "Что делает частичный рендеринг при мягкой навигации в App Router?",
    "options": [
      "Отправляет только полезную нагрузку изменённых сегментов и переиспользует общие макеты",
      "Заново скачивает все ресурсы новой страницы",
      "Принудительно перезагружает браузер при каждом клике",
      "Полностью рендерит новую страницу на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "Поскольку макеты сохраняются, сервер может передавать потоком только отличающиеся сегменты, сохраняя общую оболочку смонтированной, а состояние нетронутым.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "navigating"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Какие возможности есть исключительно у App Router, а не у Pages Router?",
    "options": [
      "URL на основе файлов",
      "Параллельные и перехватывающие маршруты",
      "Серверный рендеринг",
      "Конечные точки API в /api"
    ],
    "correctIndex": 1,
    "explanation": "Слоты и перехват зависят от композиции вложенных сегментов, которую плоское отображение файлов Pages Router выразить не может.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "parallel-routes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "При композиции в App Router каким по умолчанию является компонент без директивы?",
    "options": [
      "Клиентский компонент",
      "Веб-компонент",
      "Серверный компонент",
      "Статический HTML-файл"
    ],
    "correctIndex": 2,
    "explanation": "Серверный по умолчанию — это ключевая инверсия по сравнению со страницами Pages Router: интерактивность нужно включать явно, а серверный код не попадает в клиентский бандл.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "server-components"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Какие файлы для каждого сегмента позволяют папке определять резервный интерфейс без центральной конфигурации роутера?",
    "options": [
      "_app.tsx и _document.tsx",
      "index.tsx в каждой папке",
      "main.tsx и router.tsx",
      "loading.tsx, error.tsx и not-found.tsx"
    ],
    "correctIndex": 3,
    "explanation": "Каждый сегмент может объявлять свой интерфейс загрузки, ошибки и not-found, поэтому резервные варианты естественно ограничиваются иерархией папок.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "loading-ui"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Где обычно находится получение данных для конечной страницы в App Router?",
    "options": [
      "Рядом, в серверном компоненте, который рендерит результат",
      "В отдельном слое API, который должна вызывать каждая страница",
      "По умолчанию в строке запроса браузерного URL",
      "В глобальном хранилище, инициализированном в _app"
    ],
    "correctIndex": 0,
    "explanation": "Совместное размещение позволяет компоненту, которому нужны данные, ожидать их напрямую, избегая лишних клиентских запросов и передачи пропсов через API.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "data-fetching"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Как управляются метаданные документа в App Router вместо редактирования общего компонента head?",
    "options": [
      "Только через pages/_document.tsx",
      "Через экспорт metadata и generateMetadata для каждого сегмента",
      "Через единый шаблон index.html",
      "Через комментарии CSS в макете"
    ],
    "correctIndex": 1,
    "explanation": "Метаданные экспортируются из тех же файлов сегмента, что и интерфейс, поэтому заголовки могут быть динамическими и ограниченными областью без глобального компонента документа.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "metadata"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Какой файл создаёт конечную точку HTTP внутри сегмента App Router?",
    "options": [
      "api.tsx, экспортирующий компонент",
      "page.ts, возвращающий JSX",
      "route.ts, экспортирующий функции методов HTTP",
      "handler.js в папке handlers"
    ],
    "correctIndex": 2,
    "explanation": "Файл route превращает свой сегмент в конечную точку, а его экспортируемые функции GET или POST напрямую обрабатывают запросы.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-handlers"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Почему App Router поддерживает сосуществование маршрутов Pages Router во время миграции?",
    "options": [
      "Потому что оба роутера должны рендерить каждый URL дважды",
      "Потому что App Router пока не умеет определять страницы",
      "Чтобы старые страницы могли переопределять новые по порядку имён файлов",
      "Чтобы команды могли переносить по одному сегменту за раз вместо переписывания всего приложения"
    ],
    "correctIndex": 3,
    "explanation": "Поэтапная миграция снижает риск: нетронутые страницы продолжают работать в Pages Router, пока перестроенные области используют возможности App Router.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "pages-router"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Как формируются вложенные URL при сопоставлении файлов в Pages Router?",
    "options": [
      "Только из массива routes, переданного в _app",
      "Из отображаемых имён компонентов",
      "Из ссылок, отрисованных на главной странице",
      "Из вложенных папок и файлов, где каждый сегмент добавляет текст пути"
    ],
    "correctIndex": 3,
    "explanation": "Структура папок и есть таблица маршрутов в Pages Router, поэтому pages/docs/intro.tsx естественно становится /docs/intro.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "routing"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Какие зарезервированные файлы существуют в Pages Router помимо компонентов страниц?",
    "options": [
      "Специальные файлы _app, _document, 404 и 500",
      "Файлы layout, template и loading",
      "Файлы global-error и default",
      "Файлы route.ts и proxy.ts"
    ],
    "correctIndex": 0,
    "explanation": "Pages Router использует специальные файлы с префиксом подчёркивания и страницы статусов — другой набор соглашений, чем сегменты App Router.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Какова модель компонента по умолчанию для компонента страницы в Pages Router?",
    "options": [
      "Серверный компонент с отключёнными хуками",
      "Клиентский компонент, отрисовываемый в браузере после серверного HTML",
      "Статический HTML, который не может импортировать React",
      "Web Component, требующий регистрации"
    ],
    "correctIndex": 1,
    "explanation": "Страницы — это обычные компоненты React, которые гидрируются на клиенте, потому что в этом маршрутизаторе нет границы серверных компонентов.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "client-components"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Что предоставляет getStaticPaths для динамических маршрутов Pages Router?",
    "options": [
      "Теги кэша времени выполнения для ответов API",
      "Сопоставители middleware для этих путей",
      "Список конкретных путей для предварительной отрисовки во время сборки",
      "Карта сайта, отправленная поисковым системам"
    ],
    "correctIndex": 2,
    "explanation": "Перечисление параметров во время сборки сообщает генератору, какие динамические страницы создать до поступления любого запроса.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Какое утверждение точно описывает getStaticProps?",
    "options": [
      "Он выполняется на каждый запрос с доступом к заголовкам",
      "Он выполняется в браузере после гидрирования",
      "Он может возвращать элементы JSX как пропсы",
      "Он выполняется на сборочных машинах, и его возвращаемое значение должно быть сериализуемым в пропсы страницы"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку пропсы встраиваются в сгенерированные HTML и JSON, через границу сборки проходят только сериализуемые данные.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Какой контекст получает getServerSideProps, которого нет у getStaticProps?",
    "options": [
      "Объекты входящего запроса и ответа среди полей его контекста",
      "Только папку вывода сборки",
      "Состояние клиентского компонента после монтирования",
      "Исключительно сгенерированные статические параметры"
    ],
    "correctIndex": 0,
    "explanation": "Методы данных на запрос могут читать cookies и заголовки, потому что выполняются внутри сервера, обрабатывающего именно этот запрос.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Почему getInitialProps считается устаревшим в руководствах по Pages Router?",
    "options": [
      "Он работает только в App Router",
      "Он выполняется и при серверной, и при клиентской навигации, и выводит страницы из автоматической статической оптимизации",
      "Это хук препроцессора CSS",
      "Он требует отдельного сервера API"
    ],
    "correctIndex": 1,
    "explanation": "Метод данных, который может выполняться на клиенте, нельзя статически оптимизировать тем же образом, поэтому современные руководства предпочитают раздельные статические и серверные методы.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Как страница Pages Router может получить свежие данные после гидрирования без метода данных?",
    "options": [
      "Вызвав getStaticProps из эффекта",
      "Определив обработчик маршрута в том же файле",
      "Выполнив запрос в эффекте с помощью клиентской библиотеки данных, такой как SWR",
      "Экспортировав generateMetadata"
    ],
    "correctIndex": 2,
    "explanation": "Клиентская загрузка меняет серверную предварительную отрисовку на свежесть после монтирования, что подходит для дашбордов, данные которых индивидуальны для каждого пользователя.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Какая специальная страница статуса позволяет проекту Pages Router настроить вывод серверных ошибок?",
    "options": [
      "pages/error.tsx",
      "pages/500.tsx",
      "app/global-error.tsx",
      "pages/_error.tsx для всех ошибок как задокументированный вариант уровня страницы"
    ],
    "correctIndex": 3,
    "explanation": "Проекты Pages Router обрабатывают 500 в продакшене через соглашение _error, а 404.tsx покрывает именно несопоставленные маршруты.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "error-handling"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Почему страницы Pages Router обычно получают данные как pageProps в _app?",
    "options": [
      "_app оборачивает каждую страницу и передаёт дальше пропсы, предоставленные методами данных",
      "pageProps — это класс CSS, сливаемый со страницей",
      "Маршрутизатор автоматически внедряет сегменты URL как пропсы",
      "pageProps полностью заменяет пропс Component"
    ],
    "correctIndex": 0,
    "explanation": "Сигнатура компонента App предоставляет Component и pageProps, чтобы общие провайдеры могли единообразно передавать данные, полученные на сервере.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Когда next.config.js обычно вычисляется при развёртывании в продакшене?",
    "options": [
      "Во время сборки и запуска сервера, а не непрерывно на каждый запрос",
      "Один раз на каждый входящий запрос, заново каждый раз",
      "Только внутри клиентских компонентов",
      "Только когда файл страницы меняется в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Конфигурация формирует сервер и сборку, поэтому она загружается на этих этапах, а не перечитывается для отдельных запросов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Какие формы может принимать основная конфигурация Next.js?",
    "options": [
      "Только JSON-файл",
      "Модуль JavaScript или TypeScript, включая асинхронную функцию, возвращающую конфигурацию",
      "Блок пользовательских свойств CSS",
      "Только настройки, жёстко заданные в package.json"
    ],
    "correctIndex": 1,
    "explanation": "Поддержка функций и промисов позволяет конфигурации зависеть от окружения или этапов, тогда как обычные объекты остаются распространённым случаем.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Почему к опциям под ключом experimental относятся осторожно?",
    "options": [
      "Они игнорируются в продакшен-сборках",
      "Они требуют Pages Router",
      "Их поведение и форма могут меняться между релизами без гарантий стабильности",
      "Они глобально отключают проверку TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Экспериментальные флаги предваряют незавершённые возможности, поэтому продакшен-код, зависящий от них, рискует сломаться при обновлении.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Если next.config.js читает process.env.BASE_PATH, когда фиксируется это значение?",
    "options": [
      "При каждом посещении из браузера",
      "Когда пользователь нажимает Link",
      "Никогда; конфигурация не может читать переменные окружения",
      "Когда модуль конфигурации загружается на сервере при сборке или запуске"
    ],
    "correctIndex": 3,
    "explanation": "Код конфигурации выполняется в Node.js во время загрузки, поэтому окружение, присутствующее в этот момент, определяет итоговые настройки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Что контролирует опция distDir?",
    "options": [
      "Папку, которая получает вывод сборки вместо .next",
      "Куда копируются статические ресурсы из public",
      "Каталог, содержащий файлы маршрутов",
      "Где хранятся загруженные медиафайлы"
    ],
    "correctIndex": 0,
    "explanation": "Переименование каталога вывода влияет на инструменты и скрипты развёртывания, которые ожидают привычное расположение .next.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Что настраивает pageExtensions?",
    "options": [
      "Какие форматы изображений выдаёт оптимизатор",
      "Какие расширения файлов считаются страницами маршрутов",
      "Какие шрифты скачивает next/font",
      "Какие локали поддерживает маршрутизатор"
    ],
    "correctIndex": 1,
    "explanation": "Расширение списка позволяет файлам вроде .mdx становиться страницами, потому что маршрутизатор распознаёт только настроенные расширения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Зачем команде устанавливать compress: false в next.config.js?",
    "options": [
      "Чтобы отключить оптимизацию изображений",
      "Чтобы принудительно включить динамическую отрисовку",
      "Чтобы восходящий прокси обрабатывал gzip вместо Next.js",
      "Чтобы отключить минификацию JavaScript"
    ],
    "correctIndex": 2,
    "explanation": "Когда CDN или обратный прокси уже сжимает ответы, двойное сжатие тратит процессорное время, поэтому отключение встроенного шага намеренно.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "performance"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Что произойдёт, если next.config.js экспортирует опцию недопустимой формы при запуске?",
    "options": [
      "Next.js молча игнорирует весь файл на каждый запрос",
      "Только клиентские компоненты не гидрируются",
      "Недопустимая опция трактуется как маршрут",
      "Проверка при запуске или сборке сообщает об ошибке конфигурации"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурация проверяется до обслуживания, поэтому некорректные файлы быстро завершаются ошибкой, а не приводят к непредсказуемому поведению во время выполнения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Как конфигурация может различаться между сборками для разработки и продакшена?",
    "options": [
      "Ветвлением по значению phase, передаваемому в функцию конфигурации",
      "Редактированием компонентов страниц для каждого окружения",
      "Изменением только переменных CSS",
      "Никак; одна статическая конфигурация обслуживает оба варианта"
    ],
    "correctIndex": 0,
    "explanation": "Функция конфигурации получает текущий phase, что позволяет настройкам вроде rewrites нацеливаться на API разработки отдельно от продакшена.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Каково значение по умолчанию для poweredByHeader и зачем его менять?",
    "options": [
      "По умолчанию false; установка true включает сжатие",
      "По умолчанию true; установка false прекращает рекламу фреймворка в ответах",
      "По умолчанию true; отключение ускоряет гидрирование",
      "По умолчанию false; включение добавляет заголовки безопасности"
    ],
    "correctIndex": 1,
    "explanation": "Подавление заголовка X-Powered-By снижает возможности фингерпринтинга, не влияя на маршрутизацию или отрисовку.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "next-config"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Что контролирует images.formats в next.config.js?",
    "options": [
      "Расширения файлов, считающиеся страницами",
      "Какие современные форматы может выдавать оптимизатор изображений, например avif или webp",
      "Какие шрифты предзагружаются",
      "Папку вывода для статических экспортов"
    ],
    "correctIndex": 1,
    "explanation": "Ограничение форматов обменивает меньший объём передаваемых данных на стоимость кодирования, поэтому оптимизатор согласует только перечисленные типы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Что настраивают deviceSizes и imageSizes для next/image?",
    "options": [
      "Максимальный размер загруженных файлов",
      "Размер отображения оверлея разработки",
      "Точки останова, используемые для генерации адаптивных вариантов ширины",
      "Количество параллельных воркеров"
    ],
    "correctIndex": 2,
    "explanation": "Варианты ширины выводятся из этих списков, поэтому их настройка избегает генерации размеров, которые макет никогда не отображает.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Что меняет eslint.ignoreDuringBuilds: true?",
    "options": [
      "Проверки TypeScript тоже отключаются",
      "Страницы освобождаются от линтера только в режиме разработки",
      "Правила ESLint удаляются из проекта",
      "next build создаёт вывод, не запуская ESLint, оставляя линтинг для CI"
    ],
    "correctIndex": 3,
    "explanation": "Отделение линтинга от сборки ускоряет конвейеры развёртывания ценой возможной отправки кода, который линтер пометил бы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Чем опция env в next.config.js отличается от файла .env?",
    "options": [
      "Она встраивает значения в бандлы из самого объекта конфигурации",
      "Она хранит секреты только на сервере",
      "Её читает браузер из эндпоинта JSON",
      "Она полностью заменяет загрузку dotenv"
    ],
    "correctIndex": 0,
    "explanation": "Значения, помещённые в env, подставляются в код во время сборки, что делает их фактически публичными, если они не используются только на сервере.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "environment-variables"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Что выявляет reactStrictMode:true во время разработки?",
    "options": [
      "Дополнительный размер продакшен-бандла",
      "Нежелательные побочные эффекты путём двойного вызова рендеров и эффектов в режиме разработки",
      "Отключённое гидрирование повсюду",
      "Превращение серверных компонентов в клиентские компоненты"
    ],
    "correctIndex": 1,
    "explanation": "Строгий режим намеренно повторяет работу в режиме разработки, чтобы нечистые компоненты громко падали до продакшена.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "client-components"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "На что влияет productionBrowserSourceMaps: true?",
    "options": [
      "Только серверные трассировки стека",
      "Карты исходников CSS в режиме разработки",
      "Поставляются ли браузерные карты исходников в продакшене, что помогает отладке ценой размера",
      "Извлечение метаданных изображений"
    ],
    "correctIndex": 2,
    "explanation": "Поставка карт помогает отладке продакшена в браузере, но увеличивает размер загрузки для каждого посетителя.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Чем assetPrefix отличается от basePath?",
    "options": [
      "basePath добавляет префикс только к URL ресурсов",
      "Это точные синонимы",
      "assetPrefix переписывает URL страниц",
      "assetPrefix загружает ресурсы сборки с префиксом CDN, тогда как маршруты остаются без префикса"
    ],
    "correctIndex": 3,
    "explanation": "Отделение хостинга ресурсов от маршрутизации позволяет статическим файлам жить на CDN, пока HTML-маршруты сохраняют обычные пути.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Что контролирует skipTrailingSlashRedirect?",
    "options": [
      "Происходит ли перенаправление-исправление завершающего слэша, когда включён trailingSlash",
      "Сохраняют ли изображения завершающие слэши в URL",
      "Добавляет ли dev-сервер слэши к маршрутам API",
      "Завершаются ли папки статических экспортов файлом index.html"
    ],
    "correctIndex": 0,
    "explanation": "Он предотвращает автоматический шаг перенаправления, чтобы rewrites или прокси могли сами обрабатывать нормализацию слэшей.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "redirects-rewrites"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Для чего используется onDemandEntries?",
    "options": [
      "TTL кэша для страниц ISR",
      "Как долго скомпилированные страницы остаются в памяти dev-сервера до освобождения",
      "Количество воркеров предварительной отрисовки",
      "Исключения сопоставителя прокси"
    ],
    "correctIndex": 1,
    "explanation": "В режиме разработки записи управляют удержанием памяти для скомпилированных страниц, балансируя скорость пересчёта и использование оперативной памяти.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Что раскрывает logging.fetches.fullUrl в режиме разработки?",
    "options": [
      "IP-адреса клиентов для каждого запроса",
      "Только URL оптимизации изображений",
      "Полные URL запросов в серверных логах запросов, что помогает отладке кэша",
      "Текст запроса к базе данных"
    ],
    "correctIndex": 2,
    "explanation": "Подробное логирование запросов показывает, какие URL запрашивались во время отрисовки, помогая выявить случайные незакэшированные вызовы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "data-fetching"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "В каком порядке разрешаются одноимённые переменные между dotenv-файлами во время next dev?",
    "options": [
      ".env всегда побеждает любой специфичный файл",
      "Файлы объединяются в алфавитном порядке имён",
      ".env.local побеждает .env.development.local, затем .env.development, затем .env",
      "В режиме разработки загружается только .env.local"
    ],
    "correctIndex": 2,
    "explanation": "Более специфичные файлы для текущего окружения и машины имеют приоритет, поэтому локальные переопределения не требуют правки общих файлов.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Что получает клиентский компонент для имени переменной, доступной только на сервере, в process.env?",
    "options": [
      "Настоящее секретное значение",
      "Пустую строку с предупреждением",
      "Значение из .env.example",
      "undefined, потому что для браузера встраиваются только имена с префиксом NEXT_PUBLIC_"
    ],
    "correctIndex": 3,
    "explanation": "То, что попадёт в браузер, определяет сборка бандла, поэтому имена без префикса никогда не доходят до клиентского кода и там вычисляются как undefined.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "client-components"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Почему изменение значения NEXT_PUBLIC_ требует пересборки, чтобы повлиять на браузеры?",
    "options": [
      "Значение подставляется в клиентский бандл во время компиляции",
      "Браузеры кэшируют файлы .env",
      "Сервер кэширует переменные окружения для каждого маршрута",
      "Переменные NEXT_PUBLIC_ читаются из куки"
    ],
    "correctIndex": 0,
    "explanation": "Встраивание «запекает» значение в поставляемый JavaScript, поэтому новое значение появляется только после перекомпиляции бандла.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Когда загружаются .env.production и .env.development?",
    "options": [
      "Всякий раз, когда запускается любой сервер",
      "Только когда NODE_ENV соответствует этому окружению",
      "Только во время тестов",
      "При каждой клиентской навигации"
    ],
    "correctIndex": 1,
    "explanation": "Файлы для конкретного окружения позволяют различать общие значения по умолчанию для боевого окружения и разработки без ветвлений в коде.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Какую роль играет закоммиченный файл .env.example?",
    "options": [
      "Он поставляет настоящие боевые секреты",
      "Он переопределяет .env.local во время выполнения",
      "Он документирует нужные имена переменных с заглушками значений для коллег",
      "Он отдаётся браузерам как конфигурация"
    ],
    "correctIndex": 2,
    "explanation": "Примерные файлы передают структуру конфигурации, а настоящие значения остаются в игнорируемых локальных файлах.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Почему стоит валидировать переменные окружения при запуске сервера?",
    "options": [
      "Потому что браузеры требуют валидации",
      "Чтобы автоматически зашифровать значения",
      "Чтобы скопировать их в публичные ресурсы",
      "Чтобы сразу упасть с понятной ошибкой вместо непонятных сбоев во время выполнения позже"
    ],
    "correctIndex": 3,
    "explanation": "Перехват отсутствующих или некорректных переменных при старте превращает ошибки развёртывания в немедленные, диагностируемые сбои.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Можно ли сменить секрет, доступный только на сервере, в обработчике маршрута без пересборки клиентского бандла?",
    "options": [
      "Да, потому что серверный код читает окружение процесса во время выполнения",
      "Нет, любое изменение окружения требует пересборки",
      "Только если имя начинается с NEXT_PUBLIC_",
      "Только после правки next.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Серверные бандлы вычисляют process.env для каждого процесса, поэтому перезапуск с новыми значениями меняет секреты без перекомпиляции браузерного кода.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "route-handlers"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Что происходит, когда одна и та же переменная определена и в .env.local, и в .env во время разработки?",
    "options": [
      "Оба значения конкатенируются",
      "Значение из .env.local побеждает по приоритету",
      "Значение из .env побеждает, потому что загружается последним",
      "Next.js отказывается запускаться из-за дубликатов"
    ],
    "correctIndex": 1,
    "explanation": "Порядок приоритетов детерминированно разрешает дубликаты: локальные файлы переопределяют общие значения по умолчанию.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Почему переменные NEXT_PUBLIC_ никогда не должны хранить секреты API?",
    "options": [
      "Они шифруются при передаче",
      "Они истекают после одного запроса",
      "Они встраиваются в общедоступный для скачивания JavaScript",
      "Они видны только авторизованным пользователям"
    ],
    "correctIndex": 2,
    "explanation": "Всё, что встроено для браузера, читается любым посетителем, поэтому секретам место исключительно в серверном окружении.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Загружает ли Next.js автоматически файлы .env внутри папки public как конфигурацию?",
    "options": [
      "Да, файлы в public являются источниками конфигурации",
      "Загружаются только файлы с именем .env.public",
      "Только в боевых сборках",
      "Нет, загрузка dotenv следует соглашениям корня проекта"
    ],
    "correctIndex": 3,
    "explanation": "По соглашению конфигурационные файлы лежат в корне; размещение в public вместо этого сделало бы их статически доступными для скачивания.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "project-structure"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Как Next.js компилирует TypeScript во время сборки?",
    "options": [
      "Прося браузер удалять типы",
      "Только через tsc, порождающий файлы JavaScript",
      "Полностью игнорируя аннотации типов",
      "Транспиляцией через SWC, тогда как проверка типов выполняется отдельным шагом валидации"
    ],
    "correctIndex": 3,
    "explanation": "Транспиляция и проверка типов разделены, поэтому ошибки типов могут провалить сборку, код которой скомпилировался бы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Что происходит по умолчанию, когда `next build` встречает настоящую ошибку типа?",
    "options": [
      "Сборка падает, пока ошибка не будет исправлена или явно проигнорирована",
      "Сборка выдаёт предупреждение и всё равно всегда выходит",
      "Молча пропускается только эта страница",
      "TypeScript автоматически переписывает файл"
    ],
    "correctIndex": 0,
    "explanation": "Провал сборки мешает выпустить код, нарушающий типы проекта, если только команда сознательно не откажется от этого.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Почему сгенерированный tsconfig.json может меняться после начальной настройки?",
    "options": [
      "Редакторы переписывают его из настроек форматирования",
      "Next.js может корректировать параметры компилятора по мере необходимости для маршрутов и плагинов",
      "Git-хуки пересоздают его каждую ночь",
      "npm install заменяет его каждый раз"
    ],
    "correctIndex": 1,
    "explanation": "Фреймворк владеет частями конфигурации, нужными для его плагинов и типов маршрутов, поэтому ручные правки должны ожидать пересоздания.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Что должно оставаться синхронизированным, чтобы разрешался алиас импорта вроде \"@/lib/db\"?",
    "options": [
      "Только зависимости из package.json",
      "Маршрут в app/ для каждого алиаса",
      "Сопоставление paths в tsconfig.json, общее для компилятора и сборщика",
      "Список префиксов NEXT_PUBLIC_"
    ],
    "correctIndex": 2,
    "explanation": "Алиасы — это соглашение компилятора, поэтому сопоставление в tsconfig сообщает и проверке типов, и разрешению модулей, куда указывает @.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Что произойдёт с next-env.d.ts, если удалить его из TypeScript-проекта?",
    "options": [
      "Поддержка TypeScript теряется навсегда",
      "Сервер разработки отказывается запускаться навсегда",
      "Все файлы .tsx становятся JavaScript",
      "Он пересоздаётся при следующем запуске dev или build"
    ],
    "correctIndex": 3,
    "explanation": "Этот файл — сгенерированный шаблонный код, ссылающийся на типы фреймворка, поэтому инструмент пересоздаёт его, а не считает исходником.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Как типизируются params для динамической страницы в современном App Router?",
    "options": [
      "Как Promise, разрешающийся в значения сегмента",
      "Как синхронная запись строк",
      "Как необработанный URL запроса",
      "Они нетипизированы по замыслу"
    ],
    "correctIndex": 0,
    "explanation": "Последние версии моделируют params асинхронно, поэтому страницы ждут их через await и явно типизируют разрешённую форму.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Какую выгоду даёт типизация запроса обработчика маршрута как NextRequest?",
    "options": [
      "Автоматическую аутентификацию",
      "Доступ к помощникам разбора nextUrl сверх стандартного Request",
      "Преобразование в клиентский компонент",
      "Статический рендеринг обработчика"
    ],
    "correctIndex": 1,
    "explanation": "NextRequest расширяет веб-Request помощниками разобранного URL и куки, а тип открывает их без приведений.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "route-handlers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Зачем типизировать аргументы серверного действия на границе?",
    "options": [
      "Одни типы авторизуют вызывающего",
      "Они шифруют полезную нагрузку",
      "Они документируют ожидаемые сериализуемые формы и ловят несоответствия на этапе компиляции",
      "Они заменяют валидацию во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Типы на этапе компиляции рано ловят ошибки разработчика, но недоверенный ввод всё равно требует проверки во время выполнения на сервере.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "server-actions"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Может ли JavaScript-файл участвовать в проверке типов внутри TypeScript-проекта Next.js?",
    "options": [
      "Никогда; JS-файлы невидимы для tsc",
      "Только если переименовать в .tsx",
      "Только в папках тестов",
      "Да, с настройками checkJs и JSDoc или allowJs"
    ],
    "correctIndex": 3,
    "explanation": "Поэтапная типизация позволяет командам постепенно проверять унаследованный JavaScript вместо единовременной конвертации всей кодовой базы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Что включает опция компилятора strict в сгенерированном tsconfig.json?",
    "options": [
      "Строгие проверки null и связанные флаги безопасности",
      "Двойной рендеринг в строгом режиме React",
      "Принудительный динамический рендеринг",
      "Обязательные серверные компоненты"
    ],
    "correctIndex": 0,
    "explanation": "Строгие настройки рано выявляют проблемы безопасности null и неявного any, поэтому сгенерированные проекты начинают со strict.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Что определяет интерфейс на конечном URL в App Router?",
    "options": [
      "Файл page.js в этом сегменте, обёрнутый предковыми макетами",
      "Только ближайший файл layout",
      "Первый по алфавиту компонент в папке",
      "Запись маршрута в next.config.js"
    ],
    "correctIndex": 0,
    "explanation": "Страницы — это конечный интерфейс, а макеты компонуются вокруг них, поэтому URL разрешаются в файлы page внутри их цепочки папок.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "app-router"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Какие украшения папок не добавляют текст в URL?",
    "options": [
      "Динамические сегменты в квадратных скобках",
      "Группы маршрутов в круглых скобках и параллельные слоты с префиксом @",
      "Перехватывающие сегменты с многоточием",
      "Обычные именованные папки"
    ],
    "correctIndex": 1,
    "explanation": "Группы и слоты организуют только композицию, поэтому они могут перестраивать макеты, не меняя адреса.",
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
    "question": "Чем сегмент в скобках отличается от перехватывающего сегмента?",
    "options": [
      "Сегменты в скобках не могут появляться в макетах",
      "Перехватывающие сегменты только для API-маршрутов",
      "Сегмент в скобках совпадает ровно с одним фрагментом пути; перехватывающий совпадает с оставшимися фрагментами",
      "Они ведут себя одинаково в params"
    ],
    "correctIndex": 2,
    "explanation": "Динамика на один сегмент захватывает одно значение, а перехватывающий собирает массив всех последующих сегментов.",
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
    "question": "Каков эффект маршрутизации у папки, единственный файл которой — layout.tsx?",
    "options": [
      "Она создаёт публичную страницу по этому пути",
      "Она перенаправляет на родительский сегмент",
      "Она становится статическим публичным ресурсом",
      "Она добавляет обёртку интерфейса для дочерних маршрутов, но сама не создаёт конечную страницу"
    ],
    "correctIndex": 3,
    "explanation": "Макеты компонуются вокруг страниц, поэтому папка только с макетом не имеет конечного интерфейса для отдачи, если не существует дочерней страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "layouts"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Какое соглашение исключает соседнюю папку из таблицы маршрутов?",
    "options": [
      "Префикс папки подчёркиванием",
      "Имя index",
      "Оборачивание в круглые скобки",
      "Добавление файла loading"
    ],
    "correctIndex": 0,
    "explanation": "Приватные папки позволяют компонентам жить рядом с маршрутами, не совпадая с ними, в отличие от групп, которые всё равно маршрутизируют своё содержимое.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Когда и статическая папка, и динамический сосед могут совпасть с URL, кто побеждает?",
    "options": [
      "Тот, чей файл создан раньше",
      "Статический сегмент, потому что точные совпадения имеют приоритет",
      "Всегда динамический сосед, чтобы захватить значения",
      "Next.js выдаёт ошибку неоднозначности при сборке"
    ],
    "correctIndex": 1,
    "explanation": "Порядок специфичности предпочитает буквальные сегменты параметрам, поэтому /blog/about побеждает /blog/[slug] для этого точного пути.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Что вносит файл route.ts в запись таблицы маршрутов своего сегмента?",
    "options": [
      "Страницу, отрендеренную внутри макетов",
      "Статический ресурс, скопированный в public",
      "Обработчики HTTP-методов, отвечающие на запросы по этому пути",
      "Состояние клиентской навигации"
    ],
    "correctIndex": 2,
    "explanation": "Файлы маршрутов завершают маршрутизацию ответами вместо интерфейса, поэтому они сочетаются с конечными точками в стиле API.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Как папки отображаются на сегменты URL для глубоко вложенных страниц?",
    "options": [
      "В URL появляется только имя самой глубокой папки",
      "Порядок папок в URL обратный",
      "Глубина вложенности ограничена двумя",
      "Каждая обычная папка добавляет один сегмент в порядке иерархии"
    ],
    "correctIndex": 3,
    "explanation": "Текст пути повторяет цепочку папок, поэтому app/a/b/c/page.tsx естественно обслуживает /a/b/c.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Почему page.tsx и route.ts не должны сосуществовать в одном сегменте?",
    "options": [
      "Сегмент не может быть одновременно отрендеренной страницей и чистым эндпоинтом",
      "Они используют разные языки",
      "Один файл всегда молча игнорируется",
      "Они удвоили бы глубину URL"
    ],
    "correctIndex": 0,
    "explanation": "У сегмента один конечный контракт: либо HTML-интерфейс, либо необработанные ответы, и неоднозначность там была бы неразрешимой.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Что происходит с URL, у которого нет совпадающего файла page или route в цепочке сегментов?",
    "options": [
      "Ближайший макет рендерится один как страница",
      "Маршрутизация переходит к обработке not-found",
      "Домашняя страница подставляется автоматически",
      "Выдаётся перенаправление на родительский сегмент"
    ],
    "correctIndex": 1,
    "explanation": "Без конечного файла рендерить нечего, поэтому фреймворк вместо этого вызывает соглашение not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "not-found"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Что представляет проп children у макета?",
    "options": [
      "Список имён маршрутов для роутера",
      "Страницу и вложенные сегменты, отрендеренные внутри этого макета",
      "Только прямые дочерние компоненты, написанные в том же файле",
      "Параметры запроса для сегмента"
    ],
    "correctIndex": 1,
    "explanation": "Children — это отрендеренное поддерево ниже макета; именно это делает макеты композируемыми обёртками, а не конечными страницами.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Какое ограничение действует для корневого макета дерева App Router?",
    "options": [
      "Он может опустить html и body, если их предоставляет страница",
      "Каждой папке нужен собственный корневой макет",
      "Он должен определять теги html и body и обязателен один раз на корень",
      "Он должен быть клиентским компонентом"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку корневой макет заменяет прежний шаблон документа, он ровно один раз владеет каркасом документа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Какие значения может получать макет в динамическом сегменте через пропсы в текущих версиях?",
    "options": [
      "Только конечный компонент страницы",
      "Заголовки запроса напрямую",
      "Экземпляр роутера из Pages Router",
      "params для своего сегмента и children"
    ],
    "correctIndex": 3,
    "explanation": "Макеты участвуют в той же модели сегментов, что и страницы, поэтому динамические макеты могут ограничивать общий интерфейс по значению параметра.",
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
    "question": "Чем шаблоны отличаются от макетов при навигации между соседними сегментами?",
    "options": [
      "Макеты перемонтируются при смене сегмента; шаблоны получают новый экземпляр при каждой навигации",
      "Шаблоны остаются смонтированными, а макеты перемонтируются с новым ключом",
      "Это одинаковые файлы с разными именами",
      "Шаблоны не могут содержать серверные компоненты"
    ],
    "correctIndex": 0,
    "explanation": "Перемонтирование шаблонов сбрасывает клиентское состояние и эффекты для каждого дочернего элемента, что подходит страницам, которым нужен свежий интерфейс на каждый сегмент.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Где в иерархии располагаются файлы loading и error относительно макета сегмента?",
    "options": [
      "Снаружи и выше макета",
      "Внутри макета, оборачивая содержащуюся в нём часть страницы",
      "Только в корне приложения",
      "Внутри файлов page.tsx"
    ],
    "correctIndex": 1,
    "explanation": "Границы сегментов вложены в свой макет, поэтому запасные варианты заменяют внутреннее содержимое, а общая обвязка сохраняется.",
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
    "question": "Почему общие данные запрашивают в макете, а не на каждой дочерней странице?",
    "options": [
      "Макеты запрещают получение данных в дочерних элементах",
      "Дочерние элементы не могут быть асинхронными",
      "Один запрос в общем предке избавляет от дублирования одного и того же запроса среди соседей",
      "Данные макета автоматически становятся публичными"
    ],
    "correctIndex": 2,
    "explanation": "Получение данных в предке централизует общие потребности, например текущего пользователя, тогда как листовые страницы запрашивают только то, что уникально для них.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Как макет-клиентский компонент может рендерить дочерние серверные компоненты?",
    "options": [
      "Серверные дочерние элементы становятся клиентским кодом при обёртке",
      "Макеты должны быть серверными компонентами, чтобы принимать children",
      "Дочерние элементы должны быть сериализованы в JSON",
      "Передать их как children из родительского серверного компонента, не импортируя их в клиентский файл"
    ],
    "correctIndex": 3,
    "explanation": "Композиция передаёт уже отрендеренное серверное содержимое через клиентскую границу как проп, сохраняя разделение серверной и клиентской частей.",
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
    "question": "Что происходит с интерфейсом вложенного макета при мягкой навигации между его дочерними элементами?",
    "options": [
      "Общие макеты остаются смонтированными, и перерисовывается только отличающийся сегмент",
      "Всё поддерево макета заменяется каждый раз",
      "Макеты снова запрашиваются с сервера как HTML",
      "Навигация блокируется, пока макеты не размонтируются"
    ],
    "correctIndex": 0,
    "explanation": "Частичный рендеринг повторно использует макеты-предки, что сохраняет их состояние и избегает повторной отправки общей обвязки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Может ли одно дерево маршрутов иметь больше одного корневого макета?",
    "options": [
      "Никогда, сборка отвергает это сразу",
      "Да, когда группы маршрутов разделяют дерево на отдельные корни",
      "Только при включённом Pages Router",
      "Только если один корневой макет находится в src"
    ],
    "correctIndex": 1,
    "explanation": "Отдельные группы могут каждая определять оболочку документа, что позволяет разное оформление для публичных и защищённых разделов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "route-groups"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Какие значения по умолчанию применяются к файлу макета без директивы?",
    "options": [
      "Он становится клиентским компонентом",
      "Он рендерится только в граничной среде выполнения",
      "Это серверный компонент, и он может быть асинхронным",
      "Он не может принимать children"
    ],
    "correctIndex": 2,
    "explanation": "Макеты по умолчанию серверные и могут запрашивать данные напрямую, а интерактивность добавляется выделением небольших клиентских частей.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "server-components"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Что объявляет папка [productId] в сегменте App Router?",
    "options": [
      "Приватную папку для кода продукта",
      "Группу маршрутов для страниц продукта",
      "Динамический сегмент, захватывающий одно значение с именем productId",
      "Статическую папку, отдаваемую из public"
    ],
    "correctIndex": 2,
    "explanation": "Квадратные скобки превращают папку в параметризованный сегмент, поэтому совпадает любой одиночный фрагмент пути, и он становится доступен странице.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Как вложенные динамические сегменты выглядят в объекте params?",
    "options": [
      "Как одна объединённая строка",
      "Открывается только значение листа",
      "Как массив в порядке папок",
      "Как отдельные свойства с ключом по имени каждой папки"
    ],
    "correctIndex": 3,
    "explanation": "Каждая папка в скобках вносит именованное поле, поэтому вложенные маршруты получают каждое захваченное значение отдельно.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Что должен возвращать generateStaticParams для сегмента с именем [slug]?",
    "options": [
      "Массив объектов, содержащих значение slug для каждого пути",
      "Массив полных URL",
      "Одну строку slug",
      "Параметры первого запроса"
    ],
    "correctIndex": 0,
    "explanation": "Генератор перечисляет комбинации параметров, а частичные объекты дополняются значениями родительских сегментов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Что меняет dynamicParams: false для сгенерированного динамического маршрута?",
    "options": [
      "Все динамические значения становятся статическими ресурсами",
      "Существуют только перечисленные пути; остальные отдают 404 вместо генерации по требованию",
      "Сегмент перестаёт принимать параметры",
      "Генерация происходит в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Отключение генерации по требованию делает перечисление на этапе сборки исчерпывающим, что подходит конечным каталогам.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "При поведении dynamicParams по умолчанию что происходит с никогда не сгенерированным значением при первом запросе?",
    "options": [
      "Оно отдаёт 404 до повторного развёртывания",
      "Оно перенаправляет на ближайший статический соседний маршрут",
      "Оно генерируется по требованию и затем кэшируется",
      "Оно рендерит домашнюю страницу"
    ],
    "correctIndex": 2,
    "explanation": "Поведение по умолчанию допускает ленивую генерацию, поэтому новые значения создаются во время запроса и затем кэшируются.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Какие файлы в динамическом сегменте могут читать захваченные параметры?",
    "options": [
      "Только корневой макет",
      "Только клиентские компоненты через хуки",
      "Только файлы route.ts",
      "page, layout и generateMetadata для этого сегмента"
    ],
    "correctIndex": 3,
    "explanation": "Файлы уровня сегмента разделяют один контекст параметров, позволяя макетам и метаданным реагировать на захваченное значение.",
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
    "question": "Как захваченные значения передаются компоненту страницы в текущих версиях?",
    "options": [
      "Через ожидаемый промис params",
      "Синхронно как обычные строки",
      "Только через useSearchParams",
      "Как пропсы, внедрённые next/link"
    ],
    "correctIndex": 0,
    "explanation": "Промис отражает, что значения могут быть динамическими, поэтому await params — это типизированный и поддерживаемый способ доступа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "typescript"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Что делает динамический сегмент со значением, содержащим пробел, закодированный как %20?",
    "options": [
      "Совсем не совпадает",
      "Захватывает декодированное значение \" \", содержащее пробел",
      "Считает %20 новым сегментом",
      "Автоматически перенаправляет на слагифицированный URL"
    ],
    "correctIndex": 1,
    "explanation": "Декодирование URL происходит до захвата, поэтому закодированные символы попадают в params как свои реальные значения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Почему стоит проверять динамический параметр перед использованием его в качестве ключа базы данных?",
    "options": [
      "Параметрам всегда доверяют, потому что маршрутизация их проверила",
      "Параметры приходят с сервера зашифрованными",
      "Маршрутизация захватывает только форму; злоумышленники могут передать произвольные значения",
      "Проверка меняет структуру URL"
    ],
    "correctIndex": 2,
    "explanation": "Динамический сегмент совпадает с чужим вводом, поэтому проверки существования и авторизации по-прежнему нужны на странице.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "data-fetching"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Может ли generateStaticParams находиться в макете, чтобы предрендерить дочерние динамические страницы?",
    "options": [
      "Нет, только в файлах страниц",
      "Только в обработчиках маршрутов",
      "Только в клиентских компонентах",
      "Да, макеты могут экспортировать его для своих динамических дочерних элементов"
    ],
    "correctIndex": 3,
    "explanation": "Параметры статической генерации можно объявить у предков, охватив страницы, вложенные ниже макета.",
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
    "question": "Какой тип у обязательного перехватывающего параметра на странице?",
    "options": [
      "Одна строка, содержащая весь остаток",
      "Число, считающее сегменты",
      "Всегда undefined",
      "Массив захваченных строк сегментов"
    ],
    "correctIndex": 3,
    "explanation": "Захват нескольких фрагментов естественно даёт список, поэтому страницы обычно объединяют массив или проходят по нему.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Чем необязательный перехватывающий параметр отличается на родительском пути?",
    "options": [
      "Он undefined, когда нет дополнительных сегментов",
      "Он пустой массив",
      "Он равен имени родительской папки",
      "Совпадение не удаётся, и отдаётся 404"
    ],
    "correctIndex": 0,
    "explanation": "Необязательность выражается отсутствием, поэтому код должен обрабатывать undefined для голого родительского URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Может ли перехватывающий сегмент встречаться в маршруте обработчика?",
    "options": [
      "Только в API-файлах Pages Router",
      "Да, route.ts внутри папки-перехватчика получает параметр-массив",
      "Нет, обработчики не могут быть динамическими",
      "Только для запросов POST"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики используют ту же модель сегментов, поэтому конечные точки API с подстановочным знаком захватывают остаток так же, как страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "route-handlers"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Что должен возвращать generateStaticParams для перехватывающего сегмента?",
    "options": [
      "Одну плоскую строку на путь",
      "Полные пути URL",
      "Объекты, значение параметра которых — массив строк сегментов",
      "Объекты с числовыми индексами"
    ],
    "correctIndex": 2,
    "explanation": "Каждая сгенерированная комбинация задаёт весь массив, повторяя форму параметра во время выполнения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "static-generation"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Фиксировано ли имя внутри [...name] фреймворком?",
    "options": [
      "Оно всегда должно называться slug",
      "Оно должно совпадать с родительской папкой",
      "Оно игнорируется во время выполнения",
      "Подходит любое допустимое имя идентификатора, и оно становится ключом параметра"
    ],
    "correctIndex": 3,
    "explanation": "Имя папки выбирает разработчик, и params открывает захваченное значение именно под этим ключом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Чем обязательный перехватывающий отличается от необязательного при сопоставлении?",
    "options": [
      "Обязательному нужен хотя бы один завершающий сегмент; необязательный совпадает и с голым родителем",
      "Обязательный совпадает с меньшим числом URL, но быстрее",
      "Необязательный работает только в группах маршрутов",
      "Это синонимы"
    ],
    "correctIndex": 0,
    "explanation": "Двойные скобки делают завершающую часть необязательной, и это единственное различие в сопоставлении.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Где перехватывающий сегмент находится в иерархии папок?",
    "options": [
      "После него могут идти обычные дочерние сегменты",
      "Как конечная папка, чьи дочерние элементы не маршрутизируются отдельно",
      "Только в корне приложения",
      "Только внутри групп маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Поскольку он поглощает остаток, ничто ниже него уже не может совпасть, поэтому это листовое соглашение.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Что произойдёт, если и индексная страница, и необязательный перехватывающий сегмент претендуют на родительский путь?",
    "options": [
      "Необязательный перехватывающий всегда выигрывает",
      "Индексная страница молча игнорируется",
      "Оба претендуют на /docs, создавая конфликт, который должен разрешить разработчик",
      "Маршрутизация чередуется между запросами"
    ],
    "correctIndex": 2,
    "explanation": "Две конечные страницы на один URL неоднозначны, поэтому проекты выбирают одну из них для родительского пути.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "routing"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Как закодированные фрагменты передаются внутри массива перехватывающего сегмента?",
    "options": [
      "Сырыми строками в процентном кодировании",
      "Одной объединённой декодированной строкой",
      "Только первый фрагмент декодируется",
      "Декодированными строками сегментов"
    ],
    "correctIndex": 3,
    "explanation": "Декодирование применяется к каждому сегменту до захвата, поэтому элементы массива содержат читаемые значения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Каково типичное применение необязательного перехватывающего сегмента в маршрутах документации?",
    "options": [
      "Отдавать индекс документации и каждую вложенную страницу темы из одного компонента",
      "Совпадать только с глаголами API",
      "Заменять корневой макет",
      "Обрабатывать запросы статических ресурсов"
    ],
    "correctIndex": 0,
    "explanation": "Одна страница может рендерить индекс, когда параметры отсутствуют, и разрешать вложенные пути, когда они есть.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Какова основная цель папки группы маршрутов?",
    "options": [
      "Организовать маршруты и макеты, не влияя на URL",
      "Добавить сегмент URL, записанный в скобках",
      "Сделать свои страницы приватными",
      "Пометить маршруты для Edge Runtime"
    ],
    "correctIndex": 0,
    "explanation": "Группы разделяют дерево для структуры и ограничения области макетов, оставляя адреса без изменений.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Чем группа маршрутов отличается от приватной папки с подчёркиванием?",
    "options": [
      "Группы скрывают свои страницы; приватные папки их публикуют",
      "Дочерние элементы группы остаются доступными для маршрутизации; папки с подчёркиванием исключаются из маршрутизации",
      "Это взаимозаменяемые названия",
      "Приватные папки вместо этого создают слоты"
    ],
    "correctIndex": 1,
    "explanation": "Круглые скобки упорядочивают, не исключая из маршрутизации, тогда как префикс подчёркивания намеренно удаляет поддерево из таблицы маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "project-structure"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Почему группы маршрутов позволяют иметь несколько корневых макетов?",
    "options": [
      "Корневые макеты автоматически дублируются для каждой папки",
      "Группы отключают корневой макет по умолчанию",
      "Каждая группа образует отдельный корень, разделяя одно пространство URL",
      "Несколько корней разрешены только внутри групп"
    ],
    "correctIndex": 2,
    "explanation": "Разделение по группам позволяет каждой непересекающейся области URL завершаться собственной оболочкой документа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Что происходит, когда две группы на одном уровне определяют страницы для одного и того же URL?",
    "options": [
      "Первая по алфавиту группа побеждает без предупреждения",
      "Обе страницы отображаются друг над другом",
      "Запрос чередуется между ними",
      "Ошибка конфликта маршрутов, потому что у одного URL будет две страницы"
    ],
    "correctIndex": 3,
    "explanation": "Уникальность URL неизменна, поэтому пересекающиеся страницы групп отклоняются, а не разрешаются неоднозначно.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Может ли группа маршрутов быть вложена в другие папки или динамические сегменты?",
    "options": [
      "Да, группы могут появляться на любом уровне, чтобы ограничить организацию и макеты",
      "Нет, группы существуют только в корне приложения",
      "Только внутри параллельных слотов",
      "Только рядом с корневым макетом"
    ],
    "correctIndex": 0,
    "explanation": "Группы — это соглашение об именовании для любого сегмента, поэтому они могут сегментировать большие поддеревья везде, где структура помогает.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Что меняется, когда существующая страница перемещается в группу маршрутов без других правок?",
    "options": [
      "К его URL добавляется имя группы",
      "Его URL остаётся прежним, но теперь могут применяться родительские макеты из группы",
      "Она перестаёт быть доступной для маршрутизации",
      "Она становится параллельным слотом"
    ],
    "correctIndex": 1,
    "explanation": "Перемещение не меняет URL, но меняет структуру, и именно поэтому оно может переопределить область макетов, не ломая ссылки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Может ли группа маршрутов содержать собственные границы загрузки и ошибок?",
    "options": [
      "Нет, границы должны находиться в корне",
      "В группах разрешены только файлы ошибок",
      "Да, общие резервные интерфейсы можно ограничить поддеревом группы",
      "Границы в группах применяются ко всему приложению"
    ],
    "correctIndex": 2,
    "explanation": "Соглашения сегментов компонуются внутри групп, поэтому резервный интерфейс можно подогнать под каждый раздел.",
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
    "question": "Почему группы называют описательно, например (marketing) и (dashboard)?",
    "options": [
      "Имена становятся сегментами URL, которые видят пользователи",
      "Имена определяют режим рендеринга",
      "Круглые скобки требуют описательных имён для маршрутизации",
      "Они документируют назначение для разработчиков, не попадая в пользовательские пути"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку группы невидимы в URL, осмысленные имена сообщают структуру только сопровождающим.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Отвечает ли сама папка группы маршрутов на запрос к её родительскому пути?",
    "options": [
      "Нет, URL по-прежнему предоставляет файл страницы в дочернем сегменте",
      "Да, она отображает свой макет как страницу",
      "Только если она содержит макет",
      "Она перенаправляет к своему первому дочернему элементу"
    ],
    "correctIndex": 0,
    "explanation": "Группы — прозрачные контейнеры, поэтому конечные страницы внутри них определяют, что обслуживают URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Как группы помогают, когда разделам нужна разная общая обвязка?",
    "options": [
      "Дублируя корневой макет для каждой страницы",
      "Давая каждому разделу собственный макет в папке, не влияющей на URL",
      "Отключая макеты глобально",
      "Принудительно используя клиентские компоненты в каждом разделе"
    ],
    "correctIndex": 1,
    "explanation": "Ограничение макетов по группам — главный структурный выигрыш: публичные и приватные оболочки остаются раздельными.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Что представляет собой специальный проп children макета со слотами?",
    "options": [
      "Список имён папок слотов",
      "Слот по умолчанию для основного содержимого страницы",
      "Только дочерние элементы клиентских компонентов",
      "Сопоставленный ответ route.ts"
    ],
    "correctIndex": 1,
    "explanation": "Children — это неявный основной слот, а папки @ приходят как дополнительные именованные пропы рядом с ним.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Что делает default.tsx внутри папки параллельного слота?",
    "options": [
      "Он становится страницей URL слота",
      "Он навсегда отключает слот",
      "Он предоставляет резервный интерфейс, когда ни один подмаршрут не соответствует слоту",
      "Он экспортирует метаданные для слота"
    ],
    "correctIndex": 2,
    "explanation": "Резервные файлы заполняют слоты, для которых URL не находит соответствия, предотвращая дыры при жёсткой навигации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Может ли каждый параллельный слот иметь независимые файлы загрузки и ошибок?",
    "options": [
      "Нет, слоты разделяют одну границу",
      "Только слот children может корректно обрабатывать сбой",
      "Только файлы ошибок, но никогда файлы загрузки",
      "Да, слоты — независимые поддеревья со своими соглашениями"
    ],
    "correctIndex": 3,
    "explanation": "Независимая навигация для каждого слота подразумевает независимые резервные варианты, поэтому одна медленная панель не должна блокировать страницу.",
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
    "question": "Почему параллельные маршруты сочетают с перехватывающими маршрутами для модальных окон?",
    "options": [
      "Чтобы одновременно отображать страницу и её модальный оверлей в отдельных слотах",
      "Чтобы полностью отключить изменения URL",
      "Потому что модальные окна не могут быть компонентами",
      "Чтобы избежать необходимости в макете"
    ],
    "correctIndex": 0,
    "explanation": "Слот страницы сохраняет нижележащее содержимое, а перехваченный слот показывает диалог, что соответствует пользовательскому опыту ленты фотографий.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Что происходит при жёсткой навигации, когда у слота нет подходящей подстраницы и нет default.tsx?",
    "options": [
      "Предыдущее содержимое слота сохраняется навсегда",
      "Слот отображает требование резервного варианта, что обычно вызывает 404 для несопоставленных состояний",
      "К URL добавляется имя слота",
      "Слот молча клонирует страницу children"
    ],
    "correctIndex": 1,
    "explanation": "Без резервного варианта фреймворк не может заполнить слот для запрошенного URL, поэтому сообщает, что ничего не найдено.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "not-found"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Как имя папки слота становится доступным в родительском макете?",
    "options": [
      "Путём прямого импорта пути папки",
      "Через useSearchParams",
      "Как проп, названный по имени папки без знака @",
      "Как CSS-класс на странице"
    ],
    "correctIndex": 2,
    "explanation": "Префикс @ отбрасывается для формирования имени пропа, что по соглашению связывает папки с композицией макета.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Может ли параллельный слот содержать собственные вложенные макеты и страницы?",
    "options": [
      "Нет, слоты содержат только один компонент",
      "Разрешены только файлы загрузки",
      "Слоты не могут содержать страницы",
      "Да, каждый слот — это полноценное поддерево с соглашениями"
    ],
    "correctIndex": 3,
    "explanation": "Слоты ведут себя как независимые деревья маршрутов, включая собственные страницы, макеты и границы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Что означает независимая навигация слотов при мягкой навигации?",
    "options": [
      "Каждый слот может менять свою подстраницу, не затрагивая остальные",
      "Все слоты должны навигировать вместе",
      "Слоты заменяются обычными якорями",
      "Меняется только URL браузера"
    ],
    "correctIndex": 0,
    "explanation": "Состояние для каждого слота позволяет открыть модальное окно, пока позиция прокрутки и содержимое основной ленты остаются нетронутыми.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "navigating"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Должен ли каждый именованный слот отображаться родительским макетом?",
    "options": [
      "Да, неотображённые слоты вызывают ошибку сборки",
      "Нет, макет выбирает, какие пропы слотов разместить",
      "Можно опустить только children",
      "Слоты отображаются автоматически над children"
    ],
    "correctIndex": 1,
    "explanation": "Пропы — это точки композиции по желанию, поэтому макеты могут полностью игнорировать слот на некоторых размерах экрана.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Приводит ли ввод имени папки слота после слэша напрямую на страницу слота?",
    "options": [
      "Да, /@team — это его URL",
      "Только в режиме разработки",
      "Нет, папки @ не являются сегментами URL ни на какой глубине",
      "Только для GET-запросов"
    ],
    "correctIndex": 2,
    "explanation": "Слоты существуют для композиции внутри макетов, поэтому их имена никогда не появляются в адресах браузера.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Что означает префикс (.) в имени перехватывающей папки?",
    "options": [
      "Сопоставление с корнем приложения",
      "Сопоставление на два уровня выше",
      "Сопоставление с сегментом на том же уровне маршрутизации",
      "Сопоставление с каждым оставшимся сегментом"
    ],
    "correctIndex": 2,
    "explanation": "Соглашения с точками отсчитывают относительные уровни от текущего сегмента, поэтому (.) нацелен на собственный уровень.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "На что нацелен префикс (..)?",
    "options": [
      "На сегмент того же уровня",
      "Исключительно на корневой сегмент",
      "На остаток, охватывающий все сегменты",
      "На сегмент на один уровень выше текущей папки"
    ],
    "correctIndex": 3,
    "explanation": "Каждая дополнительная .. поднимается на один уровень иерархии, прежде чем спуститься в именованный сегмент.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "На что нацелен (..)(..) из глубоко вложенной папки?",
    "options": [
      "На два уровня выше текущего сегмента",
      "На тот же уровень",
      "На каждого родителя сразу",
      "На файл корневого макета"
    ],
    "correctIndex": 0,
    "explanation": "Повторение подъёма компонует относительное нацеливание, достигая сегментов на два предка выше.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "На что нацелен префикс (...) независимо от глубины вложенности?",
    "options": [
      "Только на соседние сегменты",
      "На сегмент в корне приложения",
      "На ближайший динамический сегмент",
      "На все сегменты с таким именем где угодно"
    ],
    "correctIndex": 1,
    "explanation": "Три точки выражают абсолютную цель, устраняя необходимость считать предков.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Когда применяется перехват?",
    "options": [
      "Одинаково при жёстких загрузках и мягких навигациях",
      "Только во время сборки",
      "Только при клиентских мягких навигациях",
      "Только в Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "Сервер не может знать, что при холодной загрузке подразумевалось модальное окно, поэтому перехват — это поведение клиентской навигации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Заменяет ли перехваченная папка каноническую страницу для своего URL?",
    "options": [
      "Да, она удаляет настоящий маршрут",
      "Только в продакшен-сборках",
      "Она заменяет её везде",
      "Нет, каноническая страница по-прежнему обслуживает жёсткие загрузки; перехват лишь накладывается поверх при мягкой навигации"
    ],
    "correctIndex": 3,
    "explanation": "Общие URL, сохраняемые в закладки, должны полностью отображаться при холодной загрузке, поэтому оба маршрута сосуществуют по замыслу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Какие префиксы относительны папки, содержащей перехватывающий маршрут?",
    "options": [
      "(.) и (..) отсчитываются от содержащего сегмента",
      "(...) тоже отсчитывается от содержащего сегмента",
      "Все префиксы — абсолютные URL",
      "Префиксы отсчитываются от корневого макета"
    ],
    "correctIndex": 0,
    "explanation": "Относительные префиксы разрешаются относительно расположения папки, что определяет каноническую цель.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Какую проблему пользовательского опыта решают перехватывающие маршруты для модальных окон?",
    "options": [
      "Модальные окна не могут обновлять URL",
      "Открытие модального окна может сохранить нижележащую страницу и её состояние, показывая при этом общий URL",
      "Модальным окнам нужны отдельные приложения",
      "Диалоги не могут содержать ссылки"
    ],
    "correctIndex": 1,
    "explanation": "Перехват сохраняет фоновый контекст, который обычная навигация уничтожила бы, при этом глубокая ссылка остаётся действительной.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Где обычно отображается перехваченное содержимое в макете со слотами?",
    "options": [
      "Вместо корневого макета",
      "Внутри папки public",
      "Внутри параллельного слота @modal",
      "Как ответ route.ts"
    ],
    "correctIndex": 2,
    "explanation": "Именованный слот является точкой монтирования, позволяя слоту страницы оставить фоновый маршрут нетронутым.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Что происходит, когда пользователь закрывает перехваченное модальное окно, возвращаясь мягкой навигацией?",
    "options": [
      "Браузер выгружает приложение",
      "Каноническая страница заменяет фоновую ленту",
      "URL очищается до корня",
      "Нижележащая страница остаётся с нетронутым состоянием"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку фон никогда не размонтировался, возврат восстанавливает точный предыдущий контекст.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Почему next/link рендерит настоящий элемент ссылки?",
    "options": [
      "Потому что React требует хостовые элементы",
      "Чтобы полностью избежать клиентской навигации",
      "Только для целей стилизации",
      "Чтобы ссылки работали без JavaScript, при клике средней кнопкой и с вспомогательными технологиями"
    ],
    "correctIndex": 3,
    "explanation": "Прогрессивное улучшение означает, что href по-прежнему работает как обычная ссылка на документ, а JavaScript улучшает её до мягкой навигации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Чем отличается предзагрузка в продакшене для статических и динамических маршрутов?",
    "options": [
      "Статические маршруты предзагружаются полностью; динамические маршруты предзагружаются только до ближайшей границы загрузки",
      "Оба типа никогда не предзагружаются",
      "Динамические маршруты предзагружаются агрессивнее",
      "Предзагрузка происходит только в режиме разработки"
    ],
    "correctIndex": 0,
    "explanation": "Глубина предзагрузки отражает стоимость рендеринга, поэтому динамические страницы прогревают оболочку, а не устаревшие данные.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "performance"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Каково поведение прокрутки по умолчанию после навигации по Link на новую страницу?",
    "options": [
      "Позиция прокрутки сохраняется точно",
      "Новая страница начинается сверху",
      "Страница прокручивается к подвалу",
      "Прокрутка отключена в продакшене"
    ],
    "correctIndex": 1,
    "explanation": "Начало страницы соответствует привычному ожиданию от документа, а для интерфейсов, похожих на вкладки, можно от него отказаться.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Как современный компонент Link обрабатывает дочернюю ссылку?",
    "options": [
      "Разработчик должен вручную вложить элемент a",
      "Дочерние элементы игнорируются, если не задан legacyBehavior",
      "Link сам рендерит ссылку вокруг переданного содержимого",
      "Link вместо этого рендерит кнопку"
    ],
    "correctIndex": 2,
    "explanation": "Современный Link сам отвечает за рендеринг ссылки, поэтому ручное вложение <a> не нужно и может привести к недопустимой разметке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Какие формы может принимать свойство href у Link?",
    "options": [
      "Только абсолютные внешние URL",
      "Только динамические шаблоны",
      "Функции, возвращающие пути",
      "Строка пути или объект с pathname и query"
    ],
    "correctIndex": 3,
    "explanation": "Объектная форма собирает URL из шаблонов и структурированных значений query, безопасно их кодируя.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Почему для внутренних маршрутов лучше Link, а не обычная ссылка?",
    "options": [
      "Link включает клиентскую навигацию, предзагрузку и переиспользование общего макета",
      "Ссылки не могут указывать на внутренние пути",
      "Ссылки рендерятся медленнее",
      "Link шифрует адрес назначения"
    ],
    "correctIndex": 0,
    "explanation": "Возможности фреймворка привязаны к Link, поэтому внутренняя навигация избегает полных перезагрузок и переиспользует уже смонтированные макеты.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Что происходит, когда Link указывает на внешний абсолютный URL?",
    "options": [
      "Он переписывает его во внутренний маршрут",
      "Он рендерит обычную ссылку на этот URL без клиентской маршрутизации",
      "Предзагрузка скачивает внешнюю страницу",
      "Сборка падает из-за внешних ссылок"
    ],
    "correctIndex": 1,
    "explanation": "Внешние адреса обходят маршрутизатор и ведут себя как обычные ссылки, а внутренние получают мягкую навигацию.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Может ли серверный компонент рендерить Link, не становясь клиентским файлом?",
    "options": [
      "Нет, Link навязывает use client импортирующим модулям",
      "Только внутри обработчиков маршрутов",
      "Да, Link — это клиентский строительный блок, который фреймворк предоставляет серверным деревьям",
      "Только в файлах Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "Серверные компоненты могут импортировать клиентские компоненты фреймворка, поэтому навигационным ссылкам не нужна смена границы.",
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
    "question": "Когда для Link предпочтительнее replace?",
    "options": [
      "Для ссылок в подвале, которые должны накапливать историю",
      "Только для внешних URL",
      "Всегда, когда целевая страница статическая",
      "После входа или выхода, когда возврат назад не должен снова открывать экран авторизации"
    ],
    "correctIndex": 3,
    "explanation": "Замена записи истории моделирует смену состояния, а не новое место, которое пользователь решил посетить.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "В каком виде должно быть закодировано значение query в объектном href?",
    "options": [
      "Структурированные значения, которые маршрутизатор сериализует и кодирует за вас",
      "Сырая строка с пробелами, вставленная в URL",
      "JSON-блоб",
      "Отдельный Link для каждого параметра"
    ],
    "correctIndex": 0,
    "explanation": "Структурированные href устраняют ошибки ручного кодирования, в том числе с зарезервированными символами в значениях.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Какие методы предоставляет объект навигации App Router?",
    "options": [
      "push, replace, back, forward, refresh и prefetch",
      "Только push и устаревший reload",
      "getInitialProps и поверхностная маршрутизация",
      "Управление генерацией статических параметров"
    ],
    "correctIndex": 0,
    "explanation": "Хук возвращает небольшой императивный интерфейс для перемещений по истории, обновления кэша и ручной предзагрузки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Что даёт router.prefetch при вызове при наведении?",
    "options": [
      "Ничего до клика",
      "Он прогревает целевой маршрут, чтобы последующая навигация была быстрее",
      "Он отправляет ожидающие формы",
      "Он очищает кэш маршрутизатора"
    ],
    "correctIndex": 1,
    "explanation": "Ручная предзагрузка обменивает ранний расход трафика на ощущаемую скорость при предсказуемых следующих шагах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Чем router.refresh отличается от полной перезагрузки?",
    "options": [
      "Он только очищает кэш браузера",
      "Он пересобирает продакшен-бандл",
      "Он заново запрашивает серверные данные для текущего маршрута, сохраняя состояние клиента",
      "Он переходит на главную страницу"
    ],
    "correctIndex": 2,
    "explanation": "Обновление инвалидирует устаревшие серверные данные, не размонтируя клиентское дерево, как это сделала бы перезагрузка документа.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Почему в App Router нет аналога router.events?",
    "options": [
      "События удалили без замены",
      "Навигация всегда мгновенная",
      "События остались только в файлах Pages Router случайно",
      "Вместо этого прогресс моделируется через переходы, состояния ожидания и эффекты на основе pathname"
    ],
    "correctIndex": 3,
    "explanation": "Конкурентный рендеринг показывает ожидающий интерфейс через примитивы React, а не через колбэки жизненного цикла на единственном экземпляре маршрутизатора.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "pages-router"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Как интерфейсу фильтров обновлять параметры поиска в App Router без перезагрузки документа?",
    "options": [
      "Вызывая router.replace с новым query и отключённой прокруткой",
      "Изменяя window.location.search",
      "Редактируя адресную строку только через форму с GET",
      "Сохраняя параметры в куки"
    ],
    "correctIndex": 0,
    "explanation": "Программный replace запускает мягкую навигацию, позволяя серверному компоненту перерендериться с новыми searchParams и сохранить прокрутку.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "data-fetching"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Что возвращает useSearchParams и где его можно использовать?",
    "options": [
      "Изменяемый объект URL, доступный в серверных компонентах",
      "ReadonlyURLSearchParams внутри клиентского компонента, желательно под Suspense для статических страниц",
      "Полные заголовки запроса",
      "Promise с параметрами"
    ],
    "correctIndex": 1,
    "explanation": "Клиентские хуки читают текущий URL, а статической генерации нужна граница, чтобы окружающее содержимое могло быть предварительно отрендерено.",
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
    "question": "Какое поведение прокрутки действует при навигации по истории назад и вперёд?",
    "options": [
      "Всегда сбрасывается наверх, как при новом переходе",
      "Навсегда отключает прокрутку",
      "Восстанавливает прежнюю позицию для этой записи истории",
      "Прокручивает к подвалу"
    ],
    "correctIndex": 2,
    "explanation": "Восстановление истории соответствует ожиданиям браузера, в отличие от новых переходов, которые по умолчанию начинаются сверху.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Почему хуки навигации должны находиться в клиентских компонентах?",
    "options": [
      "Серверные компоненты не могут рендерить ссылки",
      "Хуки зарезервированы для макетов",
      "Маршрутизатор существует только во время сборки",
      "Хуки читают местоположение браузера и состояние маршрутизатора, недоступные на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Текущий URL и императивная навигация — это клиентские задачи, поэтому серверные родители передают колбэки или рендерят Link.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "На чём держится интерфейс ожидания навигации при медленной мягкой навигации?",
    "options": [
      "Переходы и границы загрузки сегментов, которые сохраняют старый интерфейс до готовности",
      "Подписки на события маршрутизатора из Pages Router",
      "События загрузки окна",
      "Ручной опрос pathname"
    ],
    "correctIndex": 0,
    "explanation": "React сохраняет текущий экран интерактивным, пока следующий сегмент передаётся потоком, поэтому индикаторы загрузки берутся из границ, а не из колбэков.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "loading-ui"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Как usePathname помогает со стилизацией активной ссылки?",
    "options": [
      "Он возвращает следующий предполагаемый путь до навигации",
      "Он возвращает текущий pathname, чтобы ссылки могли сравнивать себя с ним",
      "Он изменяет URL без навигации",
      "Он также предоставляет параметры query"
    ],
    "correctIndex": 1,
    "explanation": "Сравнение актуального pathname с целью ссылки — надёжный способ отметить активный маршрут.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Какие коды состояния используют redirect() и permanentRedirect() в серверном коде App Router?",
    "options": [
      "301 для обоих",
      "307 временный для redirect, 308 постоянный для permanentRedirect",
      "302 для обоих",
      "200 со скриптом Location"
    ],
    "correctIndex": 1,
    "explanation": "Сохранение семантики метода важно для отправки форм, поэтому значения по умолчанию в Next.js различают временные и постоянные перенаправления.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "navigating"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Как redirect() останавливает рендеринг в серверном компоненте?",
    "options": [
      "Возвращая специальный элемент",
      "Устанавливая window.location",
      "Выбрасывая сигнал управления потоком, который фреймворк превращает в ответ с перенаправлением",
      "Завершая процесс Node"
    ],
    "correctIndex": 2,
    "explanation": "Выброс исключения позволяет вызывающему коду естественно прерваться; бездумный перехват нарушил бы контракт навигации.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-components"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "В каком порядке применяются переписывания из конфигурации относительно файловой системы?",
    "options": [
      "Все переписывания выполняются после каждой проверки файлов",
      "Файловая система всегда важнее любой фазы",
      "Фазы влияют только на внешние URL",
      "beforeFiles до файловой системы, afterFiles после, fallback последним"
    ],
    "correctIndex": 3,
    "explanation": "Фазы позволяют ранним правилам переопределять реальные страницы или аккуратно возвращаться к ним, давая осознанный контроль приоритета.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Что делает внешний адрес переписывания с URL в браузере?",
    "options": [
      "Оставляет видимый URL неизменным, проксируя содержимое",
      "Меняет его на внешний хост",
      "Всегда добавляет хост как параметр query",
      "Не работает вне режима разработки"
    ],
    "correctIndex": 0,
    "explanation": "Переписывания — это прозрачные серверные сопоставления, поэтому они подходят для проксирования API за путём собственного домена.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Почему NextResponse.redirect требует абсолютный URL в обработчике маршрута?",
    "options": [
      "Относительные ответы недопустимы в HTTP",
      "Хелпер строит заголовок Location из объекта URL относительно источника запроса",
      "Перенаправления работают только между источниками",
      "Обработчики не могут знать текущий путь"
    ],
    "correctIndex": 1,
    "explanation": "Передача new URL(path, request.url) явно и безопасно привязывает цель к источнику входящего запроса.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Почему Server Actions обычно выполняют перенаправление после успешного изменения данных?",
    "options": [
      "Чтобы автоматически повторно отправить форму",
      "Чтобы скрыть конечную точку действия",
      "Чтобы следовать Post/Redirect/Get, так что обновления не повторяют изменение данных",
      "Чтобы обойти ревалидацию"
    ],
    "correctIndex": 2,
    "explanation": "PRG отделяет запрос, изменяющий данные, от запроса просмотра, предотвращая случайную повторную отправку при перезагрузке.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-actions"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Как захваченные значения используются в адресе перенаправления из конфигурации?",
    "options": [
      "Повторно использовать можно только числовые индексы",
      "Захваты автоматически добавляются как query",
      "Адрес назначения должен совпадать с источником",
      "Имена из источника подставляются в соответствующие плейсхолдеры адреса назначения"
    ],
    "correctIndex": 3,
    "explanation": "Параметры шаблона переносятся, что позволяет декларативно перемещать, например, /old/:slug в /new/:slug.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "В чём практическая разница между временными и постоянными перенаправлениями для браузеров и кэшей?",
    "options": [
      "Постоянные перенаправления могут агрессивно кэшироваться и стать трудными для отмены",
      "Никакой; браузеры обращаются с ними одинаково",
      "Временные перенаправления никогда не отправляются по HTTPS",
      "Постоянные перенаправления сохраняют только GET"
    ],
    "correctIndex": 0,
    "explanation": "Кэши учитывают постоянство, поэтому ошибочное постоянное перенаправление может сохраняться ещё долго после исправления конфигурации.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Где код прокси может выполнить перенаправление до маршрутизации?",
    "options": [
      "Только после рендеринга страницы",
      "До того, как запрос достигнет своего маршрута, во время выполнения прокси",
      "Только в клиентских компонентах",
      "Исключительно во время сборки"
    ],
    "correctIndex": 1,
    "explanation": "Прокси выполняется перед маршрутизатором, поэтому именно там место для проверок авторизации и перенаправлений нормализации локали.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "middleware"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Чем переписывание отличается от проксирующего обработчика маршрута к внешнему API?",
    "options": [
      "Переписывания меняют видимый URL",
      "Обработчики не могут возвращать внешнее содержимое",
      "Переписывания — это декларативные сопоставления в конфигурации; обработчики — это код с обработкой запроса",
      "Переписывания требуют заголовков аутентификации"
    ],
    "correctIndex": 2,
    "explanation": "Выбор переписываний из конфигурации для простого сопоставления и обработчиков для логики сохраняет разделение обязанностей и читаемость.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Что отправляет сервер для поддерева серверного компонента?",
    "options": [
      "Только его JavaScript-бандл",
      "Исходные файлы для гидратации",
      "Отрендеренный HTML плюс сериализованная полезная нагрузка компонента для клиентских границ",
      "WebSocket-соединение для последующих рендеров"
    ],
    "correctIndex": 2,
    "explanation": "Полезные нагрузки Flight описывают дерево, чтобы клиентские компоненты могли монтироваться в нужных местах без передачи серверного кода.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Почему серверным компонентам не нужны состояния загрузки на основе эффектов для собственных данных?",
    "options": [
      "Эффекты запрещены во фреймворке",
      "Данные всегда приходят из props",
      "Браузеры предзагружают их запросы",
      "Они выполняются после разрешения данных в теле компонента с помощью await"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронный серверный рендеринг загружает данные во время рендеринга, поэтому ожидание обрабатывают границы Suspense, а не клиентские эффекты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Какое направление импорта допустимо через границу?",
    "options": [
      "Серверный компонент импортирует клиентский компонент",
      "Клиентский компонент импортирует серверный модуль базы данных",
      "Оба направления всегда допустимы",
      "Серверные компоненты импортируют обработчики маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Серверные родители могут рендерить клиентские листья, но клиентский код не должен втягивать серверные модули в браузерный бандл.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Что даёт импорт пакета server-only?",
    "options": [
      "Он полифилит браузерные API",
      "Он выбрасывает ошибку при случайном импорте в клиентский код",
      "Он шифрует учётные данные базы данных",
      "Он заменяет директиву use client"
    ],
    "correctIndex": 1,
    "explanation": "Защитный импорт превращает ошибки границы в ошибки сборки вместо утечки серверного кода.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Какие значения могут передаваться из серверного компонента в клиентский как props?",
    "options": [
      "Любые экземпляры классов и открытые соединения",
      "Узлы DOM",
      "Сериализуемые данные, при этом серверные действия служат исключением для функций",
      "Объекты запроса с сокетами"
    ],
    "correctIndex": 2,
    "explanation": "Props сериализуются при передаче, поэтому выживают только структуры данных; действия фреймворк адресует особым образом.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Как серверно отрендеренный контент может оказаться внутри клиентской обёртки?",
    "options": [
      "Импортом серверного файла в клиентский модуль",
      "Преобразованием его флагом компилятора",
      "Загрузкой его из публичных ресурсов",
      "Передачей его как children из серверного родителя"
    ],
    "correctIndex": 3,
    "explanation": "Композиция через children сохраняет выполнение на сервере, пока клиентская обёртка обеспечивает интерактивное окружение вокруг него.",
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
    "question": "Когда рендерятся динамические серверные компоненты?",
    "options": [
      "На сервере при каждом запросе или во время статической генерации, в зависимости от маршрута",
      "Только в браузере после гидратации",
      "Во время npm install",
      "Только внутри сервис-воркеров"
    ],
    "correctIndex": 0,
    "explanation": "В обеих моделях рендеринг происходит на сервере; статическая генерация лишь переносит эту работу на время сборки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "static-generation"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Какая браузерная возможность недоступна внутри серверного компонента?",
    "options": [
      "Ожидание результатов fetch",
      "Чтение window.location или localStorage",
      "Импорт CSS",
      "Рендеринг компонентов Link"
    ],
    "correctIndex": 1,
    "explanation": "На сервере нет браузерных глобальных объектов, поэтому клиентские API должны находиться в клиентских компонентах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Почему серверные компоненты могут импортировать тяжёлые серверные библиотеки, не раздувая браузер?",
    "options": [
      "Бандлер удаляет их как неиспользуемый код из всех бандлов",
      "Тяжёлые библиотеки автоматически раздаются с CDN",
      "Их код никогда не попадает в клиентский бандл",
      "Импорты по умолчанию ленивые"
    ],
    "correctIndex": 2,
    "explanation": "Исключение из клиентского графа — это архитектурная гарантия, которая позволяет напрямую обращаться к базе данных.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "performance"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Может ли серверный компонент рендерить другой серверный компонент через прямой импорт?",
    "options": [
      "Нет, композиции требуют клиентских обёрток",
      "Только через обработчики маршрутов",
      "Только на страницах маршрутизатора страниц",
      "Да, серверные деревья компонуются как обычный React на сервере"
    ],
    "correctIndex": 3,
    "explanation": "Композиция в одной среде не ограничена, поэтому поддеревья с интенсивными данными естественно вкладываются в страницы.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Как влияет импорт клиентского компонента в серверный компонент на импортирующий модуль?",
    "options": [
      "Он превращает и импортирующий файл в клиентский",
      "Он заставляет гидратироваться всю страницу",
      "Он отключает серверную загрузку данных в родителе",
      "Ничего; в клиентский граф попадают только импортированный модуль и его собственные импорты"
    ],
    "correctIndex": 3,
    "explanation": "Границы направлены: директива помечает импортированное поддерево, а не импортирующего серверного родителя.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Какие возможности требуют клиентского компонента в маршрутизаторе приложения?",
    "options": [
      "Хуки, обработчики событий и браузерные API",
      "Загрузка данных из базы данных",
      "Рендеринг статической разметки",
      "Импорт модулей CSS"
    ],
    "correctIndex": 0,
    "explanation": "Интерактивность и браузерное состояние живут в браузерной среде исполнения, и именно к этому подключает граница.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Как клиентский компонент впервые доставляется при запросе страницы?",
    "options": [
      "Только как JavaScript без начального HTML",
      "Как HTML, отрендеренный на сервере, а затем гидратированный в браузере",
      "Как статический файл из каталога public",
      "Сервис-воркером после загрузки"
    ],
    "correctIndex": 1,
    "explanation": "Серверный рендеринг клиентских листьев даёт немедленную первую отрисовку, а гидратация добавляет интерактивность после.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Почему директиву ставят на маленький лист, а не на большой родитель?",
    "options": [
      "Листья не могут хранить состояние",
      "Директива работает только в файлах-листьях",
      "Более низкая граница оставляет больше дерева серверно отрендеренным и вне бандла",
      "Родители не могут импортировать детей"
    ],
    "correctIndex": 2,
    "explanation": "Минимизация клиентского поддерева — главная оптимизация бандла, поэтому интерактивность изолируется там, где она нужна.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Что происходит с обычными модулями, импортированными клиентским компонентом?",
    "options": [
      "Они остаются только серверными",
      "Они загружаются с CDN",
      "Они выполняются одинаково на обеих сторонах",
      "Они становятся частью клиентского графа и бандла"
    ],
    "correctIndex": 3,
    "explanation": "Клиентский граф транзитивен от границы, поэтому серверные утилиты нельзя импортировать туда.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Может ли клиентский компонент напрямую импортировать и рендерить модуль серверного компонента?",
    "options": [
      "Нет; серверный контент должен приходить как children или props из серверного родителя",
      "Да, импорты не ограничены",
      "Только если он асинхронный",
      "Только для layout"
    ],
    "correctIndex": 0,
    "explanation": "Прямой импорт втянул бы серверный код в браузерный граф, поэтому композиция передаёт отрендеренный контент внутрь.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Почему серверный родитель не может передать обычную функцию onClick клиентскому ребёнку?",
    "options": [
      "Функции всегда сериализуемы",
      "Props через границу должны сериализоваться; серверные функции не являются простыми данными",
      "Клиентские дети запрещают колбэки",
      "React запрещает встроенные обработчики"
    ],
    "correctIndex": 1,
    "explanation": "Формат передачи несёт данные и ссылки на действия, а не произвольные замыкания с сервера.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Что происходит с состоянием в layout клиентского компонента при мягкой навигации к дочерней странице?",
    "options": [
      "Оно сбрасывается, потому что layout перемонтируется вместе со страницами",
      "Оно копируется на новую страницу",
      "Оно сохраняется, потому что общий layout остаётся смонтированным",
      "Оно хранится в URL"
    ],
    "correctIndex": 2,
    "explanation": "Постоянные предки — это механизм, благодаря которому интерактивные оболочки переживают изменения маршрута.",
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
    "question": "Что означает граница, экспортируемая файлом с директивой, для его импортов в библиотеке компонентов?",
    "options": [
      "Директивы игнорируются внутри пакетов",
      "Каждый файл библиотеки нуждается в директиве",
      "Пакеты вместо этого должны быть помечены server-only",
      "Компоненты библиотеки с директивой считаются клиентскими точками входа"
    ],
    "correctIndex": 3,
    "explanation": "Опубликованные клиентские компоненты несут директиву, чтобы потребители могли безопасно импортировать их из серверных деревьев.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Почему компонентам маршрутизатора страниц не нужна директива?",
    "options": [
      "В модели маршрутизатора страниц страницы по умолчанию рендерятся на клиенте, и объявлять серверную границу не нужно",
      "Они не могут использовать хуки",
      "Директивы там являются ошибками сборки",
      "Страницы всегда являются статическими файлами"
    ],
    "correctIndex": 0,
    "explanation": "Директива существует, чтобы включить клиентский рендеринг внутри дерева, где по умолчанию используется сервер; в старом маршрутизаторе такого различия нет.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "pages-router"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "Чем автоматическая мемоизация fetch отличается от кэша данных?",
    "options": [
      "Мемоизация устраняет дубликаты одинаковых GET-запросов в рамках одного серверного рендера; кэш данных сохраняется между запросами",
      "Это один и тот же кэш",
      "Мемоизация длится день",
      "Кэш данных применяется только к мутациям"
    ],
    "correctIndex": 0,
    "explanation": "Дедупликация в пределах запроса предотвращает повторную работу внутри дерева, а постоянный кэш полностью обслуживает последующие рендеры.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Чего достигает паттерн предзагрузки с кэшируемой функцией fetch?",
    "options": [
      "Он отключает кэширование для этого ресурса",
      "Он запускает fetch заранее без await, чтобы дочерний компонент позже мог дождаться того же выполняющегося промиса",
      "Он переносит загрузку данных в браузер",
      "Он принудительно включает динамический рендеринг"
    ],
    "correctIndex": 1,
    "explanation": "Немедленный вызов с последующим ожиданием перекрывает сетевое время с другой работой рендеринга, устраняя искусственные водопады.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Почему в маршрутизаторе приложения данные загружают внутри компонента, который их рендерит?",
    "options": [
      "Чтобы централизовать всю загрузку в корневом layout",
      "Потому что страницы не могут получать props",
      "Чтобы границы загрузки ограничивались именно той секцией, которой нужны данные",
      "Чтобы полностью избежать серверных компонентов"
    ],
    "correctIndex": 2,
    "explanation": "Загрузка данных рядом с местом использования естественно сочетается с Suspense для каждой секции, позволяя быстрым секциям стримиться раньше медленных.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Когда клиентская загрузка данных библиотекой вроде SWR уместна, несмотря на серверную загрузку?",
    "options": [
      "Для публичных страниц товаров всегда",
      "Никогда в приложениях Next.js",
      "Только в API-маршрутах маршрутизатора страниц",
      "Для сильно интерактивных пользовательских представлений, опрашивающих сервер или зависящих от браузерного состояния"
    ],
    "correctIndex": 3,
    "explanation": "Требования к свежести и интерактивности определяют сторону; ни один подход не является универсально правильным.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Что должен сделать код после fetch в серверном компоненте, прежде чем доверять телу ответа?",
    "options": [
      "Проверить res.ok и обработать или выбросить ошибки для границ",
      "Предположить успех, потому что fetch никогда не отклоняется",
      "Сначала разобрать JSON, а проверить позже",
      "Повторять попытки только в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Ошибки HTTP разрешаются как успешные fetch-промисы, поэтому явная обработка статуса не даёт отрендерить ошибочные полезные нагрузки как данные.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "error-handling"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Как серверный компонент может передать промис fetch клиентскому компоненту?",
    "options": [
      "Замыканием над серверной функцией fetch",
      "Запустив запрос на сервере и передав промис в клиентский вызов use()",
      "Сериализацией объекта Response",
      "Загрузив серверный модуль в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Стриминг промиса перекрывает время запроса с рендерингом оболочки, пока клиент приостанавливается на том же результате.",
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
    "question": "Когда последовательная цепочка fetch неизбежна, а не является ошибкой-водопадом?",
    "options": [
      "Когда независимые вызовы записаны с await подряд",
      "Никогда; всё всегда можно распараллелить",
      "Когда второму запросу действительно нужен результат первого как входные данные",
      "Когда компоненты являются соседями"
    ],
    "correctIndex": 2,
    "explanation": "Зависимость диктует порядок; последовательное ожидание независимых соседей — это случайные водопады, которые нужно исправлять.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "От чего отключает fetch параметр cache: \"no-store\"?",
    "options": [
      "Только от мемоизации запросов",
      "Полностью от серверного рендеринга",
      "От разбора JSON",
      "И от кэша данных, и от долговременного повторного использования, помечая данные как запросные"
    ],
    "correctIndex": 3,
    "explanation": "no-store — это явный отказ от кэширования для данных, которые должны читаться во время запроса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "Где место мутациям по сравнению с чтением в паттернах работы с данными маршрутизатора приложения?",
    "options": [
      "Чтение в серверных компонентах; мутации в серверных действиях или обработчиках маршрутов",
      "Чтение только в обработчиках маршрутов; мутации в эффектах",
      "И то и другое исключительно в клиентских компонентах",
      "Чтение только в middleware"
    ],
    "correctIndex": 0,
    "explanation": "Разделение чтения и записи сохраняет рендеринг чистым, а мутации получают явные серверные эндпоинты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "server-actions"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Почему лучше использовать одну кэшированную функцию getUser в layout и на странице, а не загружать данные дважды?",
    "options": [
      "React требует двух загрузок",
      "React cache() заставляет повторные вызовы в одном рендере разделять один базовый запрос",
      "Данные layout не могут достичь страниц",
      "Двойная загрузка улучшает согласованность"
    ],
    "correctIndex": 1,
    "explanation": "Мемоизация функции данных выравнивает всех потребителей на один результат без дублирования запросов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Через какие слои кэша концептуально проходит результат fetch в App Router?",
    "options": [
      "Только HTTP-кэш браузера",
      "Мемоизация запросов, Data Cache, Full Route Cache и клиентский Router Cache",
      "Только edge-кэш CDN",
      "Только состояние React"
    ],
    "correctIndex": 1,
    "explanation": "Каждый слой оптимизирует свою область повторного использования — от одного прохода рендера до клиентской навигации.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Что хранит клиентский Router Cache?",
    "options": [
      "Исходные файлы сервера",
      "Учётные данные базы данных",
      "Полезные нагрузки маршрутов для мягкой навигации, обеспечивающие мгновенные переходы назад и вперёд",
      "Только варианты изображений"
    ],
    "correctIndex": 2,
    "explanation": "Кэширование посещённых маршрутов на клиенте делает обход истории мгновенным и не требует повторной загрузки неизменившихся деревьев.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "navigating"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Что определяет идентичность записи Data Cache для fetch?",
    "options": [
      "Только имя домена",
      "Первый компонент, запросивший её",
      "IP-адрес пользователя",
      "URL и соответствующие опции fetch, например теги и настройки ревалидации"
    ],
    "correctIndex": 3,
    "explanation": "Опции меняют семантику свежести ответа, поэтому они должны участвовать в формировании ключей записей и их инвалидации.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Что хранит Full Route Cache для статического маршрута?",
    "options": [
      "Отрендеренный HTML и RSC-полезную нагрузку, созданные во время сборки",
      "Только JavaScript-бандлы",
      "Живые подключения к базе данных",
      "Состояние клиентского компонента"
    ],
    "correctIndex": 0,
    "explanation": "Хранение всего отрендеренного маршрута позволяет отдавать статические страницы без повторного рендеринга на каждый запрос.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Что дают профили cacheLife, например \"hours\" или \"days\"?",
    "options": [
      "Индексы базы данных для кэшированных строк",
      "Именованные пресеты, объединяющие окно ревалидации и поведение при истечении",
      "Исключительно TTL клиентского роутера",
      "Выбор формата изображений"
    ],
    "correctIndex": 1,
    "explanation": "Профили заменяют подогнанные вручную числа проверенными окнами устаревания и истечения, подходящими для изменчивости данных.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Где может размещаться директива \"use cache\"?",
    "options": [
      "Внутри любой синхронной клиентской функции",
      "Только в GET-обработчиках route.ts",
      "В начале асинхронной функции или тела компонента на сервере",
      "Внутри CSS-файлов"
    ],
    "correctIndex": 2,
    "explanation": "Кэширование — это серверная возможность рендеринга, применяемая там, где асинхронная работа даёт переиспользуемые результаты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "Что определяет различия ключей кэша для функции \"use cache\", вызванной с разными аргументами?",
    "options": [
      "Аргументы игнорируются, всегда побеждает первый результат",
      "Имеет значение только имя функции",
      "Записи истекают при каждом вызове",
      "Сериализованные аргументы образуют отдельные записи для каждого отдельного вызова"
    ],
    "correctIndex": 3,
    "explanation": "Ключи, учитывающие аргументы, позволяют одному кэшированному хелперу безопасно обслуживать множество значений параметров.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Почему динамические API, такие как headers(), исключают маршрут из статического кэширования Full Route?",
    "options": [
      "Их значения различаются от запроса к запросу, поэтому рендеринг во время сборки не может представить каждого посетителя",
      "Они существуют только в режиме разработки",
      "Они глобально отключают Data Cache",
      "Они запрещены в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Входные данные, зависящие от запроса, конфликтуют с одной общей предрендеренной полезной нагрузкой, и вместо этого приходится использовать динамический рендеринг.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "headers"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Как теги на кэшированных данных связаны с ревалидацией?",
    "options": [
      "Теги — это декоративные метки",
      "revalidateTag может за одну операцию инвалидировать все записи с этим тегом",
      "Теги работают только для изображений",
      "Имена тегов должны совпадать с именами маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Инвалидация по тегам группирует связанные данные по страницам и избавляет от учёта каждого пути по отдельности.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Какой риск возникает при кэшировании результата \"use cache\", зависящего от текущего пользователя?",
    "options": [
      "Никакого, пользователи безопасно делят результаты",
      "Кэш автоматически отключается",
      "Данные одного пользователя могут быть отданы другому, если ключ игнорирует идентичность",
      "Пользователи должны давать согласие на каждый запрос"
    ],
    "correctIndex": 2,
    "explanation": "Общие кэши требуют ключей и областей, учитывающих различия между пользователями, иначе приватные данные утекают между посетителями.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Что на самом деле делает вызов revalidatePath с кэшированным содержимым?",
    "options": [
      "Немедленно перестраивает каждую страницу в браузере",
      "Удаляет файлы маршрутов",
      "Помечает целевые записи кэша устаревшими, чтобы следующий запрос их перегенерировал",
      "Заставляет всех пользователей выполнить жёсткую перезагрузку"
    ],
    "correctIndex": 2,
    "explanation": "Инвалидация ленивая: дорогая регенерация происходит при следующем посещении, а не внутри изменяющего запроса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "Чем отличаются по области действия ревалидация на уровне fetch и на уровне сегмента?",
    "options": [
      "Это одинаковые настройки",
      "Ревалидация сегмента влияет только на изображения",
      "Ревалидация fetch работает только при сборке",
      "next.revalidate у fetch старит один ответ; экспортируемая revalidate старит весь сегмент маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Выбор более узкой области позволяет не перегенерировать соседние данные, которые не изменились.",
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
    "question": "На что распространяется область действия revalidatePath(path, \"page\")?",
    "options": [
      "Конкретная страница по этому пути",
      "Каждый маршрут в приложении",
      "Только макеты ниже этого пути",
      "Только обработчики API-маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Инвалидация в пределах страницы обновляет лист, не отбрасывая без необходимости окружающие кэшированные макеты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Зачем проверять общий секрет на эндпоинте вебхука ревалидации?",
    "options": [
      "Проверка — это украшение",
      "Любой, кто может его вызвать, может вызвать регенерацию или прощупать внутренние эндпоинты",
      "Next.js всегда доверяет вебхукам",
      "Секреты повышают частоту попаданий в кэш"
    ],
    "correctIndex": 1,
    "explanation": "Неаутентифицированная инвалидация создаёт риск отказа в обслуживании и нарушения целостности, поэтому вебхуки должны аутентифицироваться, как и другие административные действия.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Что означает поведение stale-while-revalidate для посетителей ISR после истечения срока?",
    "options": [
      "Первый устаревший запрос блокируется до завершения регенерации",
      "Все посетители видят страницу загрузки",
      "Устаревшее содержимое отдаётся мгновенно, а регенерация идёт в фоне",
      "Маршрут возвращает 404 до пересборки"
    ],
    "correctIndex": 2,
    "explanation": "Отдача устаревшего содержимого защищает задержку, допуская короткий промежуток, когда показывается предыдущая версия.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "Чем теги лучше инвалидации только по пути для общих данных?",
    "options": [
      "Теги заменяют аутентификацию",
      "Теги только помечают HTML-файлы",
      "Теги отключают истечение по времени",
      "Теги объединяют данные, переиспользуемые на многих страницах, в одну цель инвалидации"
    ],
    "correctIndex": 3,
    "explanation": "Общие виджеты рендерятся на многих маршрутах, поэтому группировка по данным, а не по пути, соответствует структуре зависимостей.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Когда действию нужно вызвать router.refresh в дополнение к серверной ревалидации, чтобы пользователь увидел изменения?",
    "options": [
      "Когда полезная нагрузка текущего клиентского маршрута кэширована и её нужно запросить заново",
      "Никогда; серверная инвалидация автоматически обновляет открытые клиенты",
      "Только после правки CSS",
      "Только для страниц Pages Router"
    ],
    "correctIndex": 0,
    "explanation": "Свежесть на сервере не переписывает уже смонтированное клиентское дерево, поэтому явное обновление загружает новую полезную нагрузку.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "navigating"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "Что делает revalidatePath с динамическим шаблоном, например /blog/[slug], при type \"page\"?",
    "options": [
      "Инвалидирует только буквальный URL со скобками",
      "Перегенерирует все подходящие сгенерированные страницы блога",
      "Удаляет динамический сегмент",
      "Влияет только на главную страницу"
    ],
    "correctIndex": 1,
    "explanation": "Шаблоны соответствуют семейству сгенерированных страниц, поэтому один вызов обновляет каждый пост.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Какой шаблон поддерживает согласованность мутации и её видимого результата?",
    "options": [
      "Выполнить мутацию и положиться на то, что браузеры перезапросят данные",
      "Выполнять мутацию только в клиентском состоянии",
      "Выполнить мутацию, затем ревалидировать затронутый путь или тег",
      "Выполнять мутацию после рендеринга"
    ],
    "correctIndex": 2,
    "explanation": "Инвалидация чтений, зависящих от записи, сразу после мутации закрывает окно устаревшего чтения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "server-actions"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Устраняет ли ревалидация по требованию необходимость в ревалидации по времени?",
    "options": [
      "Да, теги делают таймеры ненужными",
      "Таймеры есть только в Pages Router",
      "Вызовы по требованию происходят автоматически по расписанию",
      "Нет; таймеры покрывают изменения вне ваших мутаций, а теги — ваши"
    ],
    "correctIndex": 3,
    "explanation": "Внешние правки нуждаются в истечении по времени, а известные записи можно инвалидировать мгновенно; оба подхода дополняют друг друга.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Что происходит при статической генерации в Next.js?",
    "options": [
      "Страницы рендерятся в браузере каждого посетителя",
      "Создаются только JavaScript-бандлы",
      "Маршруты генерируются CDN во время запроса",
      "HTML предрендерится во время сборки и отдаётся на запросы"
    ],
    "correctIndex": 3,
    "explanation": "Перенос рендеринга на время сборки убирает работу на каждый запрос, поэтому статические страницы дёшево масштабируются за CDN.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Какое условие оставляет маршрут пригодным для статической генерации?",
    "options": [
      "Он зависит только от данных, известных во время сборки, и не использует входные данные запроса",
      "Он использует cookie для каждого посетителя",
      "Он содержит клиентский компонент",
      "Он написан на TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Статический результат должен быть потенциально одинаковым для всех посетителей, поэтому различия между запросами вынуждают переходить к динамическому рендерингу.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Может ли статически сгенерированная страница оставаться интерактивной?",
    "options": [
      "Нет, статика означает отсутствие JavaScript",
      "Да, клиентские компоненты гидрируются на предрендеренном каркасе",
      "Только с отдельным SPA",
      "Только до развёртывания"
    ],
    "correctIndex": 1,
    "explanation": "Генерация описывает, откуда берётся HTML; гидрирование по-прежнему подключает клиентскую интерактивность в браузере.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "Что убирает output: \"export\" из развёртывания?",
    "options": [
      "Необходимость в HTML-файлах",
      "Клиентские компоненты",
      "Серверные возможности, такие как ISR по требованию, динамические обработчики маршрутов и поведение middleware",
      "Саму статическую генерацию"
    ],
    "correctIndex": 2,
    "explanation": "Чисто статический хостинг не может выполнять серверный код, поэтому возможности, требующие сервера Node, недоступны в экспортах.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Почему next/image по умолчанию должен использовать режим unoptimized в статическом экспорте?",
    "options": [
      "Экспорты запрещают компонент Image",
      "CDN не могут отдавать изображения",
      "Статические страницы не могут ссылаться на удалённые файлы",
      "Оптимизатору нужен сервер во время запроса"
    ],
    "correctIndex": 3,
    "explanation": "Изменение размера по требованию — это серверная работа, поэтому экспортированные сайты либо отключают её, либо обрабатывают изображения сами.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "images"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Как статическая генерация взаимодействует с персонализацией?",
    "options": [
      "Персональные части нужно загружать или рендерить на клиенте после того, как придёт статический каркас",
      "Персонализированный HTML готовится для всех",
      "Статические страницы читают cookie во время сборки",
      "Каждый пользователь получает отдельную сборку"
    ],
    "correctIndex": 0,
    "explanation": "Один общий каркас плюс клиентские различия — стандартный гибрид для в основном статических страниц.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Как чтение searchParams на странице влияет на её режим рендеринга?",
    "options": [
      "Никак; строки запроса известны во время сборки",
      "Оно переводит маршрут на динамический рендеринг, поскольку значения приходят с каждым запросом",
      "Оно автоматически делает маршрут клиентским компонентом",
      "Оно требует output export"
    ],
    "correctIndex": 1,
    "explanation": "Результат, зависящий от строки запроса, невозможно полностью знать во время сборки, поэтому каждый запрос передаёт свои значения.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "navigating"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Зачем нужен force-static, если есть автоматическое определение?",
    "options": [
      "Чтобы отключить всё кэширование",
      "Чтобы превратить страницы в клиентские компоненты",
      "Чтобы заявить статическое намерение: кэшировать fetch и соответствующим образом обращаться с динамическими API",
      "Чтобы пропустить проверки TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Явное статическое намерение стабилизирует маршруты, чьи данные должны застыть на момент сборки, даже если к API обращаются.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Куда записывается результат output: \"export\"?",
    "options": [
      "В .next для сервера",
      "В public/ рядом с исходными ресурсами",
      "В node_modules",
      "В out/ как готовые к развёртыванию статические файлы"
    ],
    "correctIndex": 3,
    "explanation": "Папка out — это артефакт передачи, который статический хостинг отдаёт напрямую.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Что происходит с количеством сборок, если generateStaticParams возвращает 1,000 слагов?",
    "options": [
      "Во время сборки создаётся 1,000 предрендеренных страниц",
      "Одна общая страница для всех слагов",
      "Страницы генерируются только в браузере",
      "Сборка падает, пока слаги не разбиты на страницы"
    ],
    "correctIndex": 0,
    "explanation": "Перечисление буквально: каждая комбинация становится сгенерированным маршрутом, поэтому размер каталога определяет время сборки.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Что определяет инкрементальная статическая регенерация (ISR)?",
    "options": [
      "Статические страницы, которые регенерируются в фоне после истечения срока или по запросу, без полной пересборки",
      "Пересборка всего сайта при каждом запросе",
      "Клиентский рендеринг заранее собранного JSON",
      "Развёртывание новой сборки при каждом изменении контента"
    ],
    "correctIndex": 0,
    "explanation": "Инкрементальная регенерация обновляет отдельные устаревшие маршруты по мере необходимости, избегая как постоянной пересборки, так и вечно устаревшей выдачи.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "static-generation"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "Что означает экспорт revalidate = false для маршрута?",
    "options": [
      "Он регенерируется каждую секунду",
      "Он никогда не истекает по времени; контент меняется только при пересборке или инвалидации по запросу",
      "Он отключает маршрут",
      "Он принудительно включает клиентский рендеринг"
    ],
    "correctIndex": 1,
    "explanation": "Значение false отключает истечение по таймеру, но оставляет доступной намеренную инвалидацию.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "Что означает revalidate = 0 для сегмента?",
    "options": [
      "Заморозить его навсегда на этапе сборки",
      "Регенерировать только по вторникам",
      "Отказаться от статического кэширования, чтобы рендеринг был динамическим",
      "Использовать только кэш маршрутизатора"
    ],
    "correctIndex": 2,
    "explanation": "Ноль отключает окно устаревших данных, поэтому каждый запрос получает свежий результат серверного рендеринга.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Какие типы развёртывания поддерживают ISR?",
    "options": [
      "Чисто статический экспорт на хостах только с файлами",
      "Развёртывания только в браузере",
      "Любой хост вообще без среды выполнения",
      "Развёртывания с поддержкой сервера, которые могут регенерировать и кэшировать маршруты"
    ],
    "correctIndex": 3,
    "explanation": "Регенерация — это серверная работа, запускаемая после развёртывания, поэтому помимо статических файлов нужна среда выполнения.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "deployment"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Как соотносятся триггеры ISR по запросу и по времени?",
    "options": [
      "Таймеры улавливают внешний дрейф; теги и пути мгновенно инвалидируют известные изменения",
      "Триггер по запросу избавляет от необходимости когда-либо ставить таймер",
      "Триггер по запросу работает только через пересборку",
      "Таймеры отправляют вебхуки в CMS"
    ],
    "correctIndex": 0,
    "explanation": "Сочетание обоих подходов покрывает изменения, о которых вы знаете, и изменения, о которых вы узнаёте только при проверке истечения срока.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Может ли динамическое значение, впервые встреченное после развёртывания, попасть в кэш ISR?",
    "options": [
      "Нет, ещё не встречавшиеся значения отдают 404 до повторного развёртывания",
      "Да, генерация по запросу создаёт его, а затем он истекает, как и другие страницы ISR",
      "Только при output export",
      "Только если оно совпадает со статическим соседом"
    ],
    "correctIndex": 1,
    "explanation": "Ленивая генерация вместе с истечением срока применяет тот же жизненный цикл к поздно появляющимся маршрутам.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "dynamic-routes"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Гарантированно ли посетитель, запускающий фоновую регенерацию, получит свежий контент?",
    "options": [
      "Да, регенерация блокирует ответ",
      "Они всегда получают загрузочную оболочку",
      "Нет, этот посетитель обычно получает устаревшую копию, пока идёт регенерация",
      "Они получают страницу повтора с кодом 503"
    ],
    "correctIndex": 2,
    "explanation": "Защита от задержек и есть смысл отдачи устаревших данных; свежесть касается последующих запросов.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Почему для редко меняющегося каталога предпочтителен длинный интервал revalidate?",
    "options": [
      "Более длинные интервалы всегда означают более свежие данные",
      "Это отключает кэширование fetch",
      "Это вынуждает ежечасно делать полную пересборку",
      "Это уравновешивает стоимость почти статической отдачи и допустимую устарелость"
    ],
    "correctIndex": 3,
    "explanation": "Выбор интервала — это бюджет свежести: редкие изменения требуют лишь редкой регенерации.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Что происходит в момент истечения срока с одновременными посетителями?",
    "options": [
      "Большинство продолжает получать устаревшие данные, пока одна регенерация выполняется в фоне",
      "Все заметно блокируются на единой блокировке пересборки",
      "Маршрут ненадолго отдаёт 404",
      "Посетителей перенаправляют на результат сборки"
    ],
    "correctIndex": 0,
    "explanation": "Фоновая регенерация отделяет обновление от ответов пользователям.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "caching"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "Чем ISR отличается от SSR?",
    "options": [
      "ISR всегда рендерит на каждый запрос",
      "ISR отдаёт заранее сгенерированные страницы и обновляет их периодически или по запросу",
      "SSR не может использовать кэш",
      "ISR работает только в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Оба — серверные модели, но ISR амортизирует рендеринг между множеством запросов в пределах окна свежести.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "static-generation"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "Что потоковая передача отправляет в браузер для страницы App Router?",
    "options": [
      "Ничего, пока не завершится каждый компонент",
      "Начальную оболочку, а затем фрагменты по мере готовности приостановленных частей",
      "Только пакеты JavaScript",
      "Всегда готовый документ одним пакетом"
    ],
    "correctIndex": 1,
    "explanation": "Поэтапная доставка рано отрисовывает известную оболочку и позже дополняет медленные участки, улучшая воспринимаемую скорость.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "server-components"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "Как loading.tsx связан с Suspense?",
    "options": [
      "Он полностью заменяет React",
      "Он работает только в Pages Router",
      "Он автоматически оборачивает страницу сегмента в границу Suspense, используя этот интерфейс как запасной вариант",
      "Он отключает потоковую передачу"
    ],
    "correctIndex": 2,
    "explanation": "Это соглашение о файле задаёт декларативное подключение Suspense для содержимого страницы сегмента.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Почему границы Suspense стоит размещать близко к медленным компонентам?",
    "options": [
      "Чтобы запросы данных начинались позже",
      "Чтобы кэшировать запасной вариант",
      "Потому что макеты запрещают границы",
      "Чтобы запасной вариант показывался только для медленного участка, пока быстрые соседи рендерятся сразу"
    ],
    "correctIndex": 3,
    "explanation": "Детализация границ определяет, какая часть страницы ждёт самых медленных данных.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Что улучшает потоковая передача, если общая задержка данных не меняется?",
    "options": [
      "Время до первого байта и воспринимаемый прогресс, а не общее время завершения",
      "Ничего измеримого для пользователей",
      "Скорость запросов к базе данных",
      "Размер пакета"
    ],
    "correctIndex": 0,
    "explanation": "Ранняя отрисовка меняет впечатление и метрики вроде FCP, даже если последний байт приходит в тот же момент.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "Что такое частичный пререндеринг с точки зрения потоковой передачи?",
    "options": [
      "Рендеринг каждого маршрута на клиенте",
      "Пререндеринг статической оболочки и потоковая передача динамических «дыр» вокруг неё",
      "Отключение серверного кэша",
      "Экспорт в статические файлы"
    ],
    "correctIndex": 1,
    "explanation": "Оболочка мгновенно отдаётся из кэша, пока персонализированные или медленные «дыры» заполняются при каждом запросе.",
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
    "question": "Что происходит, если потоковый компонент падает с ошибкой после отправки оболочки?",
    "options": [
      "Весь документ прерывается без восстановления",
      "Браузер перезагружается автоматически",
      "Потоковая замена ближайшей границы ошибок обрабатывает этот участок",
      "Уже отправленные заголовки делают ошибки невозможными"
    ],
    "correctIndex": 2,
    "explanation": "Границы тоже передаются потоком, поэтому сбои локализуются, а не обесценивают уже отправленное содержимое.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Почему медленный корневой макет блокирует потоковую передачу страницы под ним?",
    "options": [
      "Макеты всегда передаются первыми",
      "Suspense не может оборачивать макеты",
      "Страницы обходят макеты",
      "Содержимое, вложенное в ожидаемый макет, не может рендериться, пока макет не разрешится"
    ],
    "correctIndex": 3,
    "explanation": "Предки рендерятся раньше потомков, поэтому медленный общий каркас задерживает всё, если только медленная часть не получит собственную границу внутри.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "layouts"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Может ли сам запасной вариант Suspense быть поддеревом серверного компонента?",
    "options": [
      "Да, запасной интерфейс рендерится как другое серверное содержимое",
      "Нет, запасные варианты должны быть строками",
      "Только в Pages Router",
      "Только после гидратации"
    ],
    "correctIndex": 0,
    "explanation": "Запасные варианты — это обычные элементы React, создаваемые во время того же серверного рендеринга, что и оболочка.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "server-components"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Что потоковая передача требует от транспорта и тайминга сервера?",
    "options": [
      "WebSocket для каждой страницы",
      "Фрагментированные ответы, отправляемые по мере продолжения рендеринга",
      "Только HTTP/1",
      "Опрос клиентом завершения"
    ],
    "correctIndex": 1,
    "explanation": "Доставка фрагментами с возможностью сброса превращает параллельный рендеринг в поэтапную отрисовку.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Когда запасной вариант loading.tsx показывается при мягкой навигации?",
    "options": [
      "Только после полной загрузки новой страницы",
      "Никогда при мягкой навигации",
      "Сразу для целевого сегмента, пока его страница передаётся потоком",
      "Только при возврате в браузере"
    ],
    "correctIndex": 2,
    "explanation": "Мгновенные состояния загрузки и есть смысл этого соглашения для клиентских переходов.",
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
    "question": "Какую среду предоставляет Edge Runtime?",
    "options": [
      "Полный процесс Node.js на каждый маршрут",
      "Вкладку браузера на сервере",
      "Веб-стандартные API в лёгких изолятах рядом с пользователями",
      "Только отдачу статических файлов"
    ],
    "correctIndex": 2,
    "explanation": "Изоляты быстро запускаются и работают рядом с посетителями, обменивая широту Node API на низкую задержку.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Какое ограничение характерно для кода Edge Runtime?",
    "options": [
      "Нет доступа к fetch или объектам Request",
      "Асинхронные функции запрещены",
      "Потоковые ответы невозможны",
      "Встроенные модули Node.js, такие как fs, недоступны или ограничены"
    ],
    "correctIndex": 3,
    "explanation": "Поверхность веб-стандартов намеренно исключает большинство Node API, определяя, какая работа подходит для Edge Runtime.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Как маршрут переводят на Edge Runtime?",
    "options": [
      "Экспортом runtime = \"edge\" из сегмента маршрута",
      "Назвав файл edge.ts",
      "Добавив параметр запроса",
      "Переместив его в public"
    ],
    "correctIndex": 0,
    "explanation": "Конфигурация сегмента выбирает среду выполнения для обработчиков и рендеринга этого маршрута.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "Зачем выполнять перенаправления и перезаписи заголовков в Edge Runtime?",
    "options": [
      "Им нужно подключение к базе данных",
      "Им полезна близость к пользователям при минимальных затратах на холодный старт",
      "Они должны рендерить React на клиенте",
      "Им нужны долгоживущие процессы"
    ],
    "correctIndex": 1,
    "explanation": "Лёгкая обработка запросов — идеальная ниша Edge Runtime, позволяющая избежать обращений к источнику.",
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
    "question": "Какое свойство изоляции влияет на глобальные переменные в Edge Runtime?",
    "options": [
      "Глобальные переменные надёжно сохраняются у всех пользователей",
      "Глобальные переменные хранятся в куки",
      "Изоляты недолговечны, и общему состоянию нельзя доверять между запросами",
      "Состояние мгновенно реплицируется в каждый регион"
    ],
    "correctIndex": 2,
    "explanation": "Кратковременные изоляты делают кэши на уровне модулей ненадёжными с точки зрения корректности между запросами.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Какая работа обычно относится к среде Node.js, а не к Edge Runtime?",
    "options": [
      "Установка заголовка перенаправления",
      "Проверка подписи JWT с помощью Web Crypto",
      "Возврат JSON из параметров запроса",
      "Чтение файлов или использование TCP-драйвера базы данных"
    ],
    "correctIndex": 3,
    "explanation": "Библиотекам для файловой системы и сокетов нужны Node API, которые Edge Runtime намеренно исключает.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Какое ограничение ресурсов удивляет команды, переносящие тяжёлый код в Edge Runtime?",
    "options": [
      "Ограниченные CPU и память, рассчитанные на короткую и лёгкую работу",
      "Неограниченное время CPU на запрос",
      "Исходящий сетевой трафик запрещён",
      "Пакеты не могут импортировать React"
    ],
    "correctIndex": 0,
    "explanation": "Изоляты Edge Runtime оптимизируют запуск и близость к пользователю, а не длительные вычисления.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Какие API нативны для модели Edge Runtime?",
    "options": [
      "node:fs и child_process",
      "fetch, URL, Headers и Web Crypto",
      "Промежуточное ПО Express",
      "Только серверные порталы React DOM"
    ],
    "correctIndex": 1,
    "explanation": "Поддерживаемая поверхность — стандартные веб-API, общие с браузерами и воркерами.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Почему холодный старт в Edge Runtime может опередить контейнер Node при пиковой нагрузке?",
    "options": [
      "Контейнеры запрещены в Edge Runtime",
      "Запросы к Edge Runtime пропускают TLS",
      "Изоляты поднимаются за миллисекунды без загрузки полного процесса",
      "Node не умеет автоматически масштабироваться"
    ],
    "correctIndex": 2,
    "explanation": "Лёгкая изоляция создана для всплесков нагрузки и чувствительных к задержке точек входа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "deployment"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Что нужно проверить перед переносом обработчика маршрута Node в Edge Runtime?",
    "options": [
      "Только имя его экспорта",
      "Его импорты CSS",
      "Глубину папки его маршрута",
      "Его зависимости на предмет API только для Node и нативных модулей"
    ],
    "correctIndex": 3,
    "explanation": "Обычно миграцию в Edge Runtime блокирует совместимость зависимостей, а не форма обработчика.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "Что создаёт конечную точку обработчика маршрута в маршрутизаторе приложений?",
    "options": [
      "Компонент с именем api.tsx",
      "Файл page.tsx, возвращающий строки JSON",
      "Макет с export const GET",
      "Файл route.ts, экспортирующий функции HTTP-методов"
    ],
    "correctIndex": 3,
    "explanation": "Экспорты методов в route.ts образуют контракт конечной точки, отличный от рендеринга страниц в том же дереве.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Какие HTTP-методы может экспортировать обработчик маршрута?",
    "options": [
      "GET, POST, PUT, PATCH и DELETE среди прочих",
      "Только GET и POST, и так всегда",
      "Только глаголы, начинающиеся с P",
      "Собственные глаголы требуют промежуточного ПО"
    ],
    "correctIndex": 0,
    "explanation": "Каждый экспорт метода в верхнем регистре соответствует этому глаголу, что даёт полный набор REST для сегмента.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "Как динамический обработчик маршрута получает значения сегмента?",
    "options": [
      "Из глобального синглтона маршрутизатора",
      "Через ожидаемый params второго аргумента контекста",
      "Только из строк запроса",
      "Автоматически из куки"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики используют ту же модель параметров сегмента, что и страницы, получая их через параметр контекста.",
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
    "question": "Что добавляют NextRequest и NextResponse к веб-примитивам?",
    "options": [
      "Доступ к DOM браузера",
      "Автоматические клиенты базы данных",
      "Разобранные помощники nextUrl и удобную работу с куки поверх веб-типов",
      "Клиентский рендеринг"
    ],
    "correctIndex": 2,
    "explanation": "Расширения упрощают работу с URL и куки, а обработчики остаются обычным серверным кодом.",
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
    "question": "Когда GET-обработчик маршрута может кэшироваться статически?",
    "options": [
      "Никогда; обработчики всегда динамические",
      "Только в маршрутизаторе страниц",
      "Только с конфигурацией сегмента force-static",
      "Когда он не использует динамические API вроде заголовков или куки"
    ],
    "correctIndex": 3,
    "explanation": "Возможность кэширования подчиняется тем же правилам динамических API, что и для страниц, и оценивается для каждого обработчика.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Почему обработчики естественно подходят для секретов и записи в базу данных?",
    "options": [
      "Они выполняются на сервере с полным доступом к окружению",
      "Они выполняются в браузере каждого посетителя",
      "Они отдаются из каталога public",
      "Они обходят аутентификацию"
    ],
    "correctIndex": 0,
    "explanation": "Именно серверное выполнение не пускает учётные данные и привилегированные операции на клиент.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "environment-variables"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Чем обработчик маршрута отличается от прокси-промежуточного ПО по потоку управления?",
    "options": [
      "Обработчики автоматически переходят к следующему маршруту",
      "Обработчики возвращают итоговый ответ для своего сегмента",
      "Промежуточное ПО рендерит страницы",
      "Обработчики выполняются только до маршрутизации"
    ],
    "correctIndex": 1,
    "explanation": "Различие в завершении и перехвате: обработчики отвечают, а прокси решают, продолжать ли обработку.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "middleware"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Какие типы ответов может возвращать обработчик маршрута?",
    "options": [
      "Только элементы React",
      "Только перенаправления",
      "Веб-объекты Response, включая JSON, текст и потоки",
      "Только файлы из public"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики прежде всего являются HTTP-конечными точками, поэтому стандартное построение Response покрывает все их результаты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Почему route.ts не может сосуществовать с page.tsx в одном сегменте?",
    "options": [
      "Ограничения размера файла",
      "TypeScript запрещает страницы JSON",
      "Макеты отклоняют обработчики",
      "Один сегмент не может быть одновременно конечной точкой и отрендеренной страницей"
    ],
    "correctIndex": 3,
    "explanation": "Конфликт конечных контрактов вынуждает выбирать для каждого сегмента между интерфейсом и сырыми ответами.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Что происходит с запросом, для метода которого нет экспортированного обработчика?",
    "options": [
      "Next.js отвечает 405 (метод не разрешён) для этого маршрута",
      "Он проваливается в page.tsx",
      "Он переписывается на GET",
      "Рендерится ближайший макет"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствующие экспорты методов обрабатываются явно, поэтому неподдерживаемые глаголы отклоняются, а не угадываются.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Какова сигнатура обработчика для API-маршрута в маршрутизаторе страниц?",
    "options": [
      "Функция, экспортируемая по умолчанию и получающая req и res",
      "Именованные экспорты GET и POST",
      "Компонент React, получающий props",
      "Серверное действие с formData"
    ],
    "correctIndex": 0,
    "explanation": "Одна функция обрабатывает все методы для этого файла, поэтому ветвление по методам происходит внутри обработчика.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "Что содержит req.query в API-маршруте маршрутизатора страниц?",
    "options": [
      "Только значения динамического сегмента",
      "Значения динамического сегмента, объединённые со строкой запроса URL",
      "Заголовки, разобранные как объекты",
      "Только тело запроса"
    ],
    "correctIndex": 1,
    "explanation": "Объединение обоих источников удобно, но означает, что совпадения ключей сегмента и запроса требуют осторожности.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Как обработчик API маршрутизатора страниц отправляет ответ JSON с нестандартным статусом?",
    "options": [
      "return Response.json(data, { status })",
      "Отрендерив компонент страницы",
      "res.status(code).json(data)",
      "Выбросив объект"
    ],
    "correctIndex": 2,
    "explanation": "Цепочка помощников res — идиома маршрутизатора страниц, в отличие от возврата веб-Response в обработчиках.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "От чего зависит разбор тела запроса в API маршрутизатора страниц?",
    "options": [
      "Только от заголовка fetch на клиенте",
      "От расширения файла обработчика",
      "Ни от чего; тела всегда приходят уже разобранными",
      "От типа содержимого запроса, если только bodyParser не отключён в конфигурации"
    ],
    "correctIndex": 3,
    "explanation": "Отключение разборщика открывает сырой поток для случаев вроде проверки подписи вебхука.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Может ли API-маршрут маршрутизатора страниц рендерить компоненты React в качестве ответа?",
    "options": [
      "Нет, он возвращает данные HTTP через помощники res",
      "Да, JSX — обычный результат",
      "Только страницы ошибок",
      "Только с обёртками _app"
    ],
    "correctIndex": 0,
    "explanation": "Файлы API — это конечные точки, а не страницы, поэтому результат — ответы, ориентированные на данные.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "pages-router"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "Как всеохватывающий файл API маршрутизатора страниц открывает завершающие сегменты?",
    "options": [
      "Как массив req.params",
      "Как массив в req.query под всеохватывающим именем",
      "Только первый сегмент",
      "Никак; query их исключает"
    ],
    "correctIndex": 1,
    "explanation": "Файл pages/api/docs/[...slug].ts публикует остаток через тот же объединённый объект query.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "catch-all-routes"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "Как обычно устанавливают куки из обработчика API маршрутизатора страниц?",
    "options": [
      "Через хук React для куки",
      "В localStorage на сервере",
      "Установив заголовок Set-Cookie на res",
      "Как обязательные экспорты route.ts"
    ],
    "correctIndex": 2,
    "explanation": "Ручное управление заголовками было идиомой маршрутизатора страниц до появления помощников NextResponse.",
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
    "question": "Какой экспорт конфигурации настраивает поведение разборщика API-маршрута маршрутизатора страниц?",
    "options": [
      "export const metadata",
      "Только export const runtime = \"edge\"",
      "export const dynamicParams",
      "export const config = { api: { bodyParser: false } }"
    ],
    "correctIndex": 3,
    "explanation": "Конфигурация маршрута — задокументированный путь обхода для конечных точек с сырым телом или чувствительных к размеру.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "configuration"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Почему обработка методов в API-маршрутах маршрутизатора страниц явная?",
    "options": [
      "Один обработчик принимает все глаголы, поэтому ветвление и ответы 405 — задача разработчика",
      "Фреймворк автоматически отклоняет неизвестные методы",
      "Методы соответствуют отдельным файлам",
      "Обработчики GET также отвечают на PUT"
    ],
    "correctIndex": 0,
    "explanation": "В отличие от именованных экспортов методов, форма функции по умолчанию перекладывает диспетчеризацию глаголов прямо на код пользователя.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "Как перенос файла API маршрутизатора страниц в обработчик маршрута меняет его форму?",
    "options": [
      "Обработчик становится клиентским компонентом",
      "Файлы переезжают из pages/api в сегменты app, экспортируя функции методов",
      "Помощники req и res сохраняются без изменений",
      "Динамические сегменты перестают работать"
    ],
    "correctIndex": 1,
    "explanation": "Миграция — это перевод контракта от одной функции с помощниками к именованным экспортам, возвращающим Response.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "Что происходит, когда клиентский код импортирует серверное действие?",
    "options": [
      "Серверная функция копируется в браузерный бандл",
      "Импорт становится удалённой ссылкой, вызываемой по сети",
      "Клиентский файл становится серверным файлом",
      "Функция встраивается как обычный колбэк"
    ],
    "correctIndex": 1,
    "explanation": "Действия передаются как вызываемые ссылки, поэтому их реализация остаётся скрытой на сервере.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Что может захватить встроенная функция с \"use server\" внутри серверного компонента?",
    "options": [
      "Узлы DOM браузера",
      "Хуки состояния клиентского компонента",
      "Переменные серверной области видимости, такие как props и текущий идентификатор пользователя",
      "Значения localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Замыкания формируются на сервере, поэтому связанный контекст вроде идентификатора сущности доступен без передачи его через клиент туда и обратно.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "Как в действие формы для конкретной строки передаются дополнительные аргументы?",
    "options": [
      "Через глобальный реестр",
      "Только считывая данные строки из URL",
      "Экспортируя по одному действию на строку",
      "Привязывая аргументы через action.bind(null, id) перед передачей вниз"
    ],
    "correctIndex": 3,
    "explanation": "Привязка задаёт ведущие аргументы, чтобы форма каждой строки отправляла свою собственную идентичность.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "Что позволяет достичь useOptimistic в паре с серверными действиями?",
    "options": [
      "Мгновенные обновления интерфейса, которые откатываются, если действие завершается ошибкой или происходит сверка",
      "Автоматические транзакции базы данных",
      "Кэширование на сервере",
      "Проверку формы только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Оптимистичность — это слой клиентского пользовательского опыта поверх итогового авторитетного результата действия.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "Как ведут себя redirect и notFound внутри серверного действия?",
    "options": [
      "Они молча игнорируются",
      "Они выбрасывают сигналы потока управления, которые фреймворк обрабатывает как навигацию",
      "Они возвращают элементы JSX",
      "Они задают состояние клиента"
    ],
    "correctIndex": 1,
    "explanation": "Действия используют те же серверные примитивы навигации, прерывая выполнение с нужным ответом.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "redirects-rewrites"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Какие значения серверное действие может вернуть вызывающему клиенту?",
    "options": [
      "Соединения с базой данных",
      "Элементы DOM",
      "Сериализуемые данные или состояние проверки",
      "Открытые дескрипторы файлов"
    ],
    "correctIndex": 2,
    "explanation": "Возвращаемые значения пересекают сеть как props, что ограничивает действия результатами из простых данных.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Что даёт прогрессивное улучшение форме серверного действия при отключённом JavaScript?",
    "options": [
      "Ничего; формы не могут отправиться",
      "Цикл перезагрузки на клиенте",
      "Автоматическое превращение в GET",
      "Нативный POST на конечную точку действия, который всё равно изменяет данные и отвечает"
    ],
    "correctIndex": 3,
    "explanation": "Действия формы — это настоящие HTTP-запросы POST, поэтому сценарии без JavaScript остаются рабочими, хотя и менее плавными.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Какие экспорты допустимы в модуле с \"use server\"?",
    "options": [
      "Только асинхронные функции, которые становятся ссылками на действия",
      "Смесь констант и компонентов",
      "Любые синхронные помощники",
      "Компоненты React"
    ],
    "correctIndex": 0,
    "explanation": "Директива на весь модуль превращает асинхронные функции в конечные точки; у других экспортов не было бы представления для передачи по сети.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Почему каждое серверное действие должно само выполнять проверку прав?",
    "options": [
      "Потому что действия безвредно наследуют права вызывающей страницы",
      "Потому что любой клиент может вызвать конечную точку напрямую, обходя ограничения интерфейса",
      "Чтобы удовлетворить TypeScript",
      "Потому что действия выполняются в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Ограничения интерфейса — это представление, тогда как конечная точка является границей доверия и должна сама проверять права.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "Как useTransition помогает при медленном вызове серверного действия?",
    "options": [
      "Он кэширует результат действия",
      "Он авторизует запрос",
      "Он предоставляет флаг ожидания, сохраняя отзывчивость интерфейса",
      "Он превращает его в GET"
    ],
    "correctIndex": 2,
    "explanation": "Переходы помечают несрочную серверную работу, чтобы текущий экран оставался интерактивным во время обмена с сервером.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Когда выполняется код прокси относительно рендеринга совпавшего маршрута?",
    "options": [
      "После завершения рендеринга страницы",
      "Только во время сборки",
      "До завершения запроса, что позволяет ему перенаправлять, переписывать или помечать заголовки",
      "Только внутри клиентских компонентов"
    ],
    "correctIndex": 2,
    "explanation": "Выполнение до маршрутизации — в этом вся ценность: решения принимаются до дорогостоящего рендеринга или работы с данными.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "Что контролирует конфигурация matcher?",
    "options": [
      "Какие маршруты загружают данные",
      "Генерируемые размеры изображений",
      "Имена тегов кэша",
      "Для каких путей запросов прокси вообще выполняется"
    ],
    "correctIndex": 3,
    "explanation": "Ограничение области matcher избавляет от накладных расходов на каждый запрос те маршруты, которым перехват вовсе не нужен.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "configuration"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "Что заменило соглашение middleware.ts в современном Next.js?",
    "options": [
      "Файл proxy.ts, экспортирующий функцию proxy",
      "Обработчик маршрута в app/api",
      "Защита на уровне макета",
      "Только перенаправления во время сборки"
    ],
    "correctIndex": 0,
    "explanation": "Переименование проясняет, что файл перехватывает и проксирует запросы, а не ведёт себя как промежуточное ПО Express.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Как прокси может передать информацию нижестоящему серверному коду в рамках того же запроса?",
    "options": [
      "Через localStorage",
      "Установив заголовки запроса в NextResponse.next",
      "Через хэш URL",
      "Напрямую изменив входящий объект запроса"
    ],
    "correctIndex": 1,
    "explanation": "Перезаписанные заголовки запроса — это санкционированный канал из прокси в страницы и обработчики.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Почему логику прокси стоит держать лёгкой?",
    "options": [
      "Потому что она выполняется в браузерах",
      "Чтобы избежать ошибок TypeScript",
      "Потому что она выполняется на множестве совпавших запросов, и тяжёлая работа умножает задержку",
      "Потому что маршруты кэшируют её результаты"
    ],
    "correctIndex": 2,
    "explanation": "Медленный «привратник» облагает налогом каждого посетителя ещё до любой пользы от страницы, поэтому тяжёлая работа должна выполняться в маршрутах.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Какие источники заголовков обычно определяют решения прокси о локали или регионе?",
    "options": [
      "Только классы CSS",
      "Альтернативный текст изображений",
      "Идентификаторы строк базы данных",
      "Accept-Language и пересланные заголовки хоста или региона"
    ],
    "correctIndex": 3,
    "explanation": "Решения прокси строятся на метаданных запроса, доступных до маршрутизации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Почему в типичном matcher исключают _next/static и пути изображений?",
    "options": [
      "Накладные расходы прокси бессмысленны для ресурсов, которым не нужно решение о маршрутизации",
      "Иначе статические ресурсы нельзя будет отдать",
      "Исключения нужны matcher для разбора",
      "Изображения должны обходить заголовки аутентификации"
    ],
    "correctIndex": 0,
    "explanation": "Негативные опережающие проверки отсекают от «привратника» трафик, которому он вовсе не нужен.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Что прокси может сделать с ответом помимо пропускания его насквозь?",
    "options": [
      "Только логировать запросы",
      "Перенаправлять, переписывать, устанавливать файлы cookie и добавлять заголовки ответа",
      "Рендерить клиентские компоненты",
      "Экспортировать статические страницы"
    ],
    "correctIndex": 1,
    "explanation": "Возврат сформированных вручную ответов — это инструментарий перехвата для аутентификации, интернационализации и укрепления защиты.",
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
    "question": "Чем переписывание прокси визуально отличается от перенаправления?",
    "options": [
      "В любом случае для пользователя ничего не меняется",
      "Перенаправления скрывают хост назначения",
      "Переписывание сохраняет видимый URL, а перенаправление меняет его",
      "Переписывания всегда ломаются в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Выбор между ними — это выбор, будет ли адресная строка честно сообщать о месте назначения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Почему при проверках сессии с доступом к базе данных область matcher сужают?",
    "options": [
      "Шаблоны matcher улучшают планы запросов",
      "Базы данных требуют синтаксиса matcher",
      "Несовпавшие маршруты теряют свои файлы cookie",
      "Каждый совпавший запрос оплачивает проверку, поэтому широкие шаблоны нагружают посторонние маршруты"
    ],
    "correctIndex": 3,
    "explanation": "Поиск сессии — это затраты на каждый запрос, которые должны ограничивать только области, нуждающиеся в защите.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "cookies"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Что даёт передача функции в атрибут action формы в Next.js?",
    "options": [
      "Обычную GET-навигацию с параметрами запроса",
      "Валидацию только на клиенте без обращения к серверу",
      "Автоматическое хранение файлов",
      "Вызов серверного действия, получающего FormData при отправке"
    ],
    "correctIndex": 3,
    "explanation": "Когда в action передаётся функция, нативная отправка формы превращается в вызов серверного действия, при этом сохраняется прогрессивное улучшение.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Какие операции FormData извлекают отправленные поля по имени поля ввода?",
    "options": [
      "get для одного значения, getAll для повторяющихся имён и entries для перебора",
      "Только прямое обращение к свойству formData.title",
      "input.value на сервере",
      "Фрагменты cookies()"
    ],
    "correctIndex": 0,
    "explanation": "Чтение по имени повторяет контракт HTML-формы, включая группы с несколькими значениями.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Почему серверная валидация нужна даже при тщательной клиентской?",
    "options": [
      "Клиентская валидация запрещена",
      "Прямые запросы могут полностью обойти браузер, поэтому конечная точка должна перепроверять данные",
      "Серверы валидируют быстрее",
      "Формы автоматически сериализуют состояние валидации"
    ],
    "correctIndex": 1,
    "explanation": "Любая конечная точка, доступная браузеру, доступна и скрипту, поэтому проверки на сервере становятся авторитетным уровнем.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Какова сигнатура action у useActionState?",
    "options": [
      "(formData) => только результат",
      "() => void с побочными эффектами",
      "(prevState, formData) => newState",
      "(event) => props"
    ],
    "correctIndex": 2,
    "explanation": "Передача предыдущего состояния позволяет последовательным отправкам согласованно накапливать ошибки или черновики.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Где должен находиться компонент, использующий useFormStatus, чтобы наблюдать за формой?",
    "options": [
      "В любом месте той же страницы",
      "В серверном макете над ней",
      "В обработчике маршрута",
      "Как дочерний клиентский компонент внутри этой формы"
    ],
    "correctIndex": 3,
    "explanation": "Статус формы определяется вложенностью форм, поэтому кнопки отправки выносят в дочерние компоненты.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Почему в формах с серверными действиями предпочитают неконтролируемые поля ввода с defaultValue?",
    "options": [
      "Они избегают повторного рендеринга клиента при каждом нажатии клавиши и работают до гидратации",
      "Контролируемые поля ввода не поддерживаются",
      "Они шифруют отправленные значения",
      "Они делают FormData ненужным"
    ],
    "correctIndex": 0,
    "explanation": "Нативного состояния формы достаточно до отправки: так ввод остаётся дешёвым, а сценарии без JavaScript работают.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "Как действие должно обращаться со скрытым полем ввода, содержащим идентификатор записи?",
    "options": [
      "Как с полностью доверенным подтверждением личности",
      "Как с данными, предоставленными пользователем, для проверки прав владения",
      "Как с автоматически серверным значением",
      "Как с игнорируемыми метаданными"
    ],
    "correctIndex": 1,
    "explanation": "Скрытые поля видны в разметке и редактируются при передаче, поэтому проверка прав владения остаётся обязательной.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Что возвращает formData.get для поля ввода файла с выбранным файлом?",
    "options": [
      "Строку с путём на диске сервера",
      "Всегда undefined",
      "Объект File с именем, типом и байтами для проверки и сохранения",
      "Cookie в base64"
    ],
    "correctIndex": 2,
    "explanation": "Поля ввода файлов представляются записями File, которые действие обязано проверить, прежде чем что-то сохранять.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Что происходит с парами имя/значение от двух кнопок отправки в одной форме?",
    "options": [
      "Всегда отправляется только первая кнопка",
      "Обе кнопки отправляются всегда",
      "Значения кнопок требуют JavaScript",
      "Включаются только имя и значение нажатой кнопки"
    ],
    "correctIndex": 3,
    "explanation": "Личность отправившей кнопки входит в нативное кодирование формы и различает намерения вроде сохранения или удаления.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Почему для поля поиска предпочитают обычную HTML-форму, а не серверное действие?",
    "options": [
      "Форма с GET нативно переходит по URL с параметрами запроса, которым можно поделиться",
      "Действия не могут принимать текст",
      "Поиск должен выполняться только на клиенте",
      "Действия не могут возвращать результаты"
    ],
    "correctIndex": 0,
    "explanation": "Соответствие метода формы задаче — навигация или изменение данных — там, где это важно, сохраняет URL пригодными для закладок.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "navigating"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "Как получить доступ к хранилищу cookie в серверном коде App Router?",
    "options": [
      "Через await cookies() из next/headers",
      "Синхронно из window.document",
      "Через useCookies в серверном компоненте",
      "Как экспорт route.ts"
    ],
    "correctIndex": 0,
    "explanation": "Асинхронный API headers — это входная дверь на стороне сервера, возвращающая хранилище поверх cookie запроса.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "headers"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Где вызов cookies().set может иметь эффект?",
    "options": [
      "Напрямую во время рендеринга серверного компонента",
      "В обработчиках маршрутов и серверных действиях, которые формируют ответы",
      "В клиентских компонентах",
      "Только в файлах макета"
    ],
    "correctIndex": 1,
    "explanation": "Установка cookie требует контроля над ответом, которого рендеринг серверного компонента не даёт.",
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
    "question": "Что меняет httpOnly: true в cookie?",
    "options": [
      "Он шифрует значение",
      "Он сразу истекает",
      "JavaScript не может прочитать его через document.cookie",
      "Он отправляется только по HTTPS"
    ],
    "correctIndex": 2,
    "explanation": "HttpOnly — это флаг защиты от XSS для сессионных cookie, скрывающий их от скриптов страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "Какая опция ограничивает cookie защищённой передачей?",
    "options": [
      "sameSite: \"lax\"",
      "httpOnly: true",
      "path: \"/shop\"",
      "secure: true"
    ],
    "correctIndex": 3,
    "explanation": "Secure ограничивает передачу протоколом HTTPS и дополняет HttpOnly, а не заменяет его.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Как чтение cookies() на странице влияет на статический рендеринг?",
    "options": [
      "Оно переводит маршрут на динамический рендеринг",
      "Никак",
      "Оно кэширует значение при сборке",
      "Оно превращает страницу в клиентский компонент"
    ],
    "correctIndex": 0,
    "explanation": "Зависящие от запроса данные нельзя предварительно отрендерить сразу для всех посетителей.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "caching"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Как надёжно удалить cookie в браузерах?",
    "options": [
      "Удалив только запись в серверном хранилище",
      "Сделать его просроченным, задав совпадающие имя, путь и домен, например maxAge 0",
      "Установив пустую клиентскую переменную",
      "Очистив кэш маршрутизатора"
    ],
    "correctIndex": 1,
    "explanation": "Браузеры идентифицируют cookie по имени и пути/домену, поэтому истечение срока должно относиться к той же идентичности.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "От чего помогает защититься sameSite?",
    "options": [
      "Медленный DNS",
      "Затраты на сжатие изображений",
      "От подделки межсайтовых запросов за счёт ограничения межсайтовой отправки",
      "От несоответствий при гидратации"
    ],
    "correctIndex": 2,
    "explanation": "Ограничение областью сайта сужает случаи, когда браузеры прикрепляют cookie к межсайтовым запросам.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Как код прокси читает и записывает cookie?",
    "options": [
      "Только через document.cookie",
      "Он не может трогать cookie",
      "Только во время сборки",
      "Через помощники для cookie запроса и ответа у объектов Next"
    ],
    "correctIndex": 3,
    "explanation": "Прокси выполняется на сервере, и обёрнутые объекты запроса и ответа предоставляют доступ к cookie.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "middleware"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Почему большие данные аутентификации плохо помещаются в одну cookie?",
    "options": [
      "Браузеры ограничивают размер cookie примерно 4KB на одну cookie, плюс есть ограничения на количество",
      "Cookie — это незашифрованный текст",
      "Срок жизни cookie истекает каждую минуту",
      "Серверы отклоняют cookie в формате JSON"
    ],
    "correctIndex": 0,
    "explanation": "Ограничения размера и количества подталкивают проектирование сессий к компактным токенам или серверным сессиям.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "Что возвращает cookies().get для отсутствующего имени?",
    "options": [
      "Пустой объект",
      "undefined",
      "Выброшенную ошибку",
      "Строку \"null\""
    ],
    "correctIndex": 1,
    "explanation": "Семантика необязательного значения делает проверку на отсутствие естественной перед чтением .value.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Как читаются входящие заголовки запроса в серверном компоненте App Router?",
    "options": [
      "Из ссылок в document.head",
      "Дождавшись headers() из next/headers",
      "Через usePathname",
      "Только из хранилища cookies"
    ],
    "correctIndex": 1,
    "explanation": "Асинхронный API headers открывает метаданные запроса коду серверного рендеринга.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "Почему серверный компонент не может напрямую задавать заголовки ответа?",
    "options": [
      "Заголовки запрещены на серверах",
      "Только макеты могут задавать заголовки",
      "Рендеринг возвращает контент, а не управление ответом; используйте config, прокси или ответ обработчика",
      "Заголовки ответа должны быть статическими файлами"
    ],
    "correctIndex": 2,
    "explanation": "Правильный слой для изменения заголовков — там, где ответ формируется или перехватывается.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Что настраивает headers() в next.config.js?",
    "options": [
      "Заголовки запроса, читаемые страницами",
      "Заголовки клиентских fetch-запросов",
      "Форматы ответов изображений",
      "Заголовки ответа, применяемые к подходящим путям"
    ],
    "correctIndex": 3,
    "explanation": "Заголовки из конфигурации — это декларативное оформление ответа для каждого шаблона URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "Какое влияние на рендеринг оказывает чтение headers() на странице?",
    "options": [
      "Это переводит маршрут в динамический рендеринг",
      "Ровно никакого",
      "Это превращает её в клиентский компонент",
      "Это статически оптимизирует маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Метаданные отдельного запроса невозможно представить одним снимком на этапе сборки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Почему заголовкам x-forwarded-* стоит доверять только за известным прокси?",
    "options": [
      "Они зашифрованы сквозным образом",
      "Клиенты могут их подделать, если доверенный прокси их не перезаписывает",
      "Они существуют только в разработке",
      "Браузеры всегда их удаляют"
    ],
    "correctIndex": 1,
    "explanation": "Перенаправленные метаданные имеют смысл, только когда их добавляет сама инфраструктура.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "deployment"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Как обработчики маршрутов получают доступ к заголовкам без next/headers?",
    "options": [
      "Никак",
      "Через document.cookie",
      "Через request.headers у веб-Request",
      "Только из headers() в конфигурации"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики получают исходный запрос, поэтому обычное чтение заголовков работает напрямую.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Какой объект возвращает headers()?",
    "options": [
      "Обычный изменяемый объект",
      "Объект ответа",
      "Промис cookies",
      "Объект, подобный Headers, только для чтения, со входящими заголовками запроса"
    ],
    "correctIndex": 3,
    "explanation": "Доступ только для чтения защищает входящий запрос от случайного изменения во время рендеринга.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Какие заголовки ответа обычно задают централизованно через config или прокси?",
    "options": [
      "Cache-Control и заголовки безопасности, например X-Content-Type-Options",
      "Set-Cookie одинаково для каждого посетителя",
      "Content-Length для потоковых страниц",
      "Location без перенаправления"
    ],
    "correctIndex": 0,
    "explanation": "Центральная политика заголовков избавляет от повторения кэширования и защиты в каждом обработчике маршрута.",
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
    "question": "Как согласование содержимого использует заголовки запроса?",
    "options": [
      "Через просмотр alt-текста изображений",
      "Через чтение Accept-Language для выбора локализованного контента",
      "Через хэширование cookies",
      "Через глобальное отключение статической генерации"
    ],
    "correctIndex": 1,
    "explanation": "Заголовки о возможностях клиента позволяют одной конечной точке отдавать варианты, подходящие запросу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Что возвращает h.get(name), если заголовка нет?",
    "options": [
      "Пустую строку",
      "Строку \"undefined\"",
      "null",
      "Выброшенную ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Семантика Web Headers возвращает null для отсутствующих имён, и вызывающий код должен это учитывать.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "Как метаданные объединяются между вложенными сегментами?",
    "options": [
      "Выживают только метаданные корня",
      "Метаданные дочернего сегмента целиком заменяют каждое поле предков",
      "Поля каскадируются, а более близкие сегменты переопределяют или дополняют предков",
      "Объединение идёт по алфавиту имён файлов"
    ],
    "correctIndex": 2,
    "explanation": "Наследование по сегментам позволяет макетам задавать значения по умолчанию, а страницам уточнять отдельные поля.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "Что может получить generateMetadata помимо параметров маршрута?",
    "options": [
      "Локальное хранилище браузера",
      "Состояние клиентского компонента",
      "Только статические строки",
      "Разрешённые метаданные родителя через второй аргумент"
    ],
    "correctIndex": 3,
    "explanation": "Доступ к метаданным родителя позволяет строить согласованные заголовки на основе контекста предков.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Почему для сайта с относительными путями к социальным изображениям стоит задать metadataBase?",
    "options": [
      "Чтобы относительные OG-URL превращались в абсолютные URL, которые требуют краулеры",
      "Чтобы сжимать изображения",
      "Чтобы включить статическую генерацию",
      "Чтобы автоматически добавить карту сайта"
    ],
    "correctIndex": 0,
    "explanation": "Сборщикам превью для соцсетей нужны абсолютные URL, а metadataBase даёт origin для их разрешения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Какие поля метаданных объявляют канонический URL и URL альтернативных языков?",
    "options": [
      "openGraph.type и title",
      "alternates.canonical и alternates.languages",
      "icons.shortcut",
      "robots.index"
    ],
    "correctIndex": 1,
    "explanation": "Блок alternates — это структурированное место для сигналов канонизации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "Как конфигурация viewport экспортируется в текущем App Router?",
    "options": [
      "Внутри объекта metadata как строка viewport",
      "Только через CSS-медиазапрос",
      "Отдельным экспортом viewport для ширины и theme-color",
      "В тегах head файла _document"
    ],
    "correctIndex": 2,
    "explanation": "Задачи viewport отделили от metadata, чтобы у каждой был свой типизированный дом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Чем управляют метаданные robots?",
    "options": [
      "Директивами оптимизатора изображений",
      "Кэшированием обработчиков маршрутов",
      "Отображением шрифтов",
      "Инструкциями индексации для поисковых краулеров, например index и follow"
    ],
    "correctIndex": 3,
    "explanation": "Поля robots превращаются в meta-директивы, которым краулеры следуют для сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Как сгенерировать несколько социальных изображений для одного сегмента?",
    "options": [
      "С помощью generateImageMetadata, возвращающего несколько дескрипторов изображений для файла-конвенции",
      "Повторяя только строки openGraph.images",
      "Через CSS-фоны",
      "Через имена в папке public"
    ],
    "correctIndex": 0,
    "explanation": "Конвенция изображений масштабируется от одного статического файла до нескольких сгенерированных вариантов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Что произойдёт, если страница задаёт в метаданных только title, а макет содержит description?",
    "options": [
      "Все метаданные макета отбрасываются",
      "Title переопределяется, а унаследованный description остаётся",
      "Значения родителя всегда побеждают",
      "Страница становится неиндексируемой"
    ],
    "correctIndex": 1,
    "explanation": "Объединение идёт по полям, поэтому макеты задают надёжные значения по умолчанию.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Откуда берутся объявления favicon и иконок в App Router?",
    "options": [
      "Только из ручных ссылок head в _document",
      "Из правил CSS @font-face",
      "Из полей метаданных иконок и файловых конвенций, например favicon.ico или файлов icon",
      "Из ответов обработчиков маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Файловые конвенции покрывают обычные иконки, не требуя ручного написания тегов link.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "project-structure"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Зачем мемоизировать данные, общие для страницы и её generateMetadata?",
    "options": [
      "Метаданные не умеют делать запросы",
      "Страницы и метаданные всегда выполняются в разных процессах",
      "Двойной запрос улучшает свежесть данных",
      "React cache() предотвращает дублирующиеся запросы между метаданными и рендерингом"
    ],
    "correctIndex": 3,
    "explanation": "Оба потребителя выполняются в одном рендере, поэтому кэшированная вспомогательная функция держит их согласованными и дешёвыми.",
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
    "question": "Как next/image избегает сдвига макета для локальных изображений или изображений с размерами?",
    "options": [
      "Он вставляет CSS после загрузки",
      "Он откладывает рендеринг до загрузки шрифтов",
      "Он обрезает каждое изображение до квадрата",
      "Известные width и height резервируют правильный блок соотношения сторон ещё до появления пикселей"
    ],
    "correctIndex": 3,
    "explanation": "Зарезервированная геометрия — защита от CLS, поэтому в обычном режиме размеры обязательны.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Что prop fill требует от родительского элемента?",
    "options": [
      "Родитель должен быть позиционирован, чтобы изображение заполнило его блок",
      "Ничего; изображение позиционирует себя само",
      "Родитель должен быть клиентским компонентом",
      "Родителю нужны фиксированные размеры в пикселях в JS"
    ],
    "correctIndex": 0,
    "explanation": "Абсолютное заполнение разрешается относительно ближайшего позиционированного предка, который задаёт отрендеренный размер.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Какие изображения должны получать priority?",
    "options": [
      "Каждое изображение на странице",
      "Ключевые изображения первого экрана или изображения LCP: их предзагружают, а не загружают лениво",
      "Только изображения ниже подвала",
      "Только удалённые изображения"
    ],
    "correctIndex": 1,
    "explanation": "Priority тратит раннюю пропускную способность там, где от неё зависит первая отрисовка, и не тратит её впустую в остальных местах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Когда blurDataURL обязателен для placeholder=\"blur\"?",
    "options": [
      "Для статически импортированных изображений",
      "Никогда",
      "Для удалённых изображений, где оптимизатор не может автоматически вывести хэш размытия",
      "Только в режиме fill"
    ],
    "correctIndex": 2,
    "explanation": "Статические импорты могут сгенерировать заглушку при сборке, а для произвольных удалённых URL её нужно передать.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Чем жертвует prop quality?",
    "options": [
      "Размерами изображения ради макета",
      "Alt-текстом ради формата файла",
      "Приоритетом ради ленивой загрузки",
      "Артефактами сжатия ради размера полезной нагрузки"
    ],
    "correctIndex": 3,
    "explanation": "Более низкое качество уменьшает размер файлов для контента, который терпит градиенты, ценой заметной потери точности.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Какие поля может ограничить запись remotePatterns?",
    "options": [
      "Протокол, hostname, порт, pathname и search",
      "Только hostname",
      "Только размер файла",
      "Только alt-текст"
    ],
    "correctIndex": 0,
    "explanation": "Детальные шаблоны позволяют командам разрешить поддерево CDN, не открывая произвольные удалённые URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Почему SVG по умолчанию заблокирован в next/image?",
    "options": [
      "SVG не поддерживается браузерами",
      "Скрипты внутри SVG создают риск XSS, поэтому нужно явное согласие с санитизацией",
      "SVG нельзя масштабировать",
      "Макеты не могут содержать векторы"
    ],
    "correctIndex": 1,
    "explanation": "Отдача пользовательского SVG через оптимизатор — это решение о безопасности, а не только о формате.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Какое значение alt помечает изображение как декоративное для вспомогательных технологий?",
    "options": [
      "Полное отсутствие alt",
      "alt=\"image\"",
      "alt=\"\" при условии, что изображение не передаёт информации",
      "alt=\"hero\", продублированное в тексте"
    ],
    "correctIndex": 2,
    "explanation": "Пустой alt велит скринридерам пропускать чисто декоративные материалы, а осмысленные изображения получают описания.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Как браузер выбирает среди кандидатов srcset для next/image?",
    "options": [
      "Всегда скачивает самый большой",
      "Сервер выбирает один навсегда",
      "Кандидаты выбираются по имени файла",
      "Sizes, ширина области просмотра и DPR направляют выбор подходящего кандидата"
    ],
    "correctIndex": 3,
    "explanation": "Адаптивные подсказки связывают сгенерированные ширины с отрендеренным размером, избегая завышенных загрузок на телефонах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "Что даёт loading=\"lazy\" по умолчанию для изображений ниже сгиба?",
    "options": [
      "Он откладывает изображения за пределами экрана до приближения к ним, экономя начальную пропускную способность",
      "Он блокирует весь рендеринг до загрузки",
      "Он отключает оптимизацию",
      "Он срочно предзагружает их"
    ],
    "correctIndex": 0,
    "explanation": "Ленивость с учётом области просмотра согласует сетевые расходы с тем, что посетители действительно видят.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Как next/font меняет доставку шрифтов по сравнению со ссылкой на CSS Google Fonts?",
    "options": [
      "Он размещает оптимизированные файлы шрифтов на собственном источнике приложения во время сборки",
      "Он по-прежнему запрашивает шрифты у Google во время выполнения",
      "Он преобразует шрифты в изображения",
      "Он отключает кэширование шрифтов"
    ],
    "correctIndex": 0,
    "explanation": "Собственный хостинг устраняет сторонний запрос и зависимость в вопросах конфиденциальности, одновременно позволяя оптимизировать подмножества глифов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Зачем указывать подмножества и начертания у загрузчика шрифтов Google?",
    "options": [
      "Чтобы изменить имя семейства шрифта",
      "Чтобы ограничить генерируемые файлы глифами и стилями, которые сайт действительно использует",
      "Чтобы включить клиентские компоненты",
      "Чтобы обойти TLS для файлов шрифтов"
    ],
    "correctIndex": 1,
    "explanation": "Объём загрузки следует заявленным потребностям, поэтому неиспользуемые подмножества и начертания не отправляются.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "В чём разница между className и variable в результате next/font?",
    "options": [
      "Это синонимы",
      "variable загружает дополнительные файлы",
      "className применяет font-family напрямую; variable предоставляет пользовательское свойство CSS для композиции",
      "className работает только в Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "Выбор variable позволяет CSS и темам на утилитах использовать сгенерированный токен семейства.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Какой формат локальных шрифтов предпочтителен по размеру доставки и поддержке?",
    "options": [
      "EOT",
      "Только чистый TrueType",
      "Шрифты SVG",
      "WOFF2"
    ],
    "correctIndex": 3,
    "explanation": "WOFF2 сжимается лучше всего в современных браузерах, поэтому локальные конфигурации обычно поставляют именно его.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "Что делает adjustFontFallback со своим запасным шрифтом, подобранным по метрикам?",
    "options": [
      "Подгоняет размер запасного начертания под веб-шрифт, уменьшая сдвиг при подмене",
      "Удаляет системные шрифты",
      "Намеренно замедляет загрузку шрифтов",
      "Отключает предзагрузку"
    ],
    "correctIndex": 0,
    "explanation": "Совпадение метрик запасного шрифта целенаправленно снижает CLS на период подмены.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Что происходит с display: \"optional\" у веб-шрифта?",
    "options": [
      "Текст остаётся невидимым до любого тайм-аута",
      "Браузеры могут использовать запасной шрифт для этого просмотра, если шрифт не готов вовремя",
      "Шрифт загружается дважды",
      "Вёрстка всегда блокируется"
    ],
    "correctIndex": 1,
    "explanation": "Стратегия optional допускает отрисовку запасным шрифтом, чтобы сохранить стабильность и скорость в медленных сетях.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "Где в модуле должны находиться вызовы загрузчика шрифтов?",
    "options": [
      "Внутри каждого рендера компонента",
      "Внутри обработчиков маршрутов",
      "На уровне модуля, чтобы использовался один экземпляр загрузчика",
      "В файлах CSS"
    ],
    "correctIndex": 2,
    "explanation": "Стабильная инициализация на верхнем уровне избегает повторного создания объектов шрифтов при каждом рендере.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Что даёт сайту диапазон начертаний вариативного шрифта?",
    "options": [
      "Отдельные файлы для каждого начертания",
      "Потерю синтеза полужирного",
      "Обязательные клиентские компоненты",
      "Один файл для всех начертаний в объявленном диапазоне оси"
    ],
    "correctIndex": 3,
    "explanation": "Вариативные оси сводят множество статических файлов в один гибкий ресурс.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Какие страницы загружают шрифт, используемый только в одном поддереве макета?",
    "options": [
      "Только маршруты, включающие стили этого загрузчика шрифтов",
      "Каждая страница приложения",
      "Только главная страница",
      "Никакие страницы; шрифты загружаются из кэшей CDN"
    ],
    "correctIndex": 0,
    "explanation": "Доставка шрифтов следует за компонентами, которые на них ссылаются, оставляя неиспользуемые маршруты лёгкими.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Почему значение preload по умолчанию подходит для основных текстовых шрифтов?",
    "options": [
      "Он блокирует разбор, пока не придут шрифты",
      "Он загружает критичные файлы шрифтов заранее, чтобы первая отрисовка раньше использовала настоящие глифы",
      "Он отключает запасные шрифты",
      "Он хранит шрифты в cookie"
    ],
    "correctIndex": 1,
    "explanation": "Ранняя загрузка оптимизирует обычный путь текста, тогда как второстепенные шрифты могут отказаться от неё.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "Что добавляет next/script по сравнению с обычным тегом script в JSX?",
    "options": [
      "Он выполняет скрипты во время рендера SSR",
      "Он планирует сторонний код с помощью стратегий и устраняет дубликаты по id",
      "Он устраняет необходимость в URL src",
      "Он запускает скрипты внутри состояния React"
    ],
    "correctIndex": 1,
    "explanation": "Управляемый порядок загрузки и устранение дубликатов составляют основную ценность компонента для внешних скриптов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Когда загружается стратегия Script по умолчанию относительно гидратации?",
    "options": [
      "Всегда перед первой отрисовкой",
      "Только когда вкладка закрывается",
      "После того как страница становится интерактивной, когда начинается гидратация",
      "Во время статической генерации"
    ],
    "correctIndex": 2,
    "explanation": "afterInteractive уравновешивает видимость и конкуренцию с собственным критичным JavaScript приложения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "Для чего предназначена стратегия lazyOnload?",
    "options": [
      "Критичный встроенный код темы",
      "Скрипты, нужные до гидратации",
      "Вызовы SDK только на сервере",
      "Необязательные сторонние скрипты, отложенные до простоя браузера"
    ],
    "correctIndex": 3,
    "explanation": "Загрузка во время простоя убирает маркетинговые и аналитические теги с критического пути.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Где можно размещать скрипты beforeInteractive в App Router?",
    "options": [
      "В корневом макете, чтобы они внедрялись в head начального HTML",
      "В любом компоненте страницы",
      "Внутри обработчиков маршрутов",
      "Только в границах ошибок"
    ],
    "correctIndex": 0,
    "explanation": "Внедрение до гидратации должно происходить на уровне документа, которым управляет только корневой макет.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Почему встроенный Script требует id?",
    "options": [
      "Идентификаторы задают стиль скрипта",
      "Фреймворк идентифицирует и устраняет дубликаты встроенного содержимого по id",
      "Идентификаторы шифруют встроенный код",
      "Браузеры требуют id у всех скриптов"
    ],
    "correctIndex": 1,
    "explanation": "Без стабильной идентичности компонент не может отличить тот же встроенный скрипт от нового.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "Где можно использовать обратные вызовы onLoad у Script?",
    "options": [
      "Напрямую в серверных компонентах",
      "Только в документах Pages Router",
      "В клиентских компонентах, которые рендерят Script",
      "Нигде; обратные вызовы не поддерживаются"
    ],
    "correctIndex": 2,
    "explanation": "Обратные вызовы загрузки являются обработчиками событий браузера, поэтому их компонент-хозяин должен быть клиентским.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Как Script обрабатывает один и тот же id, отрендеренный дважды?",
    "options": [
      "Он внедряет скрипт дважды",
      "Он всегда выбрасывает ошибку дублирующегося ключа",
      "Он объединяет тела скриптов",
      "Он устраняет дубликаты, поэтому опознанный скрипт загружается один раз"
    ],
    "correctIndex": 3,
    "explanation": "Устранение дубликатов по id защищает теги в стиле аналитики от случайного двойного выполнения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Какая стратегия подходит для крошечного фрагмента инициализации темы, который должен выполниться до отрисовки?",
    "options": [
      "beforeInteractive, встроенный в корневой макет",
      "lazyOnload",
      "afterInteractive",
      "Без компонента Script"
    ],
    "correctIndex": 0,
    "explanation": "Избегание вспышки неправильной темы и есть тот самый сценарий до интерактивности, ограниченный корневыми макетами.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "css"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Что сигнализирует onReady у Script сверх onLoad?",
    "options": [
      "Серверный рендеринг завершён",
      "Скрипт загружен при клиентских переходах и готов к взаимодействию",
      "Сборка завершена",
      "Гидратация успешно завершилась глобально"
    ],
    "correctIndex": 1,
    "explanation": "onReady охватывает повторные посещения, когда одной семантики onLoad не хватило бы для состояния готовности.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Зачем переносить аналитику на lazyOnload на страницах контента?",
    "options": [
      "Чтобы гарантировать выполнение до отрисовки",
      "Потому что аналитике нужны обратные вызовы простоя",
      "Чтобы держать некритичное отслеживание вне критического пути рендеринга",
      "Чтобы всегда запускать его в воркере"
    ],
    "correctIndex": 2,
    "explanation": "Откладывание необязательных сторонних ресурсов защищает бюджеты LCP и интерактивности.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Где в App Router принято импортировать по-настоящему глобальные стили?",
    "options": [
      "На каждой странице отдельно",
      "Только внутри клиентских компонентов",
      "В корневом макете, чтобы они применялись ко всему приложению",
      "В next.config.js"
    ],
    "correctIndex": 2,
    "explanation": "Один корневой импорт задаёт общую базу, избегая дублирования глобальных правил на каждом маршруте.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "Какую гарантию локальной области действия дают CSS Modules?",
    "options": [
      "Имена классов остаются глобально уникальными по соглашению",
      "Стили встраиваются в JSX",
      "Модули отключают каскад",
      "Сгенерированные имена классов ограничены импортирующим файлом"
    ],
    "correctIndex": 3,
    "explanation": "Хешированные локальные имена предотвращают коллизии между компонентами, которые повторно используют короткие метки классов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Какой пакет включает стили Sass в проекте Next.js?",
    "options": [
      "Установка sass позволяет компилировать файлы .scss",
      "Встроенному компилятору sass не нужна зависимость",
      "Tailwind полностью заменяет Sass",
      "Один PostCSS компилирует SCSS"
    ],
    "correctIndex": 0,
    "explanation": "Поддержка Sass включается по желанию через пакет компилятора, после чего файлы подчиняются обычным правилам импорта.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Как Tailwind интегрируется с описанной в документации лучшей практикой для App Router?",
    "options": [
      "Через теги link на сборку из CDN",
      "Через глобальную таблицу стилей, импортируемую корневым макетом и содержащую директивы Tailwind",
      "Только в _document Pages Router",
      "Через встроенные объекты стилей"
    ],
    "correctIndex": 1,
    "explanation": "Одна глобальная точка входа питает генерацию утилит для всего дерева приложения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Как выразить светлую и тёмную темы с помощью переменных CSS в глобальных стилях Next.js?",
    "options": [
      "Только через состояние JavaScript",
      "Переменные требуют хеши CSS Modules",
      "Определите токены в :root и переопределите их в тёмном медиазапросе или классе",
      "Темам нужны отдельные глобальные стили для каждой страницы"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательские свойства делают тематизацию на уровне токенов доступной каждому компоненту без дублирования правил.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Можно ли импортировать глобальный CSS из вложенного макета или компонента в App Router?",
    "options": [
      "Никогда; сборка это отвергает",
      "Только с use client",
      "Только в Pages Router",
      "Да, хотя импортированные глобальные стили всё равно влияют на весь отрисованный вывод из этой сборки"
    ],
    "correctIndex": 3,
    "explanation": "Гибкость есть, но предпочтительно размещение в корне ради ясности и предсказуемого порядка.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "project-structure"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Как обычно подключается CSS сторонних компонентов?",
    "options": [
      "Импортируется из пакета в корневом макете или соответствующем компоненте",
      "Копируется в public и подключается вручную",
      "Встраивается как объекты встроенных стилей",
      "Загружается через next/image"
    ],
    "correctIndex": 0,
    "explanation": "Импорты через сборку сохраняют версионирование CSS поставщика вместе с самой зависимостью npm.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Что даёт PostCSS с autoprefixer в конвейере стилей Next.js?",
    "options": [
      "Генерацию маршрутов",
      "Добавление вендорных префиксов и преобразования для написанного CSS",
      "Подмножество шрифтов",
      "Серверный рендеринг"
    ],
    "correctIndex": 1,
    "explanation": "Преобразования конвейера берут на себя рутину браузерных префиксов, которую авторам не следует поддерживать вручную.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "configuration"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "В каком порядке обычно применяются импортированные таблицы стилей при равной специфичности?",
    "options": [
      "Всегда по алфавиту имени файла",
      "Случайно при каждом запросе",
      "Исходный порядок импортов в каскаде сборки",
      "CSS Modules всегда проигрывают"
    ],
    "correctIndex": 2,
    "explanation": "Порядок каскада — намеренный инструмент, поэтому размещение импорта важно для переопределений.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "Зачем изолировать глобальные стили секции в макете группы маршрутов?",
    "options": [
      "Иначе глобальные стили вообще нельзя ограничить областью",
      "Группы делают CSS доступным только на клиенте",
      "Корневые глобальные стили запрещают секции",
      "Чтобы ограничить сбросы и стили поставщиков секции её поддеревом сборки"
    ],
    "correctIndex": 3,
    "explanation": "Размещение определяет, какие маршруты несут какие глобальные нагрузки в крупных приложениях.",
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
    "question": "Почему error.tsx должен быть клиентским компонентом?",
    "options": [
      "Клиентский код обрабатывает ошибки быстрее",
      "Серверные компоненты не могут выбрасывать исключения",
      "Интерфейсу ошибок нужны базы данных",
      "Границы ошибок — это клиентская концепция React, и файл получает интерактивные свойства для повторной попытки"
    ],
    "correctIndex": 3,
    "explanation": "Компоненты-границы живут в дереве браузера, поэтому этот файл соглашения переключается на клиентский рендеринг.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "client-components"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Какие ошибки перехватывает собственный error.tsx сегмента?",
    "options": [
      "Ошибки страницы и вложенных сегментов под макетом",
      "Ошибки его файла макета",
      "Ошибки в корневом макете",
      "Ошибки обработчика маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Граница оборачивает содержимое сегмента внутри макета, поэтому сам макет находится вне её защиты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Что пытается сделать колбэк повторной попытки в error.tsx?",
    "options": [
      "Полную перезагрузку браузера",
      "Повторный рендеринг сбойного сегмента, который теперь может увенчаться успехом",
      "Повторное развёртывание приложения",
      "Очистку всех куки"
    ],
    "correctIndex": 1,
    "explanation": "Сброс границы повторно выполняет сегмент, давая временным сбоям путь к восстановлению.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Какую дополнительную ответственность несёт global-error.tsx?",
    "options": [
      "Он может опускать html и body",
      "Он обрабатывает ошибки API",
      "Он должен рендерить собственные html и body, потому что сбой может быть в корневом макете",
      "Он заменяет страницы not-found"
    ],
    "correctIndex": 2,
    "explanation": "Замена корневого макета означает и замену скелета документа.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "Как границы ошибок обрабатывают сигналы redirect() и notFound()?",
    "options": [
      "Как обычные ошибки для отображения",
      "Они превращаются в предупреждающие баннеры",
      "Они опустошают сегмент",
      "Они проходят через обработку навигации и не перехватываются как сбои"
    ],
    "correctIndex": 3,
    "explanation": "Сигналы управления потоком — это ответы фреймворка, а не сбои рендеринга, поэтому границы не должны их поглощать.",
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
    "question": "Что содержит объект ошибки в продакшене при неожиданном исключении?",
    "options": [
      "Идентификатор digest, пока конфиденциальные детали остаются в серверных логах",
      "Полный серверный стек вызовов для посетителей",
      "Учётные данные базы данных для отладки",
      "Совсем ничего, ошибки теряют идентичность"
    ],
    "correctIndex": 0,
    "explanation": "Продакшен показывает digest, а не раскрывает внутренности браузерам.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "Как сбои обработчика маршрута связаны с error.tsx?",
    "options": [
      "error.tsx рендерит их JSON",
      "Обработчики сами возвращают ответы с ошибками; границы страниц обрабатывают рендеринг интерфейса",
      "Обработчики оборачиваются ближайшей границей",
      "Ошибки в обработчиках перенаправляют на страницы /500"
    ],
    "correctIndex": 1,
    "explanation": "Разным видам ответов нужны разные поверхности сбоя: границы интерфейса или HTTP-ответы.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "route-handlers"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Для чего используется хук onRequestError в instrumentation?",
    "options": [
      "Для рендеринга интерфейса ошибок",
      "Для перехвата кликов на клиенте",
      "Для сообщения об ошибках серверных запросов в инструменты наблюдаемости",
      "Для замены границ ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Централизованное оповещение об ошибках запросов дополняет интерфейс каждого сегмента наблюдаемостью мониторинга.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "project-structure"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Почему границы ошибок делают для каждого сегмента, а не одну глобальную?",
    "options": [
      "Глобальные обработчики запрещены",
      "Сегменты быстрее разбираются",
      "Иначе ошибки не могли бы пересекать макеты",
      "Локальные запасные интерфейсы сохраняют работоспособность несвязанных разделов, когда один сегмент сбоит"
    ],
    "correctIndex": 3,
    "explanation": "Детальные границы сдерживают радиус поражения, и это видимая пользователю выгода от вложенности.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "routing"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Что происходит с соседними страницами, когда страница одного сегмента выбрасывает исключение и рендерится её граница?",
    "options": [
      "Соседние страницы остаются работоспособными, потому что заменяется только сбойный сегмент",
      "Все маршруты сбоят",
      "Навигация блокируется до успешной повторной попытки",
      "Макет размонтируется глобально"
    ],
    "correctIndex": 0,
    "explanation": "Область действия границы — это именно обещание изоляции для сбоев на уровне маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "Как loading.tsx взаимодействует с макетом сегмента?",
    "options": [
      "Он оборачивает содержимое страницы внутри макета в границу Suspense",
      "Он заменяет макет во время загрузки",
      "Он рендерится вне корневого макета",
      "Он становится страницей после завершения загрузки"
    ],
    "correctIndex": 0,
    "explanation": "Вложенность внутрь макета сохраняет общие элементы интерфейса смонтированными во время ожидания.",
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
    "question": "Когда запасной интерфейс загрузки пропускается, потому что содержимое уже доступно?",
    "options": [
      "Всегда при первом посещении",
      "Когда полезная нагрузка маршрута закэширована или сразу готова, поэтому состояние ожидания не возникает",
      "Только в продакшене",
      "Только для клиентских компонентов"
    ],
    "correctIndex": 1,
    "explanation": "Запасные интерфейсы показываются во время ожидающей работы; мгновенные данные не оставляют ничего, что нужно было бы перекрыть.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "caching"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "Какой файл загрузки применяется к глубоко вложенному маршруту, если несколько предков определяют свой?",
    "options": [
      "Всегда только корневой",
      "Все они друг на друге",
      "Файл загрузки ближайшего сегмента для этого поддерева",
      "Первый по алфавиту"
    ],
    "correctIndex": 2,
    "explanation": "Область действия сегмента выбирает ближайшую границу, соответствуя семантике иерархии папок.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "routing"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "Что происходит с URL во время мягкой навигации, которая запускает loading.tsx?",
    "options": [
      "Он остаётся на старой странице до готовности",
      "Он очищается до завершения загрузки",
      "Он меняется только при жёстком обновлении",
      "Он обновляется сразу, пока новый сегмент показывает свой запасной интерфейс"
    ],
    "correctIndex": 3,
    "explanation": "Мгновенные состояния загрузки связывают смену URL с обратной связью в виде скелетона ради воспринимаемой скорости.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "Почему размеры скелетона подгоняют под входящее содержимое?",
    "options": [
      "Чтобы минимизировать сдвиг макета, когда реальное содержимое заменяет заглушку",
      "Чтобы сэкономить трафик",
      "Чтобы запустить предзагрузку",
      "Чтобы соответствовать контрасту для доступности"
    ],
    "correctIndex": 0,
    "explanation": "Стабильная геометрия делает подмену незаметной в терминах макета.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "performance"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "Обрабатывает ли loading.tsx ошибки, выброшенные страницей?",
    "options": [
      "Да, он заменяет error.tsx",
      "Нет, ошибки отдельно распространяются до границ ошибок",
      "Только сетевые ошибки",
      "Только в разработке"
    ],
    "correctIndex": 1,
    "explanation": "Ожидание и сбой — это разные состояния с разными соглашениями.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "Может ли состояние загрузки быть частью предзагруженной полезной нагрузки маршрута?",
    "options": [
      "Нет, загрузка происходит только после кликов",
      "Только для статических экспортов",
      "Да, мгновенные состояния загрузки могут приходить вместе с предзагрузкой для мягкой навигации",
      "Только в Pages Router"
    ],
    "correctIndex": 2,
    "explanation": "Предзагрузка запасного интерфейса делает навигацию мгновенной ещё до прибытия данных.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "linking"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "Чем ручная граница Suspense внутри страницы отличается от loading.tsx?",
    "options": [
      "Это противоположный механизм потоковой передачи",
      "Она не может рендерить запасные интерфейсы",
      "Она работает только на клиенте",
      "Она позволяет более тонкую детализацию, чем весь сегмент"
    ],
    "correctIndex": 3,
    "explanation": "Границы внутри страницы ограничивают ожидание отдельными секциями, а не всем конечным сегментом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "Влияют ли файлы загрузки параллельных слотов на соседние слоты?",
    "options": [
      "Нет, каждый слот передаётся потоком за своей собственной границей",
      "Да, все слоты ждут вместе",
      "Загружаться может только слот children",
      "Слоты делят один файл загрузки"
    ],
    "correctIndex": 0,
    "explanation": "Независимость и есть суть параллельных областей, включая их состояния ожидания.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "parallel-routes"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "Что остаётся интерактивным, пока показывается loading.tsx сегмента?",
    "options": [
      "Ничего на странице",
      "Общие макеты и навигация вокруг ожидающего сегмента",
      "Только кнопка «назад» в браузере",
      "Сама ожидающая страница"
    ],
    "correctIndex": 1,
    "explanation": "То, что постоянные предки остаются живыми, и есть практическая выгода от размещения границы внутри макетов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 911,
    "type": "theoretical",
    "question": "Какой not-found.tsx рендерится для несовпавшего дочернего маршрута под сегментом, который определяет свой?",
    "options": [
      "Всегда только корневой",
      "Ближайшая граница not-found вверх по дереву сегментов",
      "Файл загрузки сегмента",
      "Никакой; всегда побеждает значение фреймворка по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Границы not-found всплывают к ближайшему определению, совсем как границы ошибок.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 912,
    "type": "theoretical",
    "question": "Что происходит, когда нет пользовательского корневого not-found.tsx?",
    "options": [
      "Пустой ответ 404",
      "Главная страница подставляется",
      "Отдаётся интерфейс 404 по умолчанию от фреймворка",
      "Запросы зависают"
    ],
    "correctIndex": 2,
    "explanation": "Достойное значение по умолчанию существует, а пользовательские файлы уточняют поведение, а не включают его.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 913,
    "type": "theoretical",
    "question": "Как notFound() влияет на рендеринг?",
    "options": [
      "Он возвращает компонент null",
      "Он записывает предупреждение и продолжает",
      "Он перенаправляет на главную",
      "Он выбрасывает сигнал, который рендерит ближайшую границу not-found со статусом 404"
    ],
    "correctIndex": 3,
    "explanation": "Как и redirect, notFound — это управление потоком, которое фреймворк превращает в ответ not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 914,
    "type": "theoretical",
    "question": "Какой HTTP-статус обычно несёт отрендеренный not-found при совпадении?",
    "options": [
      "404",
      "200",
      "500",
      "302"
    ],
    "correctIndex": 0,
    "explanation": "Отсутствующие ресурсы — это клиентские ошибки, поэтому статус соответствует семантике для краулеров и клиентов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 915,
    "type": "theoretical",
    "question": "Как макеты соотносятся с рендерингом not-found.tsx сегмента?",
    "options": [
      "Граница not-found глобально заменяет все макеты",
      "Он рендерится внутри макетов-предков, как и другое содержимое сегмента",
      "Макеты запрещены вокруг 404",
      "Всегда выживает только корневой макет"
    ],
    "correctIndex": 1,
    "explanation": "Рендеринг ближайшей границы сохраняет окружающие элементы интерфейса, если только глобальный или корневой вариант его не заменяет.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 916,
    "type": "theoretical",
    "question": "Почему блоки catch должны повторно выбрасывать сигналы notFound()?",
    "options": [
      "Чтобы улучшить логирование",
      "Этого требует TypeScript",
      "Поглощение сигнала отрендерило бы сломанную страницу успеха вместо 404",
      "Сигналы истекают после catch"
    ],
    "correctIndex": 2,
    "explanation": "Исключения управления потоком и есть механизм, поэтому общие catch должны пропускать их дальше.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 917,
    "type": "theoretical",
    "question": "Как следует сигнализировать об отсутствующем ресурсе в обработчике маршрута?",
    "options": [
      "Вызвать notFound(), чтобы отрендерить HTML",
      "Перенаправить на страницу /404",
      "Выбросить исключение до error.tsx",
      "Вернуть Response со статусом 404 и телом ошибки API"
    ],
    "correctIndex": 3,
    "explanation": "Эндпоинты говорят напрямую по HTTP; HTML-границы относятся к рендерингу страниц.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "route-handlers"
    ]
  },
  {
    "id": 918,
    "type": "theoretical",
    "question": "Для чего используется global-not-found, когда он включён экспериментально?",
    "options": [
      "Для обработки запросов, которые вообще не совпадают ни с одним маршрутом, вне границ сегментов",
      "Для замены всех файлов not-found сегментов",
      "Для стилизации страниц ошибок",
      "Для отключения 404 по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Запросы, действительно ни с чем не совпавшие, могут вообще не попадать в сегмент app, поэтому глобальный файл может ими заниматься.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "configuration"
    ]
  },
  {
    "id": 919,
    "type": "theoretical",
    "question": "Почему после неудачного поиска в базе данных вызывают notFound(), а не рендерят пустой интерфейс?",
    "options": [
      "Пустой интерфейс — это ошибка React",
      "Это даёт корректную семантику 404 и задуманный интерфейс границы",
      "Этого требуют базы данных",
      "Это запускает регенерацию ISR"
    ],
    "correctIndex": 1,
    "explanation": "Корректность статуса для пользователей и краулеров и есть назначение сигнала.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "data-fetching"
    ]
  },
  {
    "id": 920,
    "type": "theoretical",
    "question": "Как обработка 404 в Pages Router соотносится с not-found в App Router?",
    "options": [
      "Идентичное имя файла и размещение",
      "Ни один не поддерживает кастомизацию",
      "Pages использует pages/404.tsx; App использует границы not-found.tsx сегментов",
      "App требует файл страницы 404.tsx"
    ],
    "correctIndex": 2,
    "explanation": "Соглашение переименовалось вместе с моделью роутера: от файла страницы к всплывающей границе.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "pages-router"
    ]
  },
  {
    "id": 921,
    "type": "theoretical",
    "question": "Какой инструмент рекомендует руководство по тестированию Next.js для сквозных сценариев в браузере?",
    "options": [
      "Только Jest в jsdom",
      "Только снимковые тесты",
      "Playwright, который управляет настоящим браузером и работает с приложением",
      "curl в модульном тесте"
    ],
    "correctIndex": 2,
    "explanation": "Настоящие браузеры проверяют маршрутизацию, гидратацию и поведение сети, которые jsdom воспроизводит плохо.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 922,
    "type": "theoretical",
    "question": "Какая среда подходит для модульных тестов и тестов компонентов Next.js?",
    "options": [
      "Продакшен-кластер браузеров",
      "Только устройства Playwright",
      "Статический файловый сервер",
      "Jest или Vitest с jsdom для клиентского кода, зависящего от DOM"
    ],
    "correctIndex": 3,
    "explanation": "Быстрые тесты с имитацией DOM покрывают логику компонентов, а проверку в настоящем браузере оставляют сквозным тестам.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 923,
    "type": "theoretical",
    "question": "Почему интеграционный тест Route Handler стоит запускать в среде Node?",
    "options": [
      "Node соответствует серверной среде выполнения, например API fetch и headers",
      "Обработчикам нужен браузерный DOM",
      "Vitest всегда требует jsdom",
      "Обработчики рендерят React"
    ],
    "correctIndex": 0,
    "explanation": "Совпадение со средой выполнения избавляет от необходимости подменять заглушками именно те API, которые проверяются.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "route-handlers"
    ]
  },
  {
    "id": 924,
    "type": "theoretical",
    "question": "Что нужно замокать, чтобы модульно протестировать компонент, использующий хуки next/navigation?",
    "options": [
      "Историю браузера вручную",
      "Хуки модуля next/navigation, например usePathname",
      "Серверную базу данных",
      "Устройства Playwright"
    ],
    "correctIndex": 1,
    "explanation": "Хуки читают контекст маршрутизатора, которого нет при изолированном рендере, поэтому тесты подменяют модуль заглушкой.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "navigating"
    ]
  },
  {
    "id": 925,
    "type": "theoretical",
    "question": "Почему асинхронные серверные компоненты бывает неудобно тестировать обычными тестами компонентов?",
    "options": [
      "Они не умеют рендерить текст",
      "Библиотеки тестирования запрещают асинхронность",
      "Они выполняют серверный код получения данных и контекст фреймворка, которых нет в jsdom",
      "React требует Playwright"
    ],
    "correctIndex": 2,
    "explanation": "Серверные компоненты подразумевают среду выполнения Next, поэтому многие случаи уходят в интеграционные тесты или сквозные тесты.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "server-components"
    ]
  },
  {
    "id": 926,
    "type": "theoretical",
    "question": "Что автоматизирует конфигурация webServer в Playwright?",
    "options": [
      "Проверку типов",
      "Оптимизацию изображений",
      "Исключительно миграции базы данных",
      "Запуск сервера приложения перед тестами и его повторное использование локально"
    ],
    "correctIndex": 3,
    "explanation": "Управление жизненным циклом делает наборы тестов изолированными и избавляет от ручного присмотра за сервером в CI.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 927,
    "type": "theoretical",
    "question": "Почему для наборов сквозных тестов лучше build и start, а не dev?",
    "options": [
      "Продакшен-режим соответствует реальному кэшированию, рендерингу и строгости при развёртывании",
      "Dev-серверы не умеют отдавать страницы",
      "Playwright поддерживает только продакшен",
      "Dev-режим отключает JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Различия между dev и prod могут скрывать или создавать ложные сбои, поэтому сквозные тесты должны повторять условия развёртывания.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 928,
    "type": "theoretical",
    "question": "Как изолировать тестовые данные между сквозными сценариями?",
    "options": [
      "Делить один изменяемый аккаунт между параллельными тестами",
      "Засевать свежие фикстуры или сбрасывать состояние для каждого теста или воркера",
      "Использовать продакшен-данные только для чтения",
      "Отключить все проверки данных"
    ],
    "correctIndex": 1,
    "explanation": "Общее изменяемое состояние порождает нестабильные тесты, зависящие от порядка, и подрывает доверие к набору.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 929,
    "type": "theoretical",
    "question": "Какое место занимает проверка доступности в стратегии тестирования Next.js?",
    "options": [
      "Только ручная проверка",
      "Её вообще нельзя автоматизировать",
      "Тесты компонентов и браузерные тесты с инструментами вроде проверок axe",
      "Только Lighthouse после развёртывания"
    ],
    "correctIndex": 2,
    "explanation": "Автоматические проверки рано ловят целые классы нарушений и дополняют ручную проверку со вспомогательными технологиями.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "performance"
    ]
  },
  {
    "id": 930,
    "type": "theoretical",
    "question": "Что меняет NODE_ENV=test при загрузке переменных в наборах тестов?",
    "options": [
      "Продакшен-файлы всегда выигрывают",
      "Переменные NEXT_PUBLIC_ перестают работать",
      "Тесты выполняются в браузерах",
      "Файлы .env.test участвуют с приоритетом, специфичным для тестов"
    ],
    "correctIndex": 3,
    "explanation": "Специфичные для среды файлы dotenv дают наборам тестов собственный слой конфигурации.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 931,
    "type": "theoretical",
    "question": "Какая цель развёртывания поддерживает весь набор возможностей Next.js?",
    "options": [
      "Любой статический файловый хостинг",
      "Только периферийный кэш CDN",
      "Только браузерное хранилище",
      "Сервер или платформа с поддержкой Node.js, запускающая продакшен-сервер"
    ],
    "correctIndex": 3,
    "explanation": "Server Actions, ISR и динамическим маршрутам нужна среда выполнения, которой не может дать статический хостинг.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 932,
    "type": "theoretical",
    "question": "Что создаёт output: \"standalone\"?",
    "options": [
      "Минимальный трассированный серверный бандл только с нужными файлами и точкой входа server.js",
      "Zip-архив дерева исходников",
      "Только статический HTML",
      "Образ Docker автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Трассировка сокращает артефакт времени выполнения до того, что реально нужно продакшен-серверу.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "next-config"
    ]
  },
  {
    "id": 933,
    "type": "theoretical",
    "question": "Помимо standalone-сборки, какие папки часто нужно копировать в образ контейнера?",
    "options": [
      "Только node_modules",
      ".next/static и public для ресурсов, которые трассированный сервер не включает в бандл",
      "Исходники src/app",
      "Тесты и фикстуры"
    ],
    "correctIndex": 1,
    "explanation": "Трассировка standalone покрывает серверные файлы, а статические ресурсы и файлы public переносятся отдельно.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 934,
    "type": "theoretical",
    "question": "Где должны храниться продакшен-секреты для развёрнутого сервера Node?",
    "options": [
      "Закоммиченный .env.production в репозитории",
      "Переменные NEXT_PUBLIC_",
      "Переменные окружения платформы или менеджер секретов, внедряемый во время выполнения",
      "Внутри ресурсов public"
    ],
    "correctIndex": 2,
    "explanation": "Внедрение во время выполнения держит секреты вне артефактов и позволяет ротировать их без пересборки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 935,
    "type": "theoretical",
    "question": "Когда кастомный сервер оправдан вместо next start?",
    "options": [
      "Всегда, для стандартных развёртываний",
      "Никогда ни при каких обстоятельствах",
      "Только для статических экспортов",
      "При интеграции существующих HTTP-серверов или стеков промежуточного ПО, которые прокси Next не умеет выразить"
    ],
    "correctIndex": 3,
    "explanation": "Кастомные серверы меняют удобства фреймворка на интеграцию с экосистемой в действительно гибридных конфигурациях.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 936,
    "type": "theoretical",
    "question": "Почему хешированные ресурсы _next/static подходят для неизменяемого кэширования?",
    "options": [
      "Имена файлов с хешем содержимого меняются всякий раз, когда меняются байты, поэтому старые URL можно безопасно кэшировать навсегда",
      "Их URL никогда не меняются при изменении содержимого",
      "CDN их игнорируют",
      "Браузеры не умеют кэшировать JS"
    ],
    "correctIndex": 0,
    "explanation": "Неизменяемость безопасна именно потому, что новая сборка выдаёт новые URL для изменившихся чанков.",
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
    "question": "Как настроить приложение, отдаваемое по /portal за прокси?",
    "options": [
      "Вручную переименовав маршруты",
      "С basePath \"/portal\", чтобы ссылки и ресурсы включали префикс",
      "Переместив файлы в папку portal",
      "Прокси сам убирает префиксы без конфигурации"
    ],
    "correctIndex": 1,
    "explanation": "Префикс пути на уровне фреймворка сохраняет согласованность генерируемых URL за прокси, на который смонтировано приложение.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 938,
    "type": "theoretical",
    "question": "Что даёт эндпоинт здоровья балансировщикам нагрузки при развёртывании?",
    "options": [
      "Более быстрые сборки",
      "Оптимизацию изображений",
      "Дешёвый маршрут для проверки готовности без рендеринга тяжёлых страниц",
      "Гарантии автоматического масштабирования"
    ],
    "correctIndex": 2,
    "explanation": "Лёгкие пробы отделяют живость процесса от затрат на полный рендеринг страницы.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "route-handlers"
    ]
  },
  {
    "id": 939,
    "type": "theoretical",
    "question": "Чем приходится жертвовать при output: \"export\" ради статического хостинга?",
    "options": [
      "Самой статической генерацией",
      "Поддержкой TypeScript",
      "Клиентскими компонентами",
      "Серверными возможностями: Route Handlers, регенерацией ISR и Server Actions"
    ],
    "correctIndex": 3,
    "explanation": "Выбор файлового хостинга означает отказ от всех серверных возможностей, работающих во время запроса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "static-generation"
    ]
  },
  {
    "id": 940,
    "type": "theoretical",
    "question": "Почему продакшен-сборки при развёртывании считаются неизменяемыми артефактами?",
    "options": [
      "Чтобы проверенную сборку можно было заново развернуть или точно откатить",
      "Чтобы замедлить откаты",
      "Потому что .next нужно править на лету",
      "Чтобы избежать переменных окружения"
    ],
    "correctIndex": 0,
    "explanation": "Неизменяемость артефакта делает релизы воспроизводимыми, а откат — сменой указателя, а не пересборкой.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 941,
    "type": "theoretical",
    "question": "Как Next.js разделяет доставку JavaScript между маршрутами?",
    "options": [
      "Автоматическое разделение кода по маршрутам отправляет только чанки, нужные странице",
      "Один огромный бандл обслуживает каждый маршрут",
      "Весь код встраивается в HTML",
      "Бандлы скачиваются с CDN по имени"
    ],
    "correctIndex": 0,
    "explanation": "Разделение по маршрутам держит начальную нагрузку пропорциональной посещаемой поверхности.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 942,
    "type": "theoretical",
    "question": "Что даёт next/dynamic для тяжёлого компонента ниже первого экрана?",
    "options": [
      "Он рендерит его на сервере дважды",
      "Он лениво загружает его чанк при необходимости вместо начального бандла",
      "Он убирает из него TypeScript",
      "Он навсегда превращает его в статический HTML"
    ],
    "correctIndex": 1,
    "explanation": "Отложенные чанки меняют более позднюю загрузку на более стройный критический путь.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "client-components"
    ]
  },
  {
    "id": 943,
    "type": "theoretical",
    "question": "Почему перенос виджета с тяжёлыми данными в серверный компонент улучшает производительность клиента?",
    "options": [
      "Серверный код быстрее выполняется в браузерах",
      "Он глобально отключает гидратацию",
      "Его тяжёлые зависимости не попадают в клиентский бандл",
      "Он кэширует в localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Исключение из бандла даёт прямую выгоду в скачивании и разборе для интерактивных страниц.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 944,
    "type": "theoretical",
    "question": "Что измеряют LCP, INP и CLS соответственно?",
    "options": [
      "Тип крупной отрисовки, сетевые пакеты, размер кэша",
      "Конверсия входа, установки, сессии",
      "Количество бандлов, маршруты, шрифты",
      "Время отрисовки крупнейшего контента, отзывчивость на взаимодействие и величину сдвига макета"
    ],
    "correctIndex": 3,
    "explanation": "Эти три метрики соответствуют пользовательскому опыту загрузки, отзывчивости и визуальной стабильности.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 945,
    "type": "theoretical",
    "question": "Что показывает анализ бандла, чего не видно при беглом взгляде на импорты?",
    "options": [
      "Какие реальные зависимости доминируют в отгружаемых байтах после сборки",
      "Учитываются только имена файлов",
      "Время ответа сервера",
      "Размеры куки"
    ],
    "correctIndex": 0,
    "explanation": "Измеренный состав чанков направляет оптимизацию на реальных виновников нагрузки.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 946,
    "type": "theoretical",
    "question": "Зачем изучать серверные логи запросов при оптимизации производительности?",
    "options": [
      "Логи заменяют профилирование",
      "Они выявляют некэшированные вызовы и водопады, замедляющие TTFB",
      "Они важны только в разработке",
      "Запросы никогда не влияют на метрики"
    ],
    "correctIndex": 1,
    "explanation": "Задержка рендеринга часто связана с организацией сетевых запросов, что видно на уровне данных о fetch.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "data-fetching"
    ]
  },
  {
    "id": 947,
    "type": "theoretical",
    "question": "Чем опасно помечать каждое изображение как priority?",
    "options": [
      "Изображения перестают оптимизироваться",
      "Пропадает альтернативный текст",
      "Конкуренция при предзагрузке может обделить реальный LCP-ресурс и критические ресурсы",
      "Маршруты становятся динамическими"
    ],
    "correctIndex": 2,
    "explanation": "Priority — это редкая заявка на раннюю пропускную способность, а не универсальный флаг качества.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 948,
    "type": "theoretical",
    "question": "Какие встроенные преобразования уменьшают продакшен-нагрузку без дополнительных плагинов?",
    "options": [
      "Только CSS",
      "Их не существует",
      "Только ручной gzip в обработчиках",
      "Минификация, сжатие и оптимизация изображений, шрифтов и скриптов от фреймворка"
    ],
    "correctIndex": 3,
    "explanation": "Значения по умолчанию уже охватывают обычные преобразования, поэтому усилия стоит тратить на исключения, которые они упускают.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 949,
    "type": "theoretical",
    "question": "Как optimizePackageImports помогает большим библиотекам иконок или утилит?",
    "options": [
      "Он переписывает импорты из файлов-реэкспортов в прямые пути для более эффективного удаления неиспользуемого кода",
      "Он быстрее скачивает шрифты",
      "Он отключает сборку бандла",
      "Он кэширует маршруты"
    ],
    "correctIndex": 0,
    "explanation": "Накладные расходы файлов-реэкспортов исчезают, когда импорты разрешаются в точно используемые модули.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 950,
    "type": "theoretical",
    "question": "Зачем измерять метрики реальных пользователей помимо лабораторных запусков Lighthouse?",
    "options": [
      "Лабораторные инструменты запрещены",
      "Полевые данные отражают разнообразие устройств, сетей и кэшей, которое упускает лаборатория",
      "Метрики различаются только из-за шрифта",
      "Реальные пользователи всегда соответствуют профилям с ограничением скорости"
    ],
    "correctIndex": 1,
    "explanation": "Продакшен-телеметрия проверяет, сохраняются ли лабораторные улучшения в реальных условиях.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "Задание CI выполняет эту точную последовательность для свежего клона. Что должно произойти, прежде чем сервер сможет отвечать на запросы?\n\n```\nnpm ci\nnpm run build\nnpm run start\n```",
    "options": [
      "Больше ничего; start также выполняет сборку",
      "Сборка создаёт вывод в .next, который затем отдаёт start",
      "Нужно снова запустить генератор create-next-app",
      "Скрипт start компилирует TypeScript по требованию"
    ],
    "correctIndex": 1,
    "explanation": "next start обслуживает итоговую сборку, поэтому зависит от вывода предыдущего шага next build.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "Разработчик запускает `npx create-next-app@latest billing --typescript` в пустой папке. Что появится такого, чего не создал бы обычный каркас на JavaScript?",
    "options": [
      "Маршрутизатор только с pages и без папки app",
      "Схема базы данных для billing",
      "Файл tsconfig.json и стартовые файлы, рассчитанные на TypeScript",
      "Скомпилированный вывод сборки в .next"
    ],
    "correctIndex": 2,
    "explanation": "Этот флаг переводит шаблон на TypeScript, поэтому проект содержит конфигурацию и типизированные входные файлы, нужные для компиляции модулей .ts и .tsx.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "typescript"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "На новом ноутбуке `npx next --version` выводит версию, хотя в проекте зависимость next не установлена. Что сообщает команде напечатанная версия?",
    "options": [
      "Она доказывает, что зависимости проекта установлены",
      "Она считывается из package.json",
      "Она гарантирует, что npm ci пройдёт",
      "Она может браться из загруженного пакета и ничего не говорит об этом проекте"
    ],
    "correctIndex": 3,
    "explanation": "npx умеет скачивать и запускать пакет на лету, поэтому его вывод не подтверждает, что сам проект объявляет и устанавливает next.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Проект содержит только `app/page.tsx`, возвращающий \"Storefront\", и не имеет папки pages. После `npm run build` какой URL отдаёт этот заголовок в продакшене?",
    "options": [
      "/",
      "/page",
      "/app",
      "Никакой URL, пока не добавлен файл маршрутизатора"
    ],
    "correctIndex": 0,
    "explanation": "Корневой page.tsx в каталоге app определяет корневой сегмент, поэтому он отдаётся по корневому пути сайта.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "app-router"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "Разработчик запускает `npm run dev`, видит, что порт 3000 уже занят старым предпросмотром, и Next.js предлагает другой порт. Что верно для новой сессии?",
    "options": [
      "Она завершается ошибкой, потому что может существовать только один сервер разработки",
      "Она обслуживает тот же код на только что выбранном порту",
      "Она сливается со старым процессом предпросмотра",
      "Она молча перенаправляет трафик на порт 3000"
    ],
    "correctIndex": 1,
    "explanation": "Каждый процесс разработки занимает собственный порт и следит за своими файлами, поэтому новый экземпляр доступен по порту, напечатанному при запуске.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "Обычный проект Vite + React импортирует `Link` из \"next/link\", не установив Next.js. Что произойдёт при запуске сервера разработки?",
    "options": [
      "Компоненты Next.js работают в любом сборщике React",
      "Vite автоматически скачивает Next.js",
      "Разрешение модулей завершится ошибкой, потому что next/link не установлен",
      "Импорт игнорируется и отрисовывается как span"
    ],
    "correctIndex": 2,
    "explanation": "next/link поставляется внутри пакета next, поэтому для его импорта нужна эта зависимость, а не отдельный компонент React.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "linking"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "При запуске `npx create-next-app@latest shop` в папке, где уже есть свой package.json, появляется запрос на подтверждение. Почему генератор приостанавливается?",
    "options": [
      "Чтобы спросить, на каком хостинге разворачивать",
      "Чтобы выбрать драйвер базы данных",
      "Потому что сначала нужно включить телеметрию",
      "Потому что перезапись существующих файлов проекта может уничтожить работу"
    ],
    "correctIndex": 3,
    "explanation": "Генератор проверяет конфликты и спрашивает перед слиянием, предотвращая случайную потерю существующего проекта.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "Контейнер, размещённый самостоятельно, запускает приложение с `\"start\": \"next start\"`, а платформа подставляет PORT=8080. Как поправить скрипт start, чтобы он слушал этот порт?\n\n```\n{ \"scripts\": { \"start\": \"next start -p 8080\" } }\n```",
    "options": [
      "Флаг -p задаёт порт сервера в продакшене равным 8080",
      "next start игнорирует порты и всегда использует 3000",
      "Переменную PORT нужно записать в next.config.js",
      "Менять скрипт не нужно, потому что 8080 используется по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Опция -p привязывает сервер к порту, назначенному платформой, чтобы внешний трафик доходил до процесса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "Коллега клонирует репозиторий и сразу запускает `npm run start`, не выполнив сборку. Сервер отказывается отдавать страницы. Какого условия не хватает?",
    "options": [
      "Файла .env.production",
      "Успешного `next build`, создающего каталог .next",
      "Повторного запуска create-next-app",
      "Установки глобального бинарника next"
    ],
    "correctIndex": 1,
    "explanation": "next start ожидает скомпилированный результат сборки, которого в свежем клоне нет, пока не выполнится next build.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/installation",
    "topics": [
      "next-intro",
      "deployment"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "Команда генерации добавляет `--app`, но созданное дерево всё равно содержит папку `pages` только с маршрутами `api`. Что означает такая структура?",
    "options": [
      "Генерация не удалась",
      "Файлы Pages всегда переопределяют App Router",
      "Страницы App Router первичны, а pages/api сохраняет устаревшие эндпоинты API",
      "Оба маршрутизатора активно отрисовывают одну и ту же домашнюю страницу"
    ],
    "correctIndex": 2,
    "explanation": "Приложение может содержать маршруты API Pages Router во время миграции, пока отрисовка страниц живёт в каталоге app, потому что маршрутизаторы отвечают за разные виды файлов.",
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
    "question": "Есть такое дерево: app/dashboard/page.tsx и app/dashboard/components/Chart.tsx. На какой URL отвечает сам Chart.tsx?\n\n```\napp/dashboard/components/Chart.tsx  \"export default function Chart() { return <p>Chart</p>; }\"\n```",
    "options": [
      "/dashboard/components",
      "/chart",
      "Ни на какой; в нём нет файла page, и он только импортируется",
      "/dashboard/chart"
    ],
    "correctIndex": 2,
    "explanation": "Без страницы page в этой папке компонент остаётся сопутствующим кодом, доступным через импорт, а не через адресную строку.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "Разработчик добавляет app/_internal/page.tsx, ожидая увидеть его по адресу /internal. Какой URL обслуживает фреймворк для этого файла?",
    "options": [
      "/_internal",
      "/internal",
      "/internal/page",
      "Никакой, потому что папки с подчёркиванием исключены из маршрутизации"
    ],
    "correctIndex": 3,
    "explanation": "Префикс подчёркивания исключает папку из маршрутизации, поэтому файл page внутри неё никогда не сопоставляется как публичный маршрут.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Даны src/app/page.tsx, src/components/Nav.tsx и src/lib/format.ts. Какой файл создаёт маршрут домашней страницы?",
    "options": [
      "src/app/page.tsx",
      "src/components/Nav.tsx",
      "src/lib/format.ts",
      "Все три файла вместе"
    ],
    "correctIndex": 0,
    "explanation": "Только файл page в корневом сегменте app определяет маршрут; остальные модули импортируются как строительные блоки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "В проекте есть src/app/manifest.ts, экспортирующий имя и иконки. Что посетитель сайта предсказуемо увидит?",
    "options": [
      "robots.txt, блокирующий всех краулеров",
      "Связанный манифест веб-приложения, сгенерированный из этого файла-соглашения",
      "Регистрацию сервис-воркера",
      "Ничего, потому что манифесты должны лежать в public"
    ],
    "correctIndex": 1,
    "explanation": "Соглашение manifest формирует ответ с манифестом и добавляет его тег link, поэтому не нужен ни ручной файл в public, ни запись в head.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "app/blog/opengraph-image.tsx отрисовывает изображение-карточку. Какой URL отдаёт сгенерированное социальное изображение для страницы блога?",
    "options": [
      "/blog/opengraph-image.png всегда",
      "/opengraph-image",
      "URL, построенный по соглашению сегмента opengraph-image",
      "URL страницы сегмента с ?og=1"
    ],
    "correctIndex": 2,
    "explanation": "Соглашение генерирует изображение для своего сегмента, а метатеги ссылаются на него, поэтому при публикации ссылки открывается сгенерированный ресурс.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "metadata"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "Проект с каталогом src кладёт proxy.ts внутрь src/app. Запросы показывают, что логика прокси не выполняется. В чём ошибка?",
    "options": [
      "proxy.ts должен экспортировать компонент по умолчанию",
      "Прокси также должен лежать в public",
      "Перед запуском любого прокси нужны сопоставители",
      "Он должен лежать в корне src рядом с app, а не внутри сегмента маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Поиск ищет прокси в корне проекта или src, поэтому копия, зарытая в сегменте, игнорируется.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "middleware"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "В странице используется такой импорт:\n\n```\n\nimport hero from \"../assets/hero.png\"\n\n```\n\nГде находится hero.png по сравнению с файлом в public?",
    "options": [
      "Лежит в дереве исходников, обрабатывается и импортируется как ресурс модуля",
      "В public, отдаётся по /hero.png",
      "На удалённом CDN, настроенном в next.config.js",
      "Внутри .next после первого запроса"
    ],
    "correctIndex": 0,
    "explanation": "Импортированные ресурсы проходят через сборщик, который может выдавать файлы с хэшем и определять размеры вместо отдачи по фиксированному пути.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "images"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "Падение корневого макета всё равно должно показывать запасной интерфейс. Какое расположение добавленного файла может его перехватить, учитывая, что он отрисовывает собственные html и body?\n\n```\napp/global-error.tsx\n```",
    "options": [
      "public/global-error.html",
      "app/global-error.tsx в корневом сегменте",
      "app/dashboard/global-error.tsx",
      "src/global-error.tsx вне app"
    ],
    "correctIndex": 1,
    "explanation": "Только глобальный файл ошибки в корне app заменяет падающий корневой макет, поэтому он и предоставляет собственные теги документа.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "error-handling"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "Какой из этих файлов создаёт маршрутизируемый URL в этом дереве?\n\n```\napp/reports/route.ts\napp/reports/ExportButton.tsx\napp/reports/page.tsx\napp/reports/format.ts\n```",
    "options": [
      "ExportButton.tsx и format.ts",
      "Только route.ts",
      "page.tsx и route.ts, но правила конфликта сегментов делают эту пару несовместимой",
      "Ни один из них"
    ],
    "correctIndex": 2,
    "explanation": "page и route - это соглашения, создающие маршрут, и держать оба в одном сегменте недопустимо, а компонент и вспомогательный модуль лишь импортируются.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure",
      "routing"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "Разработчик переносит папку app из корня в src (`src/app`) и удаляет старую пустую папку app. Что изменится для существующих маршрутов?",
    "options": [
      "Каждый URL получает префикс /src",
      "Все файлы page нужно переписать",
      "Папка public должна переехать в src",
      "Ничего; фреймворк распознаёт src/app как тот же корень маршрутизатора"
    ],
    "correctIndex": 3,
    "explanation": "Next.js проверяет оба места на наличие каталога app, и выбранный корень всё равно не является сегментом URL.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/project-structure",
    "topics": [
      "project-structure"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Для /account/settings что и в каком порядке оборачивает заголовок страницы?\n\n```\napp/layout.tsx        renders <div>Root {children}</div>\napp/account/layout.tsx renders <div>Account {children}</div>\napp/account/settings/page.tsx renders <h1>Settings</h1>\n```",
    "options": [
      "Root внутри Account внутри Settings",
      "Только Account, потому что вложенные макеты заменяют родителей",
      "Только Settings; макеты находятся рядом со страницами",
      "Settings внутри Account внутри Root"
    ],
    "correctIndex": 3,
    "explanation": "Макеты вкладываются от корня к листу, поэтому каждый родитель оборачивает отрисованных потомков сегмента под ним.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "layouts"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "Счётчик живёт в листовом компоненте страницы. Пользователь увеличивает его, затем мягко переходит на соседнюю страницу и возвращается через историю браузера. Какое значение увидит пользователь при возврате?",
    "options": [
      "Свежее монтирование, потому что уход со страницы размонтирует её",
      "Увеличенное значение, потому что страницы хранят состояние в истории",
      "Ошибку, потому что возврат назад отключён",
      "Значение из общего счётчика макета"
    ],
    "correctIndex": 0,
    "explanation": "Страницы размонтируются при уходе из своего сегмента, в отличие от общих макетов, поэтому состояние листового компонента сбрасывается при переходе.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "navigating"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "Две группы верхнего уровня определяют по корневому макету, одна из них - с маркетинговой шапкой. При посещении /pricing показывается маркетинговая оболочка. Какая структура это объясняет?",
    "options": [
      "app/pricing/layout.tsx выступает вторым корневым макетом",
      "app/(site)/layout.tsx предоставляет корневой макет для сегмента pricing",
      "Маркетинговый макет импортируется страницей",
      "Алфавитный порядок выбрал макет с шапкой"
    ],
    "correctIndex": 1,
    "explanation": "Группы маршрутов делят пространство URL, поэтому группа, содержащая pricing, предоставляет собственный корневой макет и оболочку.",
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
    "question": "При переходе на медленную страницу /reports URL назначения обновляется сразу, и появляется скелетон из reports/loading.tsx. Что осталось на экране?",
    "options": [
      "Вся старая страница замерла без перехода",
      "Старая страница была заменена пустым документом",
      "Общие макеты оставались интерактивными, пока новый сегмент передавался потоком",
      "Обновилась только оболочка браузера"
    ],
    "correctIndex": 2,
    "explanation": "Мгновенные состояния загрузки вместе с частичной отрисовкой сохраняют общий интерфейс смонтированным, поэтому отклик мгновенный, хотя листовой сегмент ещё не готов.",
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
    "question": "app/billing/page.tsx выбрасывает ошибку при отрисовке, а рядом есть app/billing/error.tsx. Что увидит посетитель и что останется рабочим?",
    "options": [
      "Глобальную страницу not-found; навигация перестаёт работать",
      "Пустую страницу, потому что ошибки выходят за пределы сегментов",
      "Маркетинговую домашнюю страницу",
      "Интерфейс ошибки billing вместо этого сегмента, пока внешние макеты продолжают отрисовываться"
    ],
    "correctIndex": 3,
    "explanation": "Граница ошибок, ограниченная сегментом, заменяет только это поддерево, поэтому окружающие макеты и несвязанные маршруты остаются доступными.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "error-handling"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "Запрос попадает в app/api/stock/route.ts, экспортирующий GET. Какое поведение отличает его от страницы с такой же структурой папок?",
    "options": [
      "Он возвращает HTTP-ответ напрямую, без обёртки в макет",
      "Он отрисовывает JSX в корневой макет",
      "Его должен импортировать клиентский компонент",
      "Он может отвечать только на переходы браузера"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики маршрутов полностью обходят отрисовку страниц, возвращая такие ответы, как JSON, напрямую вызывающему.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "route-handlers"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "Асинхронный дочерний серверный компонент внутри app/profile/page.tsx ожидает медленный запрос, пока шапка страницы статична. Что отправляется первым, если вокруг дочернего компонента есть граница Suspense?",
    "options": [
      "Ничего, пока запрос не завершится",
      "Шапка и запасной вариант, затем профиль, когда он готов",
      "Страница ошибки для всего маршрута",
      "Дочерний компонент без шапки"
    ],
    "correctIndex": 1,
    "explanation": "Потоковая передача сразу отправляет оболочку и позже подменяет приостановленный участок, поэтому расположение границы имеет значение.",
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
    "question": "Для /teams/alpha/members/7 какие params получает эта страница?\n\n```\napp/teams/[team]/members/[member]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.team}-{p.member}</p>;\n}\n```",
    "options": [
      "{ slug: \"alpha/members/7\" }",
      "{ team: \"members\", member: \"7\" }",
      "{ team: \"alpha\", member: \"7\" }",
      "{ id: \"7\" }"
    ],
    "correctIndex": 2,
    "explanation": "Каждая папка в квадратных скобках захватывает свой сегмент по имени, поэтому вложенные динамические сегменты приходят как отдельные свойства params.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "dynamic-routes"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "Мягкий переход из /feed открывает /feed/photo/9 как модальное окно через перехватывающую папку, затем пользователь жёстко обновляет страницу. Что изменится?",
    "options": [
      "Модальное окно остаётся, потому что URL не изменился",
      "Лента исчезает и показывается 404",
      "Маршрутизация откатывается к Pages Router",
      "По /feed/photo/9 отрисовывается полная страница фото вместо оверлея"
    ],
    "correctIndex": 3,
    "explanation": "Перехват зависит от контекста мягкого перехода; при жёсткой загрузке напрямую разрешается канонический маршрут.",
    "docUrl": "https://nextjs.org/docs/app",
    "topics": [
      "app-router",
      "intercepting-routes"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "app/docs/layout.tsx - клиентский компонент, использующий useState для боковой панели и оборачивающий app/docs/a/page.tsx. Что переход из /docs/a в /docs/b делает с состоянием боковой панели?",
    "options": [
      "Сохраняет его, потому что общий макет остаётся смонтированным",
      "Сбрасывает его, потому что макеты перемонтируются для каждой дочерней страницы",
      "Выбрасывает ошибку, потому что клиентское состояние запрещено в макетах",
      "Копирует его в новый компонент страницы"
    ],
    "correctIndex": 0,
    "explanation": "Общие макеты сохраняются при переходах между дочерними страницами, поэтому интерактивная обвязка и должна быть там, а не в листовых страницах.",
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
    "question": "При заходе на /posts/42 что рендерит этот компонент при первом проходе на клиенте?\n\n```\nimport { useRouter } from \"next/router\";\nexport default function Post() {\n  const router = useRouter();\n  if (router.isFallback) return <p>Loading…</p>;\n  return <p>Post {router.query.slug}</p>;\n}\n```",
    "options": [
      "Текст заглушки, пока router.query ещё не заполнен для страницы-заглушки",
      "Post 42 сразу во всех случаях",
      "Страницу 404, потому что query пуст",
      "undefined от сервера каждый раз"
    ],
    "correctIndex": 0,
    "explanation": "При рендеринге заглушки параметры маршрута намеренно отсутствуют, поэтому проверка isFallback даёт интерфейсу определённую ветку загрузки.",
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
    "question": "getStaticPaths возвращает fallback: true и предварительно рендерит только slug \"shoes\". Что получает первый запрос к /products/hats?",
    "options": [
      "Немедленный 404, потому что hats не был перечислен",
      "Оболочку-заглушку, затем сгенерированную страницу, когда props будут готовы",
      "Редирект на /products/shoes",
      "Страницу shoes по URL hats"
    ],
    "correctIndex": 1,
    "explanation": "fallback true мгновенно отдаёт состояние заглушки и генерирует недостающую страницу по требованию для последующих запросов.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "Этот метод получения данных выполняется для slug \"gone\":\n\n```\nexport async function getStaticProps({ params }) {\n  const item = await db.find(params.slug);\n  if (!item) return { notFound: true };\n  return { props: { item } };\n}\n```\n\nЧто выдаёт /gone?",
    "options": [
      "Страницу с item undefined",
      "Редирект на главную страницу",
      "Пользовательскую страницу 404 со статусом 404",
      "Только ошибку сборки"
    ],
    "correctIndex": 2,
    "explanation": "Возврат notFound из метода получения данных включает соглашение о 404 вместо рендеринга страницы с отсутствующими props.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "not-found"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "Реализация getServerSideProps возвращает редирект на /login, когда нет куки сессии. Что получает неаутентифицированный запрос?",
    "options": [
      "Страницу, отрендеренную с пустыми props",
      "Навигацию Link на клиенте после гидратации",
      "Ответ 200 с предупреждающим баннером",
      "Ответ-редирект до того, как отрендерится хоть какой-то HTML страницы"
    ],
    "correctIndex": 3,
    "explanation": "Серверные методы получения данных могут прерваться с указанием цели редиректа, поэтому защищённые страницы никогда не отправляют свой HTML анонимным посетителям.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "redirects-rewrites"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "В _app компонент разворачивает pageProps на Component. Откуда пришёл заголовок, полученный через getStaticProps?",
    "options": [
      "Из результата метода получения данных, через pageProps, в компонент страницы",
      "Из глобальной переменной window, установленной роутером",
      "Из строки запроса URL",
      "Из пользовательских свойств CSS"
    ],
    "correctIndex": 0,
    "explanation": "Методы получения данных возвращают props, которые пересылает _app, и это та проводка, что доставляет полученные на сервере значения на отрендеренную страницу.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "data-fetching"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "pages/api/users/[id].ts читает какое значение для GET /api/users/7?\n\n```\nexport default function handler(req, res) {\n  res.status(200).json({ id: req.query.id });\n}\n```",
    "options": [
      "undefined, потому что у маршрутов API нет параметров",
      "\"7\", из динамического сегмента, объединённого с req.query",
      "Полный путь \"/api/users/7\"",
      "Число 7, разобранное из URL"
    ],
    "correctIndex": 1,
    "explanation": "В маршруте API динамические сегменты имени файла попадают в req.query как строки вместе с настоящими параметрами запроса.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "api-routes"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "Проект с Pages Router добавляет pages/404.tsx со ссылкой на главную. Какие запросы его рендерят?",
    "options": [
      "Каждую страницу, компонент которой выбрасывает исключение",
      "Только маршруты API с неправильными методами",
      "Только URL, не совпадающие ни с одним маршрутом страницы",
      "Все переходы, включая валидные страницы"
    ],
    "correctIndex": 2,
    "explanation": "Страница 404 зарезервирована для путей без совпадений и отличается от обработки ошибок для страниц, которые действительно совпали.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "not-found"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Компонент в Pages Router подписывается на routeChangeStart, чтобы показать индикатор прогресса. Когда срабатывает обработчик?",
    "options": [
      "Только после того, как новая страница завершит гидратацию",
      "Во время сборки для каждой статической страницы",
      "Никогда; события роутера есть только в App Router",
      "Когда начинается переход на клиенте, до рендеринга пункта назначения"
    ],
    "correctIndex": 3,
    "explanation": "События роутера оборачивают жизненный цикл навигации в Pages Router, поэтому загрузчики срабатывают до того, как содержимое пункта назначения заменит текущую страницу.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "navigating"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "Этот Link использует объект href на странице Pages Router. Какой URL получается?\n\n```\nimport Link from \"next/link\";\n<Link href={{ pathname: \"/blog/[slug]\", query: { slug: \"hello\" } }}>Read</Link>\n```",
    "options": [
      "/blog/hello",
      "/blog/[slug]?slug=hello",
      "/hello",
      "/blog?slug=hello"
    ],
    "correctIndex": 0,
    "explanation": "Значения query заполняют сегменты в квадратных скобках в шаблоне pathname, давая конкретный URL блога.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "linking"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "getStaticPaths использует fallback: \"blocking\" для /guides/intro, который не был предварительно отрендерен. Что видит первый посетитель?",
    "options": [
      "Интерфейс загрузки заглушки, затем подмену на клиенте",
      "Ожидание, пока страница генерируется, затем готовую страницу в том же ответе",
      "Мгновенный 404 навсегда",
      "Редирект на индексную страницу руководств"
    ],
    "correctIndex": 1,
    "explanation": "Блокирующий режим заглушки удерживает ответ до завершения генерации, обменивая задержку первого визита на то, что заглушка никогда не показывается.",
    "docUrl": "https://nextjs.org/docs/pages",
    "topics": [
      "pages-router",
      "static-generation"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "Пока работает `next start`, разработчик меняет poweredByHeader на false и перезагружает. Что должно произойти, чтобы изменение проявилось?",
    "options": [
      "Ничего; продакшен читает конфигурацию на каждый запрос",
      "Перезапустить продакшен-сервер, чтобы он перезагрузил конфигурацию",
      "Пересобрать каждый компонент страницы",
      "Очистить только кэш браузера"
    ],
    "correctIndex": 1,
    "explanation": "Запущенный сервер загрузил конфигурацию при старте, поэтому новое значение подхватит только перезапуск.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "Эта функция конфигурации выполняется с BASE_PATH=/portal в оболочке. Какой базовый путь использует сервер?\n\n```\nmodule.exports = async () => {\n  return { basePath: process.env.BASE_PATH || \"\" };\n};\n```",
    "options": [
      "Пустой базовый путь, потому что переменные окружения недоступны",
      "Буквально process.env.BASE_PATH",
      "/portal, прочитанный из окружения сервера при загрузке",
      "/undefined"
    ],
    "correctIndex": 2,
    "explanation": "Асинхронная конфигурация выполняется в Node.js и читает окружение перед возвратом параметров, поэтому сервер принимает /portal.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "environment-variables"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "Файл конфигурации содержит синтаксическую ошибку из-за лишней запятой. `next build` останавливается. Где происходит сбой?",
    "options": [
      "В браузерном бандле",
      "Только при первом переходе на клиенте",
      "В оптимизации изображений",
      "На этапе загрузки конфигурации, до начала компиляции"
    ],
    "correctIndex": 3,
    "explanation": "Next.js сначала вычисляет модуль конфигурации, поэтому ошибки разбора немедленно прерывают команду.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "Если distDir равен \"build-output\", куда `next build` пишет сгенерированные файлы?",
    "options": [
      "В build-output вместо папки .next по умолчанию",
      "В .next, без изменений",
      "В public/build-output для раздачи",
      "В dist по соглашению из названия параметра"
    ],
    "correctIndex": 0,
    "explanation": "distDir переносит артефакты сборки, и после этого скрипты развёртывания должны искать в переименованной папке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "deployment"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "Проект задаёт pageExtensions как [\"tsx\", \"mdx\"] и добавляет app/guide/page.mdx. Что становится доступным по маршруту?",
    "options": [
      "Ничего, потому что MDX не является страницей",
      "MDX-файл как страница /guide, поскольку его расширение теперь распознаётся",
      "Только файлы с .tsx независимо от настройки",
      "Маршрут по адресу /guide/page.mdx"
    ],
    "correctIndex": 1,
    "explanation": "Роутер ищет настроенные расширения, поэтому регистрация mdx превращает файл контента в страницу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "routing"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "compress: false задан за CDN, который уже сжимает ответы через gzip. Что меняется?",
    "options": [
      "JavaScript больше не минифицируется",
      "Изображения перестают оптимизироваться",
      "Next.js перестаёт сжимать gzip, потому что сжатием занимается прокси",
      "Страницы становятся динамическими"
    ],
    "correctIndex": 2,
    "explanation": "Параметр отключает только сжатие ответов в Next.js, избегая двойной работы, когда CDN уже сжимает.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "performance"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "headers() возвращает запись Cache-Control для /api/version. Что получает GET-запрос по этому пути?",
    "options": [
      "Редирект на /api/version с заголовком",
      "Только заголовок и никакого тела",
      "Заголовок только в режиме разработки",
      "Настроенный заголовок ответа вместе с телом от обработчика"
    ],
    "correctIndex": 3,
    "explanation": "Настроенные заголовки прикрепляются к подходящим ответам до того, как они дойдут до клиента, дополняя то, что возвращает обработчик.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "headers"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "Функция конфигурации проверяет\n\n```\nphase === PHASE_DEVELOPMENT_SERVER\n```\n\nи возвращает перезапись на локальный API. В продакшене тот же URL разрешается иначе, потому что:",
    "options": [
      "В фазе продакшена такая перезапись не возвращается, поэтому работает обычная маршрутизация",
      "Перезаписи игнорируются вне разработки",
      "Константа фазы всегда указывает на разработку",
      "Перезаписи не могут читать значения окружения"
    ],
    "correctIndex": 0,
    "explanation": "Ветвление по фазе делает конфигурацию зависимой от окружения, поэтому правило только для разработки просто отсутствует в конфигурации продакшена.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration",
      "redirects-rewrites"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "В next.config.js включён экспериментальный флаг, и команда обновляет Next.js. Какое ожидание самое безопасное?",
    "options": [
      "Форма флагов никогда не меняется между версиями",
      "Флаг могут переименовать или удалить, поэтому его использование нужно перепроверить",
      "Экспериментальные ключи фиксируются файлом блокировки зависимостей",
      "Обновления автоматически переписывают файлы конфигурации"
    ],
    "correctIndex": 1,
    "explanation": "Экспериментальные параметры не дают гарантий стабильности, поэтому обновления могут их изменить, и конфигурацию нужно проверять.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "Ответ всё ещё содержит X-Powered-By: Next.js после установки poweredByHeader: false в свежей сборке для продакшена. Какова вероятная причина?",
    "options": [
      "Параметр влияет только на Pages Router",
      "Заголовок добавляет браузер",
      "Старый процесс сервера всё ещё работает со старой конфигурацией",
      "powerByHeader написано с ошибкой в имени параметра, которое использовала команда"
    ],
    "correctIndex": 2,
    "explanation": "Серверы в продакшене кэшируют конфигурацию при запуске, поэтому устаревший процесс продолжает отдавать заголовок до перезапуска.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config",
    "topics": [
      "configuration"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "Если images.formats ограничен [\"image/webp\"], что оптимизатор может вернуть для исходника JPEG?\n\n```\nmodule.exports = { images: { formats: [\"image/webp\"] } };\n```",
    "options": [
      "Только исходный JPEG без изменений",
      "Вариант AVIF, потому что он меньше",
      "Вариант WebP, согласованный для запроса",
      "Ошибку сборки из-за неподдерживаемого формата"
    ],
    "correctIndex": 2,
    "explanation": "Список formats ограничивает то, что оптимизатор может выдать, поэтому поддерживающим клиентам предлагается только вывод WebP.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "deviceSizes урезан до [390, 768, 1200], но макет отображает баннер шириной 1600px. В чём цена?",
    "options": [
      "Изображения никогда не генерируются",
      "Баннер становится клиентским компонентом",
      "Сборка падает из-за несовпадающих размеров",
      "Самый широкий вариант может быть растянут или окажется слишком мелким для больших экранов"
    ],
    "correctIndex": 3,
    "explanation": "Адаптивные варианты берутся из настроенных размеров, поэтому удаление крупных контрольных точек лишает широкие макеты подходящего варианта.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "images"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Конвейер задаёт eslint.ignoreDuringBuilds: true, и файл с множеством предупреждений попадает в развёртывание. Чем пожертвовала команда?",
    "options": [
      "Обратной связью линтера во время сборки, перенесённой в отдельный шаг CI",
      "Проверкой типов во время сборки",
      "Статической генерацией",
      "Оптимизацией изображений"
    ],
    "correctIndex": 0,
    "explanation": "Игнорирование ESLint при сборке ускоряет развёртывание, только если линтинг всё ещё выполняется где-то ещё; иначе проблемы уходят в свет незамеченными.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "```\nenv: { API_URL: \"https://config.example.com\" }\n```\n\nзадан, а .env.local определяет тот же ключ иначе. Какое значение видит клиентский код в бандле?",
    "options": [
      "Значение из .env.local, потому что файлы всегда выигрывают",
      "Значение env из конфигурации, встроенное во время сборки",
      "Ни то ни другое; ключи env требуют префикса NEXT_PUBLIC_",
      "Поиск во время выполнения при каждом запросе"
    ],
    "correctIndex": 1,
    "explanation": "Параметр env подставляет значения во время компиляции, поэтому клиентские бандлы видят значение из конфигурации, вшитое при сборке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "environment-variables"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "reactStrictMode включён, и эффект в режиме разработки логируется дважды при каждом монтировании. В продакшене тот же эффект логируется один раз. Почему?",
    "options": [
      "Продакшен кэширует эффекты",
      "Эффект был дедуплицирован кэшем React",
      "Двойной вызов — это поведение Strict Mode, свойственное только разработке",
      "Логирование отключено в сборках для продакшена"
    ],
    "correctIndex": 2,
    "explanation": "Strict Mode повторяет эффекты, чтобы выявлять ошибки очистки в разработке, тогда как продакшен монтирует компоненты обычным образом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "client-components"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "productionBrowserSourceMaps: true развёрнут для конечных пользователей. Какую дополнительную нагрузку получают браузеры?",
    "options": [
      "Более крупные HTML-документы",
      "Дополнительные варианты изображений",
      "Дублирующиеся CSS-фреймворки",
      "Файлы карт исходного кода, сопоставляющие минифицированные бандлы с исходным кодом"
    ],
    "correctIndex": 3,
    "explanation": "Карты для браузера поставляются вместе с бандлами, чтобы DevTools мог восстановить исходный код, что увеличивает общий объём загрузки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "performance"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "assetPrefix указывает на https://cdn.example.com/_next, а basePath остаётся незаданным. При заходе на /docs откуда раздаются ресурсы?",
    "options": [
      "https://cdn.example.com/_next/... потому что ресурсы используют префикс",
      "/_next/... потому что ресурсами управляет basePath",
      "https://cdn.example.com/docs/...",
      "Из папки public на сервере приложения"
    ],
    "correctIndex": 0,
    "explanation": "assetPrefix переносит статические ресурсы сборки независимо, поэтому CDN раздаёт чанки, пока URL страницы остаётся /docs.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "skipTrailingSlashRedirect: true сочетается с trailingSlash: true за прокси. Что пропускается?",
    "options": [
      "Все редиректы в приложении",
      "Редирект фреймворка, который добавляет завершающую косую черту",
      "Генерация статического экспорта",
      "Завершающие косые черты в URL изображений"
    ],
    "correctIndex": 1,
    "explanation": "Отключение автоматической коррекции позволяет прокси нормализовать косые черты без лишнего редиректа, сгенерированного фреймворком.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "onDemandEntries задаёт maxInactiveAge в несколько секунд в режиме разработки. Что вызывает повторный заход на нетронутый маршрут после паузы?",
    "options": [
      "Пересборку продакшена",
      "Инвалидацию тега кэша",
      "Перекомпиляцию этой страницы сервером разработки, потому что её запись истекла",
      "Статическая оптимизация теряется навсегда"
    ],
    "correctIndex": 2,
    "explanation": "Истёкшие записи удаляются, чтобы освободить память, поэтому следующий визит платит цену перекомпиляции только в разработке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "logging.fetches.fullUrl включён при отладке медленной страницы. Что терминал теперь показывает, а раньше скрывал?",
    "options": [
      "SQL-запросы, отправленные пулом базы данных",
      "Клиентские вызовы fetch из браузера",
      "Только запросы оптимизатора изображений",
      "Полные URL выборки на каждый рендер, включая динамические сегменты"
    ],
    "correctIndex": 3,
    "explanation": "Логирование fetch с полным URL раскрывает фактические серверные запросы, сделанные при рендеринге, делая пропущенные кэши видимыми.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/next-config-js",
    "topics": [
      "next-config",
      "data-fetching"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "Во время `next dev` в .env.local указан API_URL=https://local.example.com, а в .env — https://shared.example.com. Какое значение прочитает серверный код?",
    "options": [
      "https://shared.example.com",
      "Ошибка из-за дублирующихся определений",
      "Оба значения, объединённые через запятую",
      "https://local.example.com, потому что .env.local имеет приоритет"
    ],
    "correctIndex": 3,
    "explanation": "Локальные файлы переопределяют общие, поэтому серверы разработки используют значение, специфичное для этой машины.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "Клиентский компонент выводит process.env.DATABASE_URL. Адрес базы данных также задан на сервере. Что появится на странице?",
    "options": [
      "undefined, потому что имени не хватает префикса NEXT_PUBLIC_",
      "Адрес базы данных",
      "Ошибка сборки с именем переменной",
      "Значение из .env.example"
    ],
    "correctIndex": 0,
    "explanation": "В браузерный код встраиваются только имена с префиксом, поэтому секрет в клиентском коде вычисляется как undefined.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "client-components"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "NEXT_PUBLIC_API_URL=https://v9.example.com исправлен в .env.local после развёртывания, без пересборки. Какой адрес продолжают вызывать уже открытые браузеры?",
    "options": [
      "https://v9.example.com сразу",
      "Ранее встроенный адрес, пока приложение не будет пересобрано и развёрнуто заново",
      "Никакой; запрос выбрасывает исключение",
      "Серверное значение, прочитанное при каждом запросе"
    ],
    "correctIndex": 1,
    "explanation": "Значения с префиксом вшиваются в бандлы на этапе сборки, поэтому одного редактирования файла недостаточно, чтобы изменить уже отгруженный код.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "Обработчик маршрута читает process.env.PAYMENTS_KEY во время запроса. Специалисты по эксплуатации меняют ключ и перезапускают контейнер с новым значением. Браузерный код это не затрагивает, потому что:",
    "options": [
      "Ключ никогда не попадал в клиентский бандл",
      "Перезапуск очищает хранилище браузера",
      "Обработчики маршрутов работают на сервере и читают текущее окружение процесса",
      "NEXT_PUBLIC_ читается во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Серверные имена вычисляются в рамках процесса, поэтому смена ключа вместе с перезапуском обновляет обработчики, не затрагивая клиентские бандлы.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "route-handlers"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "NODE_ENV=production, а MODE определён только в .env.development. Серверный компонент выводит в журнал MODE как:",
    "options": [
      "Значение для разработки",
      "Значение из .env, скопированное из режима разработки",
      "Пустое значение по умолчанию в рабочем режиме",
      "undefined, потому что файлы разработки не загружаются в рабочем режиме"
    ],
    "correctIndex": 3,
    "explanation": "Файлы для конкретного окружения загружаются только при совпадении NODE_ENV, поэтому значения только для разработки в рабочем режиме отсутствуют.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "Коллега закоммитил .env.local с секретом платёжного сервиса. Что нужно сделать с этим файлом и секретом?",
    "options": [
      "Убрать его из системы контроля версий и сменить скомпрометированный секрет",
      "Ничего; .env.local безопасен в git",
      "Переименовать его в NEXT_PUBLIC_.env.local",
      "Переместить его в папку public"
    ],
    "correctIndex": 0,
    "explanation": "Закоммиченные секреты скомпрометированы навсегда, поэтому вместе с добавлением файла в игнорируемые нужно сменить секрет.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "Стартовый модуль разбирает process.env по схеме и выбрасывает исключение, если API_URL отсутствует. Контейнер падает при запуске с понятным сообщением. Что дала команде такая проверка?",
    "options": [
      "Более быстрый рендеринг страниц",
      "Быстрое падение с ошибкой вместо запросов, которые позже ломаются из-за undefined в адресах",
      "Автоматическую генерацию секретов",
      "Встраивание в клиентский бандл"
    ],
    "correctIndex": 1,
    "explanation": "Запуск с некорректной конфигурацией переносит сбои на момент развёртывания, где их дешевле и проще диагностировать.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "NEXT_PUBLIC_REGION=eu указан в .env.local, а =us — в .env.production.local. Какой регион встроит рабочая сборка?",
    "options": [
      "eu, потому что локальные файлы всегда побеждают",
      "Ни один; переменные с префиксом нельзя переопределить",
      "us, потому что в рабочем режиме файлы для конкретного окружения важнее обычных локальных",
      "undefined, потому что рабочий режим игнорирует файлы"
    ],
    "correctIndex": 2,
    "explanation": "Приоритет учитывает и конкретность окружения, и локальность, поэтому для рабочей сборки побеждает локальный файл рабочего окружения.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "Страница читает process.env.NEXT_PUBLIC_API_URL в серверном компоненте и передаёт значение в клиентский запрос. Позже посетители видят, что запросы падают после удаления переменной из .env.local, но до пересборки. Почему?",
    "options": [
      "Сервер продолжал отдавать старое встроенное клиентское значение",
      "Запрос читает вместо этого .env.example",
      "Браузеры кэшируют адреса запросов бессрочно",
      "Удаление важно только при следующей сборке; развёрнутый бандл всё ещё содержит старую строку"
    ],
    "correctIndex": 3,
    "explanation": "Значения, видимые клиенту, подставляются на этапе компиляции, поэтому отгруженный бандл сохраняет значение на момент сборки.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "Файл .env положили в public/ и обращаются к нему как к /.env из браузерного кода. Что пойдёт не так в первую очередь?",
    "options": [
      "Он отдаётся как читаемый статический файл и раскрывает своё содержимое",
      "Фреймворк загружает его как конфигурацию с наивысшим приоритетом",
      "Браузеры отказываются загружать простые текстовые файлы",
      "Переменная автоматически становится серверной"
    ],
    "correctIndex": 0,
    "explanation": "Всё, что лежит в public, доступно для скачивания, поэтому секреты там раскрываются, даже если фреймворк не считает их конфигурацией.",
    "docUrl": "https://nextjs.org/docs/app/guides/environment-variables",
    "topics": [
      "environment-variables",
      "project-structure"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "app/page.tsx присваивает строку числовой переменной, и `next build` запускается с настройками по умолчанию. Что произойдёт?\n\n```\nconst count: number = \"three\";\n```",
    "options": [
      "Проверка типов провалит сборку на этом присваивании",
      "Строка будет приведена к числу, и сборка пройдёт",
      "SWC молча удалит аннотацию и все проверки",
      "Появится только подчёркивание в редакторе, а в конвейере непрерывной интеграции — никогда"
    ],
    "correctIndex": 0,
    "explanation": "Проверка типов входит в сборку, поэтому обычное несоответствие останавливает развёртывание, если не задан ignoreBuildErrors.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "Импорт `@/lib/format` не разрешается, хотя относительные импорты работают. Блок paths в tsconfig был удалён. Что исправит псевдоним?",
    "options": [
      "Добавление переменной NEXT_PUBLIC_",
      "Восстановление отображения paths, например \"@/*\": [\"./src/*\"]",
      "Перемещение файла в public",
      "Отключение строгого режима"
    ],
    "correctIndex": 1,
    "explanation": "Компилятор разрешает @ через таблицу paths, поэтому её удаление ломает сразу все импорты через псевдонимы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "Страница читает slug, не дожидаясь params, в текущей версии:\n\n```\nexport default function Page({ params }: { params: Promise<{ slug: string }> }) {\n  return <h1>{params.slug}</h1>;\n}\n```",
    "options": [
      "Это работает, потому что у Promise есть свойство slug",
      "Next.js автоматически дожидается params для синхронных страниц",
      "TypeScript сообщает, что slug не существует в Promise, а значение было бы undefined",
      "Аннотация удаляется, скрывая ошибку в рабочем режиме"
    ],
    "correctIndex": 2,
    "explanation": "В текущих версиях params приходят как Promise, поэтому перед чтением значений сегментов нужно дождаться их через await.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "dynamic-routes"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "Обработчик маршрута аннотирован как `(request: NextRequest)` и читает request.nextUrl.pathname. Какая ошибка типов исчезает по сравнению с обычным Request?",
    "options": [
      "pathname нужно дожидаться так же, как params",
      "nextUrl требует клиентского компонента",
      "Заголовки становятся недоступными",
      "nextUrl не существует в стандартном типе Request"
    ],
    "correctIndex": 3,
    "explanation": "NextRequest добавляет разобранное свойство nextUrl, поэтому обращение к нему проходит проверку типов без приведения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "route-handlers"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "Серверное действие типизировано как `(id: string)`, но клиент передаёт число 42. Что защищает пользователей на этапе компиляции?",
    "options": [
      "Место вызова на клиенте выдаёт ошибку, потому что аргумент не соответствует объявленному типу",
      "Ничего; типы стираются перед сборкой бандла",
      "Сервер приводит числа к строкам",
      "Сериализация преобразует его автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Общие типы между вызывающим кодом и действием ловят несоответствия в редакторе и при сборке ещё до выполнения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "server-actions"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "next-env.d.ts случайно удалили, но `npm run dev` запускается без ошибок. Что скорее всего произошло?",
    "options": [
      "Сервер разработки полностью проигнорировал TypeScript",
      "Next.js заново создал файл объявлений при запуске",
      "tsconfig.json удалили в качестве компенсации",
      "SWC создал маршрут для этого файла"
    ],
    "correctIndex": 1,
    "explanation": "Инструменты заново создают сгенерированные ссылки на типы, поэтому отсутствие next-env.d.ts исправляется само.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "project-structure"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "При включённом strict этот код не проходит проверку типов:\n\n```\nconst user: { name: string } | undefined = maybeUser();\nreturn <p>{user.name}</p>;\n```",
    "options": [
      "Потому что JSX не умеет читать свойства объекта",
      "Потому что maybeUser — серверное действие",
      "Потому что user может быть undefined, и строгая проверка на null указывает на user.name",
      "Потому что аннотация использует объединение"
    ],
    "correctIndex": 2,
    "explanation": "Строгая проверка на null заставляет добавить защиту для значений, которые могут быть undefined, предотвращая падение до выполнения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "Старый вспомогательный файл .js проверяется при checkJs: true и типах JSDoc. Что теперь даёт неверный тип аргумента в вызывающем коде .tsx?",
    "options": [
      "Только падение во время выполнения",
      "Молчаливое приведение к типу JSDoc",
      "Предупреждение CSS",
      "Ошибку типов в месте вызова во время сборки"
    ],
    "correctIndex": 3,
    "explanation": "Включение checkJs подчиняет JavaScript той же проверке, поэтому типизированные вызывающие стороны выявляют несоответствия заранее.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "Задан ignoreBuildErrors: true, и присваивание строки числу из предыдущего примера уходит в развёртывание. В чём риск для рабочего режима?",
    "options": [
      "Сломанный код может уйти в работу, потому что страховку намеренно убрали",
      "Никакого, потому что SWC тоже проверяет типы",
      "TypeScript переписывает значение во время выполнения",
      "Только редакторы перестают подчёркивать"
    ],
    "correctIndex": 0,
    "explanation": "Транспиляция удаляет типы, не проверяя их, поэтому игнорирование ошибок меняет страховку на скорость сборки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "Экспорт metadata аннотирован типом Metadata, а в качестве title передано число. Что произойдёт?",
    "options": [
      "Числа преобразуются в строки для title",
      "Проверка типов отвергает числовой title для строкового поля",
      "title молча отбрасывается во время выполнения",
      "Next.js создаёт клиентский компонент"
    ],
    "correctIndex": 1,
    "explanation": "Типизация metadata позволяет проверке обеспечить ожидаемую форму до рендеринга любой страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/config/typescript",
    "topics": [
      "typescript",
      "metadata"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Существуют и app/blog/about/page.tsx, и app/blog/[slug]/page.tsx. Какая страница отвечает на /blog/about?",
    "options": [
      "Страница [slug] со slug \"about\"",
      "Статическая страница about, потому что буквальные сегменты побеждают",
      "Ни одна; сборка отвергает эту пару",
      "Та, которую последней импортировал layout"
    ],
    "correctIndex": 1,
    "explanation": "Точные статические совпадения важнее динамических захватов, поэтому параметризованные страницы остаются для значений без отдельной папки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "app/shop/shoes/page.tsx выводит \"Shoes\", а app/shop/[category]/page.tsx выводит захваченную категорию. Что покажет /shop/hats?",
    "options": [
      "Страницу Shoes",
      "Ошибку 404, потому что для hats нет папки",
      "Динамическую страницу с категорией \"hats\"",
      "Перенаправление на /shop/shoes"
    ],
    "correctIndex": 2,
    "explanation": "Несовпавшие буквальные значения переходят к динамическому соседу, который захватывает hats как параметр сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Существуют только app/reports/layout.tsx и app/reports/Summary.tsx, без page. Что получит запрос к /reports?",
    "options": [
      "Summary, отрендеренный внутри layout",
      "Только layout как полноценную страницу",
      "Перенаправление на /",
      "Ответ not-found, потому что у сегмента нет конечной страницы"
    ],
    "correctIndex": 3,
    "explanation": "Layout оборачивает страницы, а не заменяет их, поэтому без файла page у маршрута нет конечного интерфейса и он переходит к not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "layouts"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "app/docs/_drafts/page.tsx лежит рядом с app/docs/page.tsx. На какие адреса отвечает страница черновиков?",
    "options": [
      "Ни на какие; папка с подчёркиванием скрыта от маршрутизации",
      "/docs/_drafts",
      "/drafts",
      "И /docs, и /docs/_drafts"
    ],
    "correctIndex": 0,
    "explanation": "Папки с префиксом подчёркивания исключаются из таблицы маршрутов, даже если содержат файл page.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "project-structure"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "Открывают app/(store)/cart/page.tsx и app/checkout/page.tsx. Каковы их адреса?",
    "options": [
      "/(store)/cart и /checkout",
      "/cart и /checkout",
      "/store/cart и /checkout",
      "/cart/store и /checkout"
    ],
    "correctIndex": 1,
    "explanation": "Группа в скобках не добавляет текста в путь, а обычные имена папок становятся сегментами.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-groups"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "app/api/stock/route.ts экспортирует GET, возвращающий JSON. Браузер переходит на /api/stock в ожидании страницы. Что произойдёт?",
    "options": [
      "Корневой layout оборачивает JSON в HTML",
      "Ошибка компилятора не даёт развернуть приложение",
      "Ответ JSON отображается как документ",
      "Next.js рендерит пустую оболочку страницы"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики маршрутов отвечают напрямую своим ответом, поэтому при переходе туда показывается сырой JSON.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "app/a/b/c/page.tsx выводит \"Deep\". Какой запрос до него доходит?",
    "options": [
      "/c",
      "/a/c",
      "/a/b",
      "/a/b/c"
    ],
    "correctIndex": 3,
    "explanation": "Каждая обычная папка добавляет сегмент, поэтому вложенные папки складываются в полный глубокий путь.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "После рефакторинга в одном сегменте оказываются и page.tsx, и route.ts. Что сделает `next build`?",
    "options": [
      "Завершится с ошибкой конфликта для этого сегмента",
      "Отдаст страницу браузерам и JSON для запросов fetch",
      "Автоматически объединит оба контракта",
      "Выберет route.ts, потому что он сортируется позже"
    ],
    "correctIndex": 0,
    "explanation": "Фреймворк отвергает неоднозначность на этапе сборки, а не угадывает, какой контракт имел в виду запрос.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "route-handlers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "К app/files/[name]/page.tsx приходит запрос /files/report.pdf. Чему равно params.name?",
    "options": [
      "\"report\"",
      "\"report.pdf\"",
      "[\"files\", \"report.pdf\"]",
      "undefined, потому что точки разрывают сегменты"
    ],
    "correctIndex": 1,
    "explanation": "Один динамический сегмент захватывает весь фрагмент между косыми чертами, включая точку в имени файла.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "dynamic-routes"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "app/@panel/page.tsx и app/page.tsx сосуществуют под app/layout.tsx. При переходе на / панель покажется?",
    "options": [
      "По адресу /@panel",
      "Нигде, потому что слотам нужны группы маршрутов",
      "Внутри свойства-слота layout с именем panel, без изменения адреса",
      "Только после жёсткой перезагрузки на /panel"
    ],
    "correctIndex": 2,
    "explanation": "Папки с символом @ заполняют слоты layout, а не сегменты, поэтому их содержимое появляется на месте, а адрес остаётся у родительского маршрута.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions",
    "topics": [
      "routing",
      "parallel-routes"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "Для /shop/cart: в каком порядке они рендерятся?\n\n```\napp/layout.tsx renders Root{children}\napp/shop/layout.tsx renders Shop{children}\napp/shop/cart/page.tsx renders Cart\n```",
    "options": [
      "Root внутри Shop внутри Cart",
      "Только Shop; корневые макеты не вкладываются",
      "Cart внутри Shop внутри Root",
      "Cart внутри Root, а Shop рядом с ним"
    ],
    "correctIndex": 2,
    "explanation": "Макеты-предки оборачивают содержимое потомков, поэтому листовая страница оказывается самой вложенной.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "routing"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "Макет с team-id читает params, чтобы показать название команды. Что он получает для /teams/alpha/settings?\n\n```\nexport default async function Layout({ children, params }) {\n  const { id } = await params;\n  return <section>{id}{children}</section>;\n}\n```",
    "options": [
      "{ id: \"settings\" } из листовой страницы",
      "Никаких params; макеты их никогда не получают",
      "Полную строку URL",
      "{ id: \"alpha\" } из собственного динамического сегмента"
    ],
    "correctIndex": 3,
    "explanation": "Динамический макет захватывает значение собственного сегмента, поэтому id команды доступен общей обвязке.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "dynamic-routes"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "Счётчик живёт в app/catalog/template.tsx. Что произойдёт со счётчиком при переходе с /catalog/shoes на /catalog/hats?",
    "options": [
      "Сбросится, потому что шаблоны перемонтируются при каждом переходе между дочерними страницами",
      "Сохранится, как в макете",
      "Переместится в компонент страницы",
      "Выбросит ошибку, потому что шаблоны не могут хранить состояние"
    ],
    "correctIndex": 0,
    "explanation": "В отличие от макетов, которые сохраняются, шаблоны получают новый экземпляр при каждом переходе между соседними маршрутами.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "Корневой макет возвращает только\n\n```\n<div>{children}</div>\n```\n\nбез html и body. Что сообщает сборка?",
    "options": [
      "Ничего; фреймворк сам внедряет документ",
      "Ошибку о том, что корневой макет должен определять html и body",
      "Предупреждение, которое можно безопасно игнорировать в продакшене",
      "Страницы рендерятся как фрагменты без документов"
    ],
    "correctIndex": 1,
    "explanation": "Корневой макет заменяет шаблон документа, поэтому отсутствие тегов документа считается структурной ошибкой.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "project-structure"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "app/shell.tsx — это клиентский компонент-макет, который получает children от серверной страницы, а дочерний компонент выбирает строки из базы данных на сервере. Где выполняется выборка?",
    "options": [
      "В браузере, потому что макет клиентский",
      "Нигде; дочерние компоненты клиентских макетов не могут выполнять выборку",
      "На сервере в дочернем компоненте, который передаётся как отрендеренные children",
      "В обработчике маршрута, созданном автоматически"
    ],
    "correctIndex": 2,
    "explanation": "Серверное содержимое, переданное как children, выполняется на сервере до того, как клиентский макет обернёт его.",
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
    "question": "Пока загружается /orders/invoice, app/orders/loading.tsx показывает скелетон, но боковая панель заказов из макета остаётся видимой. Почему?",
    "options": [
      "Файлы loading заменяют весь документ",
      "Боковые панели рендерит кэш браузера",
      "Индикатор загрузки применяется только к жёстким навигациям",
      "Граница находится внутри макета, поэтому общая обвязка сохраняется"
    ],
    "correctIndex": 3,
    "explanation": "Запасные варианты сегментов вкладываются внутрь макетов, сохраняя интерфейс предков, пока потоково подгружается листовая страница.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "loading-ui"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "app/(marketing)/layout.tsx предоставляет корневой макет с шапкой, а app/(app)/layout.tsx — корневой макет с боковой панелью. Что отобразится при посещении /pricing, определённого в (marketing)?",
    "options": [
      "Только шапку marketing",
      "Обе шапки друг над другом",
      "Боковую панель, потому что дерево app важнее групп",
      "Никакого макета, потому что группы не могут содержать корневые макеты"
    ],
    "correctIndex": 0,
    "explanation": "Каждая группа предоставляет собственный корневой макет, поэтому pricing наследует только оболочку своей группы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "route-groups"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "Асинхронный макет ожидает текущего пользователя и отображает его имя над каждой страницей настроек. Соседние страницы избегают повторной выборки, потому что:",
    "options": [
      "Страницы магически наследуют переменные макета",
      "Общая выборка выполняется один раз в общем макете-предке",
      "Асинхронные страницы вообще не могут выполнять выборку",
      "Пользователь хранится в URL"
    ],
    "correctIndex": 1,
    "explanation": "Выборка в предке делает результат доступным всему поддереву через отрендеренный вывод и общие вспомогательные функции.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "data-fetching"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "Макет для /docs/[section] отображает хлебные крошки, используя параметр section. Что происходит с этим макетом при переходе с /docs/guides/intro на /docs/guides/advanced?",
    "options": [
      "Он навсегда размонтируется после первого перехода",
      "Получает section \"advanced\", потому что это имя листового сегмента",
      "Перемонтируется с section, всё ещё равным \"guides\", и обновляется только страница",
      "Выбрасывает ошибку, потому что макеты не могут читать params"
    ],
    "correctIndex": 2,
    "explanation": "Макет остаётся смонтированным для дочерних элементов с тем же значением section, а слот листовой страницы меняется.",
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
    "question": "app/dashboard/layout.tsx отображает навигацию и {children}. При клике с /dashboard/home на /dashboard/billing навигация сохраняется, потому что:",
    "options": [
      "Макеты дословно кэшируются в браузере",
      "Навигация копируется в каждую страницу",
      "Next.js перезагружает документ, но восстанавливает прокрутку",
      "Общий макет остаётся смонтированным при клиентской навигации"
    ],
    "correctIndex": 3,
    "explanation": "Частичный рендеринг сохраняет общих предков, поэтому навигация заменяет только отличающийся дочерний сегмент.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/layout",
    "topics": [
      "layouts",
      "navigating"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "Что получает эта страница для /authors/mina/books/42?\n\n```\napp/authors/[author]/books/[bookId]/page.tsx\nexport default async function Page({ params }) {\n  const p = await params;\n  return <p>{p.author}:{p.bookId}</p>;\n}\n```",
    "options": [
      "{ slug: \"mina/books/42\" }",
      "{ author: \"books\", bookId: \"42\" }",
      "{ id: \"42\" }",
      "{ author: \"mina\", bookId: \"42\" }"
    ],
    "correctIndex": 3,
    "explanation": "Каждая папка в квадратных скобках добавляет именованное поле, поэтому оба захваченных значения доступны по отдельности.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "generateStaticParams возвращает\n\n```\n[{ slug: \"red\" }, { slug: \"blue\" }]\n```\n\nа dynamicParams равен false. Что будет сгенерировано для /colors/green?",
    "options": [
      "404, потому что green не был перечислен",
      "Страница, сгенерированная и затем закэшированная",
      "Страница red по адресу green",
      "Редирект на /colors/blue"
    ],
    "correctIndex": 0,
    "explanation": "Когда генерация по запросу отключена, существуют только значения, перечисленные во время сборки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "static-generation"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "При dynamicParams по умолчанию /colors/green запрашивается впервые и успешно генерируется. Как обслуживается второй запрос?",
    "options": [
      "Каждый раз генерируется заново с нуля",
      "Из закэшированного сгенерированного результата",
      "Как 404 до повторного деплоя",
      "Ближайшим статическим соседом"
    ],
    "correctIndex": 1,
    "explanation": "Генерация по запросу кэширует результат, поэтому последующие запросы используют уже материализованную страницу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "caching"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "Макет в app/teams/[team] отображает название команды из params. Что покажет макет для /teams/blue/members?",
    "options": [
      "\"members\"",
      "undefined",
      "\"blue\"",
      "Заголовок листовой страницы"
    ],
    "correctIndex": 2,
    "explanation": "Макет захватывает значение собственного сегмента, которое остаётся \"blue\" для всех вложенных дочерних элементов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "layouts"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "generateMetadata ожидает params и переводит slug в верхний регистр. Какой заголовок будет выведен для /notes/hello-world?",
    "options": [
      "\"hello-world\"",
      "\"Notes\"",
      "undefined",
      "\"HELLO-WORLD\""
    ],
    "correctIndex": 3,
    "explanation": "Генерация метаданных получает те же захваченные params, поэтому преобразования применяются к захваченному slug.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "metadata"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "Приходит запрос на /products/gaming%20laptop к app/products/[name]/page.tsx. Чему равно params.name?",
    "options": [
      "\"gaming laptop\"",
      "\"gaming%20laptop\" буквально",
      "[\"gaming\", \"laptop\"]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Маршрутизация декодирует сегмент перед захватом, поэтому страница получает читаемое значение.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "Страница ищет params.id в базе данных, ничего не находит и вызывает notFound(). Что увидит посетитель для /items/missing?",
    "options": [
      "Пустую страницу товара",
      "Ближайший интерфейс not-found со статусом 404",
      "Редирект на индексную страницу items",
      "Ранее просмотренный товар"
    ],
    "correctIndex": 1,
    "explanation": "Отсутствующие сущности — обычный исход динамического маршрута, который обрабатывается через notFound(), а не пустым интерфейсом.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "not-found"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "generateStaticParams в родительском макете возвращает\n\n```\n[{ lang: \"en\" }, { lang: \"fr\" }]\n```\n\nдля app/[lang]/page.tsx. Какие URL будут предварительно отрендерены?",
    "options": [
      "/lang/en и /lang/fr",
      "Только /en",
      "/en и /fr",
      "Каждый возможный язык"
    ],
    "correctIndex": 2,
    "explanation": "Параметры, объявленные в родителе, перечисляют динамические значения для дочерних страниц во время сборки.",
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
    "question": "app/shop/[category]/page.tsx существует, а app/shop/page.tsx нет. Что будет при посещении /shop?",
    "options": [
      "Динамическая страница с пустой category",
      "Редирект на первую категорию",
      "Последняя посещённая категория из сессии",
      "Ответ not-found, потому что у родительского сегмента нет страницы"
    ],
    "correctIndex": 3,
    "explanation": "Динамический дочерний сегмент не покрывает путь родителя, поэтому у /shop нет конечной страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes",
      "routing"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "Захватываются два сегмента, и страница возвращает `${p.region}-${p.city}` для /geo/eu/paris. Какой текст будет отрендерен?",
    "options": [
      "\"eu-paris\"",
      "\"paris-eu\"",
      "\"geo-eu-paris\"",
      "\"undefined-undefined\""
    ],
    "correctIndex": 0,
    "explanation": "Именованные захваты сохраняют порядок папок в виде отдельных полей, поэтому region равно eu, а city — paris.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "dynamic-routes"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "Чему равно params.parts для /files/a/b/c.txt в app/files/[...parts]/page.tsx?",
    "options": [
      "[\"a\", \"b\", \"c.txt\"]",
      "\"a/b/c.txt\"",
      "[\"files\", \"a\", \"b\", \"c.txt\"]",
      "\"c.txt\""
    ],
    "correctIndex": 0,
    "explanation": "Обязательный универсальный сегмент собирает все оставшиеся сегменты в массив под выбранным именем.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "app/wiki/[[...path]]/page.tsx рендерит \"Index\", когда path равен undefined. Что отобразится при посещении /wiki?",
    "options": [
      "404, потому что необязательные универсальные сегменты пропускают родителя",
      "\"Index\", потому что необязательный сегмент совпадает с нулём частей",
      "Домашнюю страницу",
      "Страницу ошибки для undefined params"
    ],
    "correctIndex": 1,
    "explanation": "Необязательные универсальные сегменты совпадают с путём родителя при undefined params, по которому страница и ветвится.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "Что получает страница для /wiki/react/hooks в app/wiki/[[...path]]/page.tsx?",
    "options": [
      "path = \"react/hooks\"",
      "path = \"hooks\"",
      "path = [\"react\", \"hooks\"]",
      "path = undefined"
    ],
    "correctIndex": 2,
    "explanation": "Присутствующие сегменты приходят массивом даже в необязательной форме; undefined даёт только сам родительский путь без сегментов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "К app/assets/[...name]/page.tsx обращаются по адресу /assets без дополнительных сегментов. Что произойдёт?",
    "options": [
      "Он отрендерится с пустым массивом",
      "Он отрендерит индекс assets из универсального сегмента",
      "Он перенаправит на /assets/name",
      "Он не совпадёт; у родителя нет страницы"
    ],
    "correctIndex": 3,
    "explanation": "Обязательному универсальному сегменту нужен хотя бы один завершающий сегмент, поэтому голый родительский путь не совпадает.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "generateStaticParams возвращает.\n\n```\n\n[{ parts: [\"a\", \"b\"] }, { parts: [\"a\"] }]\n\n```\n\nКакие пути будут предварительно отрендерены?",
    "options": [
      "/x/a/b и /x/a для сегмента files",
      "/x/a и /x/b",
      "Только /x/a/b",
      "Каждый путь из двух частей"
    ],
    "correctIndex": 0,
    "explanation": "Каждый возвращённый массив при соединении под родительским сегментом превращается в один конкретный завершающий путь.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "static-generation"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "Обработчик в app/api/proxy/[...path]/route.ts читает params.path для /api/proxy/img/logo.png. Что в нём хранится?",
    "options": [
      "\"img/logo.png\"",
      "[\"img\", \"logo.png\"]",
      "undefined",
      "[\"api\", \"proxy\"]"
    ],
    "correctIndex": 1,
    "explanation": "Обработчики маршрутов получают тот же массив универсального сегмента, что позволяет создавать прокси-эндпоинты с подстановочными знаками.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "route-handlers"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "Что отрендерит соединённый slug для /docs/getting%20started в app/docs/[...slug]/page.tsx?",
    "options": [
      "\"getting%20started\"",
      "\"docs/getting started\"",
      "\"getting started\"",
      "Ошибку для закодированных сегментов"
    ],
    "correctIndex": 2,
    "explanation": "Части декодируются перед захватом, поэтому их соединение даёт читаемый путь темы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "Разработчик переименовывает [...slug] в [...topic], но оставляет в коде страницы чтение params.slug. Что отрендерится для /guides/react?",
    "options": [
      "\"react\" под старым ключом",
      "Ошибка сборки, которая заставит исправить переименование",
      "Оба ключа с одинаковым значением",
      "Текст undefined для topic, потому что захват теперь находится в params.topic"
    ],
    "correctIndex": 3,
    "explanation": "Имя папки и есть ключ параметра, поэтому переименование переносит значение, а устаревшие чтения дают undefined.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "typescript"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "app/blog/[[...slug]]/page.tsx и app/blog/page.tsx существуют одновременно. Посещение /blog создаёт проблему, потому что:",
    "options": [
      "Обе страницы неоднозначно претендуют на URL /blog",
      "Универсальные сегменты не могут иметь статических соседей",
      "Папке blog сначала нужен макет",
      "Необязательные универсальные сегменты требуют dynamicParams false"
    ],
    "correctIndex": 0,
    "explanation": "Одному URL нужна одна конечная страница, поэтому пересекающуюся заявку нужно разрешить, удалив одну из них.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes",
      "routing"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "app/shop/[[...category]]/page.tsx соединяет params.category через \"/\" или показывает \"All\". Что отобразится для /shop/shoes/red?",
    "options": [
      "\"All\"",
      "\"shoes/red\"",
      "\"shoes\"",
      "[\"shoes\", \"red\"] как сырой текст"
    ],
    "correctIndex": 1,
    "explanation": "Соединение захваченного массива восстанавливает завершающий путь для отображения или поиска.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes",
    "topics": [
      "catch-all-routes"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "app/(help)/faq/page.tsx рендерит «FAQ». По какому URL он доступен?",
    "options": [
      "/(help)/faq",
      "/faq",
      "/help/faq",
      "/faq/help"
    ],
    "correctIndex": 1,
    "explanation": "Папка в скобках не добавляет текста в путь, поэтому в URL попадает только сегмент faq.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "Существуют и app/(a)/pricing/page.tsx, и app/(b)/pricing/page.tsx. Что произойдёт при запуске приложения?",
    "options": [
      "Побеждает версия a",
      "Обе отрисуются по очереди",
      "Конфликт, потому что у /pricing окажутся две страницы",
      "Одна из них отдаётся только по HTTPS"
    ],
    "correctIndex": 2,
    "explanation": "Группы не различают одинаковые URL, поэтому дублирующаяся конечная страница даёт конфликт на этапе сборки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Что изменится для страницы, если перенести app/about/page.tsx в app/(company)/about/page.tsx, не перенося её layout?",
    "options": [
      "URL станет /company/about",
      "Она перестанет маршрутизироваться",
      "Она станет параллельным слотом",
      "URL останется /about; теперь её оборачивают предки из группы"
    ],
    "correctIndex": 3,
    "explanation": "Группа прозрачна для URL, но структурна, поэтому измениться может только наследование layout.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "К app/(shop)/[id]/page.tsx обращаются по /42. Что получит страница?",
    "options": [
      "{ id: \"42\" }, без следа группы",
      "{ group: \"shop\", id: \"42\" }",
      "Ничего, потому что группы блокируют динамические сегменты",
      "{ slug: \"shop/42\" }"
    ],
    "correctIndex": 0,
    "explanation": "Динамические сегменты внутри групп работают как обычно; из пути исчезает только имя группы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "dynamic-routes"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "app/(admin)/layout.tsx показывает боковую панель, и существует app/(admin)/users/page.tsx. Что отобразится при переходе на /users?",
    "options": [
      "Ничего, потому что группы admin приватны",
      "Боковая панель, оборачивающая страницу users по /users",
      "Боковая панель по /(admin)/users",
      "Редирект на /admin/users"
    ],
    "correctIndex": 1,
    "explanation": "Layout группы применяется к потомкам, а имя группы в адрес не попадает.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "Разработчик переименовывает (_internal) в (internal), рассчитывая на приватность. Скрытые ранее страницы теперь?",
    "options": [
      "Останутся скрытыми, потому что скобки тоже исключают из маршрутов",
      "Станет параллельными слотами",
      "Станут доступны по своим внутренним путям",
      "Будут по замыслу возвращать 404"
    ],
    "correctIndex": 2,
    "explanation": "Скобки организуют, но не исключают, в отличие от подчёркивания, которое было до переименования.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "project-structure"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "app/(public)/page.tsx рендерит лендинг, а app/page.tsx удалён. Что отобразится при переходе на /?",
    "options": [
      "404, потому что корневая страница переехала",
      "Только layout (public)",
      "Редирект на /public",
      "Страница группы, потому что группа может содержать корневой сегмент"
    ],
    "correctIndex": 3,
    "explanation": "Страница прямо внутри группы верхнего уровня всё равно определяет корневой URL, ведь группа не добавляет сегмент.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "app/docs/(guides)/install/page.tsx и app/docs/(reference)/api/page.tsx существуют одновременно. Каковы их URL?",
    "options": [
      "/docs/install и /docs/api",
      "/docs/guides/install и /docs/reference/api",
      "Маршрутизируется только один из них",
      "/install и /api"
    ],
    "correctIndex": 0,
    "explanation": "Вложенные группы тоже прозрачны, поэтому каждый адрес складывается из префикса docs и конечного сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "routing"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "app/(one)/layout.tsx и app/(two)/layout.tsx — разные корневые layout. Под чем рендерится страница из (two)?",
    "options": [
      "Оба корневых layout вложенно",
      "Только корневой layout (two)",
      "Первый по алфавиту корень",
      "Ни под каким: группы не могут быть корнями"
    ],
    "correctIndex": 1,
    "explanation": "Каждая группа даёт собственный корень, и маршрутизация выбирает оболочку той группы, которая содержит страницу.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "layouts"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "app/(help)/loading.tsx показывает скелетоны, специфичные для help. При переходе на страницу help скелетон отобразится?",
    "options": [
      "Для каждого маршрута приложения",
      "Никогда: файлы loading не могут лежать в группах",
      "Только пока загружается этот сегмент группы",
      "Только при жёстком обновлении"
    ],
    "correctIndex": 2,
    "explanation": "Конвенции-заглушки действуют в пределах своего поддерева, в том числе когда их определяет группа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/route-groups",
    "topics": [
      "route-groups",
      "loading-ui"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "app/layout.tsx деструктурирует { children, sidebar, footer }. В какой проп попадает app/@sidebar/page.tsx?",
    "options": [
      "children",
      "footer",
      "sidebar",
      "Ни в какой, если его не импортировать"
    ],
    "correctIndex": 2,
    "explanation": "Имя папки без @ становится пропом layout, поэтому sidebar заполняется этим поддеревом слота.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "app/@modal/default.tsx возвращает null, и перехваченное фото открывается при мягкой навигации. Закрытие модального окна возвращает мягкой навигацией к ленте. Чем тогда заполняется @modal?",
    "options": [
      "Снова диалог фото",
      "Страница 404",
      "Содержимое слота children",
      "null из default.tsx, а страница ленты остаётся как есть"
    ],
    "correctIndex": 3,
    "explanation": "Если по URL ленты нет подходящей подстраницы модального окна, заглушка слота ничего не рендерит.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Что покажет жёсткая загрузка /feed/photo/4, если @modal/default.tsx возвращает пустую панель, а в children лежит полная страница фото?",
    "options": [
      "Полную страницу фото, а слот модального окна использует свою заглушку",
      "Диалог модального окна поверх пустой ленты",
      "Оба дважды друг на друге",
      "Ошибку конфликта параллельных маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "При прямой загрузке невозможно знать, что задумывалось модальное окно, поэтому children рендерит каноническую страницу, а слот использует заглушку.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Есть app/@analytics/loading.tsx, а app/@team/page.tsx медленная. Что происходит при переходе на дашборд?",
    "options": [
      "Блокирует всю страницу данными analytics",
      "Показывает скелетон analytics в его слоте, пока содержимое team стримится отдельно",
      "Показывает оба файла loading слито вместе",
      "Падает, потому что слоты не могут загружаться независимо"
    ],
    "correctIndex": 1,
    "explanation": "Границы слотов независимы, поэтому каждый регион стримится или показывает заглушку по своему собственному графику.",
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
    "question": "Layout получает проп слота, но никогда его не рендерит. Страница слота существует в @filters. Что увидит посетитель?",
    "options": [
      "Содержимое filters автоматически над страницей",
      "Ошибку сборки из-за неиспользуемого пропа",
      "Ничего из этого слота, потому что рендеринг — выбор layout",
      "Содержимое filters в адресной строке"
    ],
    "correctIndex": 2,
    "explanation": "Пропы слотов — это точки композиции; если один не использовать, этот регион просто выпадает из результата.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "layouts"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "app/@panel/settings/page.tsx существует рядом с app/page.tsx. Какой URL ведёт к панели settings?",
    "options": [
      "/@panel/settings",
      "/panel/settings",
      "Никакой: панели рендерятся только при изменении children",
      "/settings, когда слот панели активен в его layout"
    ],
    "correctIndex": 3,
    "explanation": "URL определяет родительский маршрут, а маршрут layout заполняет слот панели для подходящих подпутей.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "app/@modal/(.)photo/[id]/page.tsx и app/feed/photo/[id]/page.tsx работают в паре. Что покажет мягкая навигация с /feed на /feed/photo/7?",
    "options": [
      "Страницу ленты с диалогом фото в слоте модального окна",
      "Только полную страницу фото",
      "Две ленты друг на друге",
      "404, потому что маршруты конфликтуют"
    ],
    "correctIndex": 0,
    "explanation": "Перехват при мягкой навигации заполняет слот, а children сохраняют нижележащую ленту.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "intercepting-routes"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "Существует app/@sidebar/error.tsx. Страница sidebar выбрасывает ошибку, а главная страница в порядке. Что отрендерится?",
    "options": [
      "Страница ошибки всего приложения",
      "UI ошибки sidebar в его слоте, основное содержимое цело",
      "Пустой документ",
      "Страница not-found для /"
    ],
    "correctIndex": 1,
    "explanation": "Границы ошибок по слотам локализуют сбои в своём регионе, что соответствует независимой навигации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "error-handling"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "Пользователь вводит /@team в адресную строку, ожидая страницу слота team. Результат?",
    "options": [
      "Слот team отрендерится на весь экран",
      "Layout, в котором team насильно вставлен в children",
      "404, потому что @team не является сегментом URL",
      "Редирект на /team"
    ],
    "correctIndex": 2,
    "explanation": "Имена слотов никогда не образуют сегменты пути, поэтому этот адрес не соответствует ни одному маршруту.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes",
      "routing"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "app/@chart/default.tsx рендерит «No chart», и у текущего URL дашборда нет подстраницы chart. Что покажет регион chart?",
    "options": [
      "Ошибку несовпавшего слота",
      "Дублированную главную страницу",
      "Ничего, пока подстраницу не добавят вручную",
      "«No chart» из файла-заглушки"
    ],
    "correctIndex": 3,
    "explanation": "default.tsx — назначенный заполнитель для слотов, у которых по текущему URL нет подходящего маршрута.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/parallel-routes",
    "topics": [
      "parallel-routes"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "Какой канонический маршрут перехватывает app/feed/(.)photo/[id]/page.tsx?",
    "options": [
      "/photo/[id]",
      "/feed/[id]",
      "/[id]",
      "/feed/photo/[id]"
    ],
    "correctIndex": 3,
    "explanation": "(.) целится на тот же уровень, что feed, поэтому перехваченный сегмент разрешается под /feed.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "routing"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "Внутри app/feed/gallery на какой канонический маршрут целится (..)photo/[id]?",
    "options": [
      "/feed/photo/[id]",
      "/feed/gallery/photo/[id]",
      "/photo/[id]",
      "/gallery/photo/[id]"
    ],
    "correctIndex": 0,
    "explanation": "Один подъём из gallery приводит на уровень feed, после чего спускаемся в photo.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Внутри app/a/b/c какой маршрут перехватывает (..)(..)item/[id]?",
    "options": [
      "/a/b/c/item/[id]",
      "/a/item/[id]",
      "/item/[id]",
      "/b/item/[id]"
    ],
    "correctIndex": 1,
    "explanation": "Два подъёма из c приводят на уровень a, затем добавляется item.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "Внутри app/deep/nested/view какой маршрут перехватывает (...)photo/[id]?",
    "options": [
      "/deep/nested/view/photo/[id]",
      "/deep/photo/[id]",
      "/photo/[id]",
      "/nested/photo/[id]"
    ],
    "correctIndex": 2,
    "explanation": "Три точки означают абсолютный путь: сегмент photo на корневом уровне с любой глубины.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "Пользователь мягко кликает с /feed на /feed/photo/3, затем обновляет страницу. Что он увидит после обновления?",
    "options": [
      "Модальное окно всё ещё открыто поверх ленты",
      "Ленту без какого-либо фото",
      "404 из перехватывающей папки",
      "Полную страницу фото по /feed/photo/3"
    ],
    "correctIndex": 3,
    "explanation": "Жёсткая загрузка обходит перехват и сразу разрешается в каноническую страницу фото.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "Закрытие модального окна фото возвращает на /feed. Что происходит с позицией прокрутки ленты?",
    "options": [
      "Сохраняется, потому что фоновая страница не размонтировалась",
      "Сбрасывается наверх",
      "Теряется, потому что сменился URL",
      "Восстанавливается фреймворком из localStorage"
    ],
    "correctIndex": 0,
    "explanation": "Содержимое children осталось смонтированным позади слота, поэтому его состояние UI переживает оверлей.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "app/@modal/(.)login/page.tsx лежит прямо в app. Куда мягко перейдёт клик по ссылке login с /pricing?",
    "options": [
      "/pricing/login",
      "/login как модальное окно поверх pricing",
      "/(.)login",
      "Никуда: перехвату нужен сегмент feed"
    ],
    "correctIndex": 1,
    "explanation": "Перехват на том же уровне из корневого слота накладывает login поверх, а pricing остаётся фоновой страницей.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "parallel-routes"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "Друг открывает ссылку на /feed/photo/9 в новой вкладке. Что он увидит?",
    "options": [
      "Модальное окно поверх чужой ленты",
      "Ленту с принудительно открытым диалогом",
      "Отдельную страницу фото",
      "Редирект на /feed"
    ],
    "correctIndex": 2,
    "explanation": "У холодной загрузки нет фонового контекста, который нужно сохранить, поэтому правильный результат — каноническая страница.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "app/feed/modal/(..)photo/[id] разместили, рассчитывая на /feed/photo/[id]. Из-за лишней папки modal куда поднимается (..)?",
    "options": [
      "/photo/[id] в корне",
      "/feed/modal/photo/[id]",
      "К файлу layout",
      "/feed/photo/[id]"
    ],
    "correctIndex": 3,
    "explanation": "Отсчёт ведётся от содержащей папки, поэтому из feed/modal один подъём приводит в feed, а затем в photo.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "В перехваченном диалоге есть ссылка на каноническое фото. Что произойдёт, если перейти по ней с намерением жёсткой навигации через обычную HTML-ссылку?",
    "options": [
      "Загрузится полная страница фото, потому что это запрос документа",
      "Переход всё равно перехватится автоматически",
      "Конфликт 409 со слотом",
      "URL исчезнет полностью"
    ],
    "correctIndex": 0,
    "explanation": "Перехват привязан к мягкой клиентской маршрутизации; запросы документа разрешаются в канонический маршрут.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/intercepting-routes",
    "topics": [
      "intercepting-routes",
      "navigating"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "Форма входа успешно отправляется и отрисовывается.\n\n```\n\n<Link href=\"/dashboard\" replace>\n\n```\n\nПользователь нажимает «Назад». Что появится?",
    "options": [
      "Страница перед входом, потому что replace перезаписал запись формы",
      "Страница входа из истории",
      "/dashboard снова",
      "Пустое состояние истории"
    ],
    "correctIndex": 0,
    "explanation": "Replace заменяет текущую запись истории, поэтому «Назад» пропускает промежуточный экран входа.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "Ссылка в сетке товаров использует href в виде объекта.\n\n```\n\n{ pathname: \"/item/[id]\", query: { id: \"kb-9\", ref: \"sale\" } }\n\n```\n\nКакой URL получится?",
    "options": [
      "/item/[id]?id=kb-9&ref=sale",
      "/item/kb-9?ref=sale",
      "/kb-9?ref=sale",
      "/item?id=kb-9"
    ],
    "correctIndex": 1,
    "explanation": "id подставляется в сегмент в квадратных скобках, а оставшиеся значения query превращаются в параметры строки запроса.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "dynamic-routes"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "В продакшене ссылка в подвале на статическую страницу /pricing попадает в область видимости. Что делает Link до любого клика?",
    "options": [
      "Ждёт клика, а затем загружает всё",
      "Отклоняет переход до наведения курсора",
      "Загружает ресурсы страницы /pricing в фоне через prefetch",
      "Выполняет prefetch только после отправки"
    ],
    "correctIndex": 2,
    "explanation": "Видимые статические ссылки предзагружаются в продакшене, чтобы последующий переход ощущался мгновенным.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "performance"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "Список статей, отрисованный на сервере, сопоставляет посты компонентам Link без единого файла use client. Клик по одной из них всё равно приводит к мягкому переходу, потому что:",
    "options": [
      "Вся страница тайком стала клиентским компонентом",
      "Якоря в React всегда выполняют мягкий переход",
      "Браузер кэширует конечную страницу",
      "Фреймворк предоставляет Link как клиентский компонент"
    ],
    "correctIndex": 3,
    "explanation": "Импорт клиентского компонента фреймворка не превращает его серверного родителя в часть клиентского бандла.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "server-components"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "Находясь в начале /docs, пользователь нажимает Link на /docs#install. Что браузер делает с хешем?",
    "options": [
      "Переходит к якорю install на той же странице",
      "Игнорирует хеш и перезагружает страницу",
      "Предзагружает фрагмент как отдельную страницу",
      "Удаляет хеш из URL"
    ],
    "correctIndex": 0,
    "explanation": "Ссылки с хешем ведут на якоря внутри страницы, поэтому существующий документ прокручивается вместо маршрутизации.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "Клик средней кнопкой мыши по Link открывает новую вкладку. Почему это работает правильно?",
    "options": [
      "Link вручную вызывает window.open",
      "Отрисованный элемент — настоящий якорь с href, который браузер обрабатывает нативно",
      "Клик средней кнопкой преобразуется в router.push",
      "Предзагрузка заранее открывает вкладку"
    ],
    "correctIndex": 1,
    "explanation": "Настоящие якоря сохраняют нативные жесты браузера, которые сломал бы фальшивый Link на основе кнопки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "href у Link равен \"https://example.com/docs\". Какой переход произойдёт при клике?",
    "options": [
      "Клиентская маршрутизация на внутреннюю копию",
      "Перезапись во время сборки на /docs",
      "Обычный переход на внешний документ",
      "Предзагрузка внешнего сайта"
    ],
    "correctIndex": 2,
    "explanation": "Абсолютные внешние URL передаются браузеру, а не внутреннему маршрутизатору.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "Панель вкладок использует\n\n```\n<Link href=\"/tab/a\" scroll={false}>\n```\n\nчтобы сохранить внутреннюю прокрутку. Что сохраняется при клике?",
    "options": [
      "Вертикальная позиция предыдущей страницы",
      "Закреплённый подвал",
      "Уровень масштабирования браузера",
      "Ничего; отказ от прокрутки отключает шаг прокрутки наверх"
    ],
    "correctIndex": 3,
    "explanation": "scroll={false} отменяет стандартный сброс наверх для интерфейсов, которые сами управляют контейнерами прокрутки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "navigating"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Значения query в href, заданном объектом, содержат пробел:\n\n```\n\n{ q: \"hello world\" }\n\n```\n\nЧто содержит получившийся URL?",
    "options": [
      "Hello%20world, безопасно закодированный маршрутизатором",
      "Буквальный пробел",
      "Путь только из плюсов, ломающий маршрут",
      "Усечённая строка запроса"
    ],
    "correctIndex": 0,
    "explanation": "Структурированные href сериализуют и кодируют значения, избегая недопустимых URL из-за сырой интерполяции.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "Динамическая ссылка /reports попадает в область видимости в продакшене. Что prefetch прогревает до клика?",
    "options": [
      "Все данные динамического отчёта навсегда",
      "Оболочку маршрута до её границы загрузки, а не устаревшие итоговые данные",
      "Каждый связанный отчёт на странице",
      "Ничего, потому что динамические маршруты никогда не предзагружаются"
    ],
    "correctIndex": 1,
    "explanation": "Динамический prefetch по своей природе частичен: он прогревает навигационную оболочку, а данные остаются свежими на момент клика.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/link",
    "topics": [
      "linking",
      "loading-ui"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "Кнопка фильтра запускает код.\n\n```\n\nrouter.replace(`/catalog?sort=${value}`, { scroll: false })\n\n```\n\nЧто происходит с сеткой и прокруткой?",
    "options": [
      "Полная перезагрузка с переходом наверх",
      "Мягкий переход с повторной отрисовкой с новыми searchParams, а прокрутка остаётся на месте",
      "Меняется только текст адресной строки, данные остаются устаревшими",
      "Добавляется новая запись истории"
    ],
    "correctIndex": 1,
    "explanation": "Replace выполняет клиентский переход без добавления записи в историю и без сброса прокрутки, что подходит для обновлений в стиле фильтров.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "При наведении меню вызывает router.prefetch(\"/checkout\"). Последующий клик выигрывает, потому что:",
    "options": [
      "Данные оформления заказа заморожены навсегда",
      "Формы отправляются автоматически",
      "Маршрут был прогрет заранее, что снижает задержку перехода",
      "Кэш маршрутизатора обходится"
    ],
    "correctIndex": 2,
    "explanation": "Предзагрузка переносит работу над маршрутом раньше, поэтому клик срабатывает по уже прогретой полезной нагрузке.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "После редактирования профиля в клиентской форме при успехе вызывается router.refresh(). Имя в заголовке обновляется, но состояние формы сохраняется, потому что:",
    "options": [
      "Refresh перезагружает документ",
      "Форма была скрыта от React",
      "Cookie были очищены",
      "Серверные данные запрашиваются заново, а клиентское дерево сохраняется"
    ],
    "correctIndex": 3,
    "explanation": "Refresh инвалидирует кэши маршрутизатора и сервера для получения актуальных данных, не размонтируя клиентские компоненты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "Ссылка навигации на странице billing сравнивает usePathname() с \"/billing\". Что даёт сравнение?",
    "options": [
      "true, потому что текущий pathname равен /billing",
      "\"/invoices\", следующий маршрут",
      "null при каждом клиентском переходе",
      "Объект с полями pathname"
    ],
    "correctIndex": 0,
    "explanation": "Хук возвращает текущую строку пути, что позволяет просто проверять активное состояние.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "Для /search?q=react&page=2 клиентский компонент логирует useSearchParams().get(\"q\"). Что он выведет в лог?",
    "options": [
      "\"page\"",
      "\"react\"",
      "\"2\"",
      "null"
    ],
    "correctIndex": 1,
    "explanation": "Хук отдаёт актуальную строку запроса как параметры только для чтения, предназначенные для клиентского чтения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "Кнопка вызывает router.back() после успешного оформления заказа. Куда попадает пользователь?",
    "options": [
      "Всегда на главную страницу",
      "На обновлённую страницу оформления",
      "На предыдущую запись истории, как при жесте «Назад» в браузере",
      "На экран входа"
    ],
    "correctIndex": 2,
    "explanation": "Программный возврат повторяет перемещение по истории, используя предыдущую запись и восстановление её прокрутки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "Статически отрисованная при сборке страница использует useSearchParams без границы Suspense вокруг этого клиентского компонента. Что сообщает `next build`?",
    "options": [
      "Ничего; статические страницы отключаются автоматически",
      "Ошибку типов в layout",
      "Только предупреждение о производительности",
      "Ошибку об отсутствии Suspense для клиентского компонента, использующего параметры запроса"
    ],
    "correctIndex": 3,
    "explanation": "При статической генерации невозможно получить актуальные параметры запроса во время предварительной отрисовки, поэтому для потоковой передачи этой части нужна граница.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "streaming"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "Индикатору прогресса нужны события смены маршрута, как в Pages Router. Что команда использует в App Router вместо этого?",
    "options": [
      "Состояние transition/pending, отслеживающее переход к медленному сегменту",
      "router.events.on(\"routeChangeStart\")",
      "Исключительно window.onpopstate",
      "Метки времени Link onClick"
    ],
    "correctIndex": 0,
    "explanation": "App Router моделирует ожидающий переход через переходы React и границы загрузки вместо единого эмиттера событий.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "loading-ui"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "После перехода push с /a на /b и нажатия «Назад» куда возвращается прокрутка?",
    "options": [
      "Всегда к верху /a",
      "К позиции, которая была при уходе с /a",
      "К подвалу /b",
      "К случайному смещению из prefetch"
    ],
    "correctIndex": 1,
    "explanation": "Записи истории сохраняют позиции прокрутки, поэтому возврат восстанавливает то место, где был пользователь.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "linking"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "Серверная страница пытается использовать useRouter из next/navigation в файле без use client. Сборка падает, потому что:",
    "options": [
      "Маршрутизаторы нельзя использовать вместе со ссылками",
      "Серверные страницы вообще не могут читать URL",
      "Навигационные хуки требуют границы клиентского компонента",
      "next/navigation есть только в Pages"
    ],
    "correctIndex": 2,
    "explanation": "Состояние браузерного маршрутизатора существует только на клиенте, поэтому императивный переход должен находиться за границей use client.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/linking-and-navigating",
    "topics": [
      "navigating",
      "client-components"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "С конфигурацией { source: \"/blog/:slug\", destination: \"/posts/:slug\", permanent: true } GET-запрос на /blog/hello отвечает?",
    "options": [
      "200 с содержимым блога",
      "rewrite с сохранением /blog/hello в адресе",
      "редирект 308 на /posts/hello",
      "404, потому что :slug буквальный"
    ],
    "correctIndex": 2,
    "explanation": "Постоянные редиректы из конфигурации подставляют захваченные значения и используют кэшируемый постоянный статус для нового URL.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "Серверный компонент вызывает permanentRedirect(\"/new-home\") для перенесённой целевой страницы. Что получает браузер?",
    "options": [
      "307 на /new-home",
      "302 на /new-home",
      "200 с отрисовкой старой страницы",
      "308 на /new-home"
    ],
    "correctIndex": 3,
    "explanation": "Постоянный вариант сигнализирует о долговечном переносе кодом 308, сохраняя семантику метода запроса.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "Запрос к /api/data переписывается на https://backend.internal/data. Что показывает адресная строка?",
    "options": [
      "/api/data, а содержимое приходит из бэкенда",
      "https://backend.internal/data",
      "/data",
      "Предупреждение о цепочке редиректов"
    ],
    "correctIndex": 0,
    "explanation": "Внешние перезаписи проксируют незаметно, поэтому пользователи остаются на URL своего домена.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "Существует настоящий app/promo/page.tsx, а rewrite на этапе afterFiles отображает /promo на /sale. Что отдаёт GET /promo?",
    "options": [
      "Rewrite, перекрывающий файловую систему",
      "Настоящую страницу promo, потому что afterFiles выполняется только когда ни один файл не совпал",
      "Редирект на /sale",
      "Конфликт 409"
    ],
    "correctIndex": 1,
    "explanation": "afterFiles — это фаза заполнения пробелов, поэтому существующие страницы имеют приоритет.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "Ту же настоящую страницу затрагивает rewrite на этапе beforeFiles на /sale. Что теперь отдаёт GET /promo?",
    "options": [
      "Настоящую страницу",
      "Постоянный редирект",
      "Содержимое /sale по URL /promo",
      "Страницу резервного варианта"
    ],
    "correctIndex": 2,
    "explanation": "beforeFiles выполняется раньше проверки файловой системы, намеренно перекрывая настоящую страницу.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "Выполняется обработчик маршрута:\n\n```\n\nNextResponse.redirect(new URL(\"/home\", request.url))\n\n```\n\nДля запроса на shop.example.com/old чему равен Location?",
    "options": [
      "Относительный \"/home\"",
      "http://localhost:3000/home",
      "Undefined, потому что обработчикам нужны вручную заданные абсолютные пути",
      "https://shop.example.com/home"
    ],
    "correctIndex": 3,
    "explanation": "Привязка к request.url даёт абсолютный Location на источнике запроса.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "route-handlers"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "Серверное действие сохраняет заказ, а затем вызывает redirect(\"/orders/9\"). Что делает обновление страницы результата?",
    "options": [
      "Загружает представление заказа, не повторяя изменение",
      "Повторно отправляет форму заказа",
      "Возвращает к форме",
      "Дублирует заказ"
    ],
    "correctIndex": 0,
    "explanation": "Редирект после POST превращает последующий запрос в безопасный GET, поэтому обновления страницы лишь идемпотентно её показывают.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "server-actions"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "Неаутентифицированный серверный компонент вызывает redirect(\"/login?next=/billing\"). Каков ответ?",
    "options": [
      "Встроенная форма входа с кодом 200",
      "Временный редирект с параметром next в строке запроса",
      "Rewrite на /login",
      "Страница billing с предупреждением"
    ],
    "correctIndex": 1,
    "explanation": "redirect() прерывает отрисовку кодом 307 на указанный относительный адрес вместе с его строкой запроса.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Proxy перенаправляет запросы /en/* без cookie на /en/login до маршрутизации. Что получает подходящий запрос?",
    "options": [
      "Отрисовку страницы, а затем клиентский редирект",
      "Rewrite на содержимое страницы входа",
      "Немедленный редирект из кода proxy",
      "404 от маршрутизатора"
    ],
    "correctIndex": 2,
    "explanation": "Proxy выполняется до маршрута, поэтому его ответ с редиректом прерывает отрисовку.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "middleware"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "Редирект в конфигурации использует permanent: false с /event на /event-2026. Как его воспринимают браузеры и кэши?",
    "options": [
      "Постоянный и неизменяемый",
      "Rewrite, скрывающий место назначения",
      "Недопустимый, потому что по умолчанию редиректы должны быть постоянными",
      "Временный, поэтому сопоставление можно позже безопасно изменить"
    ],
    "correctIndex": 3,
    "explanation": "Непостоянные редиректы не кэшируются как долговременный перенос, что сохраняет гибкость для кампаний.",
    "docUrl": "https://nextjs.org/docs/app/guides/redirecting",
    "topics": [
      "redirects-rewrites",
      "configuration"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "app/page.tsx (серверный) импортирует app/widget.tsx с пометкой \"use client\" и передаёт { title: \"Hi\" }. Где выполняется Widget?",
    "options": [
      "Полностью на сервере, включая его хуки",
      "Только во время статической генерации",
      "Нигде, пока пользователь не кликнет",
      "Как клиентский лист, получающий сериализуемые пропсы"
    ],
    "correctIndex": 3,
    "explanation": "Директива создаёт границу, поэтому Widget гидрируется в браузере с пропом title, сериализованным с сервера.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "Серверная страница пытается передать открытый объект соединения с базой данных клиентскому бейджу. Что произойдёт?",
    "options": [
      "Граница отвергает несериализуемые пропсы; передавайте простые данные",
      "Это работает, потому что объекты сериализуются полностью",
      "Соединение пересоздаётся в браузере",
      "React предупреждает, но отправляет код сокета"
    ],
    "correctIndex": 0,
    "explanation": "Через границу передаются только сериализуемые структуры, поэтому сначала извлеките нужные поля на сервере.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "app/chart.tsx помечен \"use client\" и импортирует ./db, чтобы напрямую запрашивать строки. Что сообщает сборка?",
    "options": [
      "Успех; клиентский код может обращаться к базе данных",
      "Ошибка, потому что db — серверный код, попавший в клиентский граф",
      "Автоматическое преобразование db в маршрут API",
      "Предупреждение только в режиме разработки"
    ],
    "correctIndex": 1,
    "explanation": "Клиентские модули не могут импортировать серверные реализации, поэтому получение данных нужно перенести в серверный родитель или обработчик.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "Серверный макет рендерит <ClientShell>{serverArticle}</ClientShell>, где serverArticle собирается в файле макета. Где выполняется запрос данных статьи?",
    "options": [
      "В браузере внутри ClientShell",
      "В сервис-воркере",
      "На сервере при сборке children для клиентской обёртки",
      "После гидратации через эффект"
    ],
    "correctIndex": 2,
    "explanation": "children, переданные из серверного родителя, выполняются на сервере, прежде чем пересечь границу как отрендеренное содержимое.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "app/page.tsx импортирует тяжёлую библиотеку графиков только для преобразования строк на сервере и передаёт простые массивы небольшому клиентскому графику. Каково влияние на браузерный бандл?",
    "options": [
      "Тяжёлая библиотека отправляется каждому посетителю",
      "Удваивается из-за дублирования",
      "Не определено, пока не проанализировано",
      "Минимально, потому что серверные импорты не попадают в клиентский бандл"
    ],
    "correctIndex": 3,
    "explanation": "Выполнение преобразований на сервере — стандартный способ использовать тяжёлые библиотеки без затрат на клиенте.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "performance"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "Серверная страница передаёт функцию серверного действия как проп клиентской форме. Почему это разрешено, хотя обычные функции — нет?",
    "options": [
      "Серверные действия — это ссылки фреймворка, которые клиент может вызвать по сети",
      "Функции сериализуются как строки",
      "Форма становится серверным компонентом",
      "Пропсы вычисляются в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Действия пересекают границу как вызываемые ссылки — спроектированное исключение из правил передачи простых данных в пропсах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "server-actions"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "app/page.tsx (серверный) рендерит\n\n```\n<Sidebar>{title}</Sidebar>\n```\n\nгде Sidebar — серверный компонент, импортирующий ./menu-data. Где выполняется запрос меню?",
    "options": [
      "В браузере после монтирования",
      "На сервере как часть серверного дерева",
      "Только при клике на боковую панель",
      "В кэше клиентского маршрутизатора"
    ],
    "correctIndex": 1,
    "explanation": "Прямая серверная композиция сохраняет всё поддерево выполняемым на сервере.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "Компонент вызывает window.addEventListener без директивы в файле страницы. В App Router эта страница — серверный компонент, поэтому сборка?",
    "options": [
      "Разрешает это, потому что window полифилится",
      "Автоматически переносит компонент на клиент",
      "Завершается ошибкой, потому что браузерные глобальные объекты и хуки недоступны на сервере",
      "Только предупреждает в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Интерактивность нужно вынести в клиентский компонент, а не полагаться на автоматическое преобразование.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "Импорт server-only в начале модуля данных и последующий импорт этого модуля из клиентского файла даёт?",
    "options": [
      "Молчаливый успех с удалённой защитой",
      "Автоматическую генерацию маршрута API",
      "Шифрование содержимого модуля",
      "Ошибку сборки, выявляющую нарушение границы"
    ],
    "correctIndex": 3,
    "explanation": "Защита существует именно для того, чтобы громко падать, когда серверный код просачивается в сторону браузера.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "client-components"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "Асинхронная серверная страница ожидает db.products() и сопоставляет строки с <Price products={rows} />, где rows — простые объекты. Что получает клиентский компонент Price?",
    "options": [
      "Сериализованные данные товаров, которые он может рендерить и с которыми может взаимодействовать",
      "Живые курсоры базы данных",
      "Серверные функции, использованные для запроса",
      "Ничего, пока гидратация не запросит снова"
    ],
    "correctIndex": 0,
    "explanation": "Простые данные результата — это предполагаемая полезная нагрузка, передаваемая интерактивным листьям.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/server-and-client-components",
    "topics": [
      "server-components",
      "data-fetching"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "Большая страница статьи рендерится на сервере, но её кнопке «нравится» нужен useState. Каково наименьшее корректное изменение?",
    "options": [
      "Вынести кнопку в отдельный клиентский файл-лист",
      "Добавить use client в файл страницы",
      "Преобразовать тело статьи в клиентский код",
      "Перенести получение данных в кнопку"
    ],
    "correctIndex": 0,
    "explanation": "Опускание границы до интерактивного листа сохраняет статью на сервере и минимизирует отправляемый JS.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "app/shell.tsx (\"use client\") импортирует app/data-row.tsx без директивы, а data-row импортирует библиотеку графиков. Что отправляется в браузер?",
    "options": [
      "Только исходный код shell.tsx",
      "Shell вместе с data-row и библиотекой графиков как клиентский граф",
      "Ничего, потому что у data-row не было директивы",
      "Только библиотека графиков с CDN"
    ],
    "correctIndex": 1,
    "explanation": "Импорты ниже границы транзитивно попадают в клиентский бандл, независимо от директивы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "performance"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "Серверная страница передаёт\n\n```\nonClick={() => db.log()}\n```\n\nв проп клиентской кнопки. Что сообщает граница?",
    "options": [
      "Успех, функции прекрасно сериализуются",
      "Автоматическое преобразование в серверное действие",
      "Ошибку: несериализуемый проп пересекает границу от сервера к клиенту",
      "Предупреждение только при клике"
    ],
    "correctIndex": 2,
    "explanation": "Замыкания не могут пересекать границу по значению; используйте ссылку на серверное действие или обычный сериализуемый проп.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "Клиентский аккордеон оборачивает серверный отрендеренный контент статьи, переданный как children. Где была получена статья?",
    "options": [
      "В аккордеоне после монтирования",
      "В обработчике маршрута, автоматически созданном для неё",
      "Нигде; children не могут нести полученный контент",
      "В серверном родителе, а затем передана через границу как отрендеренные children"
    ],
    "correctIndex": 3,
    "explanation": "Композиция позволяет интерактивному обрамлению окружать серверный контент без импорта серверных модулей на клиенте.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "Переключатель темы с \"use client\" в корневом макете сохраняет состояние тёмного режима при навигации между дочерними страницами, потому что:",
    "options": [
      "Общий клиентский макет остаётся смонтированным при мягкой навигации",
      "Состояние хранится в cookie",
      "Каждая страница заново читает localStorage при монтировании",
      "Макеты — это статический HTML"
    ],
    "correctIndex": 0,
    "explanation": "Смонтированные предки сохраняют клиентское состояние при смене дочерних маршрутов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "layouts"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "Серверный компонент импортирует клиентский компонент Tabs и передаёт tabsdata как простые массивы. Tabs гидрируется, потому что его файл начинается с?",
    "options": [
      "\"use server\"",
      "\"use client\"",
      "Директива никогда не нужна для гидратации",
      "\"use cache\""
    ],
    "correctIndex": 1,
    "explanation": "Директива в самом модуле Tabs делает его клиентской границей внутри серверной страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Клиентский файл импортирует node:fs, чтобы прочитать конфигурацию на уровне модуля. Результат продакшен-сборки?",
    "options": [
      "Успех; Node API полифилятся",
      "Преобразует fs в вызов fetch",
      "Ошибка, потому что встроенные модули Node недоступны в браузерном бандле",
      "Падает только в режиме разработки"
    ],
    "correctIndex": 2,
    "explanation": "Код клиентского графа выполняется в браузерах, где API файловой системы не существует, поэтому сборщик его отвергает.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "Клиентский счётчик показывает 5 в серверном HTML, а после гидратации до первого клика всё ещё показывает 5. Это потому, что:",
    "options": [
      "Инициализаторы useState выполняются только на клиенте после загрузки",
      "Счётчик был преобразован в статический HTML",
      "Гидратация была полностью пропущена",
      "Гидратация воспроизводит начальное состояние из серверного рендера"
    ],
    "correctIndex": 3,
    "explanation": "Клиентские компоненты один раз рендерятся на сервере для первого отображения, а затем гидрируются с совпадающим начальным состоянием.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "Страница Pages Router использует useState без какой-либо директивы. Это работает, потому что:",
    "options": [
      "Страницы Pages Router по умолчанию являются клиентскими компонентами",
      "Директивы необязательны и в страницах App Router",
      "useState был полифилен маршрутизатором",
      "Файл на самом деле является серверным компонентом"
    ],
    "correctIndex": 0,
    "explanation": "Директива существует только для выхода из серверного поведения App Router по умолчанию; страницы Pages изначально клиентские.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "pages-router"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "Клиентский виджет импортирует файл серверного компонента, чтобы отрендерить его внутри себя. Каково правильное переустройство?",
    "options": [
      "Оставить импорт; границы носят рекомендательный характер",
      "Отрендерить серверный компонент в серверном родителе и передать его как children",
      "Добавить use server в виджет",
      "Переместить виджет в public"
    ],
    "correctIndex": 1,
    "explanation": "Серверный контент должен собираться вне клиентского графа и передаваться как уже отрендеренные children.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/directives/use-client",
    "topics": [
      "client-components",
      "server-components"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "Странице нужны товар и отзывы, оба независимы:\n\n```\nconst [p, r] = await Promise.all([fetchProduct(id), fetchReviews(id)]);\n```\n\nКак выполняются запросы?",
    "options": [
      "Строго один за другим",
      "Параллельно, оба запущены до ожидания",
      "Только если компонент клиентский",
      "Отзывы ждут рендера товара"
    ],
    "correctIndex": 1,
    "explanation": "Promise.all запускает независимую работу вместе, устраняя избегаемый водопад.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "Страница вызывает preload(id) без await, рендерит заголовок, а дочерний компонент ожидает getItem(id), построенный с помощью React cache(). Зачем preload?",
    "options": [
      "Чтобы дважды запросить заново ради согласованности",
      "Чтобы отключить мемоизацию",
      "Чтобы запустить запрос во время работы над заголовком, и дочерний await разрешился раньше",
      "Чтобы перенести запрос в браузер"
    ],
    "correctIndex": 2,
    "explanation": "Предзагрузка перекрывает сетевую задержку рендерингом, а cache() гарантирует, что обе стороны разделяют один результат.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Два соседних серверных компонента запрашивают один и тот же URL товара с идентичными опциями GET в одном рендере. Сколько сетевых запросов произойдёт?",
    "options": [
      "Два, по одному на компонент",
      "Ноль, потому что соседние компоненты разделяют пропсы",
      "Один на вкладку браузера",
      "Один, благодаря мемоизации запросов"
    ],
    "correctIndex": 3,
    "explanation": "Идентичные GET мемоизируются в пределах прохода рендера, схлопывая дубликаты в один запрос.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "caching"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "Страница должна получить пользователя, а затем его заказы, используя id пользователя. Ожидание пользователя сначала — это?",
    "options": [
      "Необходимо, потому что заказы зависят от результата пользователя",
      "Ошибка, которую исправляет Promise.all",
      "Требуется только в клиентских компонентах",
      "Избегаемо путём запроса заказов без фильтра"
    ],
    "correctIndex": 0,
    "explanation": "Зависимые запросы не могут начаться, пока не появятся их входные данные, поэтому последовательность неизбежна, а не случайна.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "Серверный запрос возвращает статус 500 с телом ошибки в JSON, а код никогда не проверяет res.ok. Что, скорее всего, отрендерит страница?",
    "options": [
      "Границу ошибок автоматически",
      "Поля ошибки так, будто это данные товара",
      "Пустую страницу от React",
      "Редирект на /500"
    ],
    "correctIndex": 1,
    "explanation": "fetch разрешается даже при ошибках HTTP, поэтому непроверенный код принимает полезную нагрузку ошибки за успешные данные.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "error-handling"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "Серверная страница запускает fetch(url) без await и передаёт промис клиентскому компоненту, использующему use(). Что покажет клиент?",
    "options": [
      "Навсегда undefined",
      "Исходный код сервера",
      "Заглушку на время приостановки, затем разрешённые данные",
      "Ошибку гидратации по замыслу"
    ],
    "correctIndex": 2,
    "explanation": "Передача выполняющегося промиса позволяет клиенту приостановиться на том же запросе, запущенном сервером.",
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
    "question": "Клиентский компонент панели управления использует SWR для опроса уведомлений каждые 30 секунд, а маркетинговые страницы получают данные на сервере. Разделение оправдано, потому что:",
    "options": [
      "SWR требуется фреймворком",
      "Серверное получение данных не умеет читать URL",
      "Опрос отключает статическую генерацию повсюду",
      "Живые данные каждого пользователя подходят для клиентского получения; публичный контент подходит для серверного рендеринга"
    ],
    "correctIndex": 3,
    "explanation": "Потребности в свежести и персонализации различаются по поверхностям, поэтому и сторона получения данных должна различаться.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "client-components"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "Макет один раз получает пользователя сессии через кэширующий помощник, и каждая страница настроек читает того же помощника. Сколько базовых запросов выполняется за один запрос?",
    "options": [
      "Один, разделённый через cache()",
      "Один на страницу плюс один на макет",
      "Ноль, потому что макеты не умеют получать данные",
      "Два, потому что мемоизация действует на компонент"
    ],
    "correctIndex": 0,
    "explanation": "Оборачивание запроса в React cache() разделяет результат по всему дереву рендера.",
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
    "question": "Медленный компонент рекомендаций получает данные внутри себя под Suspense, а контент героя над ним статичен. Что посетители увидят первым?",
    "options": [
      "Ничего, пока рекомендации не завершатся",
      "Героя сразу, с заглушкой только вокруг рекомендаций",
      "Ошибку для всей страницы",
      "Скелетон рекомендаций, заменяющий героя"
    ],
    "correctIndex": 1,
    "explanation": "Получение данных на уровне компонента с близкой границей позволяет стримить быстрые секции, не дожидаясь медленных.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fetching-data",
    "topics": [
      "data-fetching",
      "streaming"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "После мутации через серверное действие страница должна показать свежие серверные данные. Действие обычно вызывает revalidatePath, потому что:",
    "options": [
      "Клиентское получение данных запрещено после мутаций",
      "Действия не могут возвращать данные",
      "Кэшированные серверные чтения нуждаются в инвалидации, чтобы отразить запись",
      "Маршрутизатор нужно пересобрать"
    ],
    "correctIndex": 2,
    "explanation": "Записи должны инвалидировать чтения, которые иначе отдавали бы устаревший кэшированный контент.",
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
    "question": "Два компонента в одном рендере запрашивают https://api.example.com/config с cache: \"force-cache\". Что произойдёт при втором запросе в той же последовательности запросов в продакшене?",
    "options": [
      "Отправляется второй сетевой запрос",
      "Ответ отклоняется как дубликат",
      "Мемоизированный/кэшированный ответ переиспользуется без нового запроса",
      "Страница становится динамической"
    ],
    "correctIndex": 2,
    "explanation": "Идентичные запросы схлопываются благодаря мемоизации и записи в Data Cache с force-cache, созданной первым запросом.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "Хелпер getMenu(locale) с \"use cache\" вызывается с \"en\", а затем с \"fr\" в одном развёртывании. Сколько базовых запросов выполнится максимум?",
    "options": [
      "Всего один, побеждает первый язык",
      "Неограниченно, кэширование игнорирует аргументы",
      "Ноль после первой сборки",
      "Один на каждый уникальный аргумент, пока запись свежая"
    ],
    "correctIndex": 3,
    "explanation": "Сериализованные аргументы образуют отдельные ключи записей, поэтому каждый язык вычисляется один раз и кэшируется независимо.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "Страница рендерит Date.now(), но также читает headers(). Почему в продакшене каждый запрос свежий?",
    "options": [
      "headers() — динамический API, выводящий маршрут из-под статического кэширования",
      "Date.now отключает кэширование",
      "Статические маршруты никогда не кэшируются",
      "Часы обходят кэш React"
    ],
    "correctIndex": 0,
    "explanation": "Зависящие от запроса входные данные вынуждают динамический рендеринг, поэтому данные, собранные при сборке, нельзя переиспользовать для всех посетителей.",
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
    "question": "Статическая страница, предрендеренная при сборке, показывает всем посетителям метку времени сборки до ревалидации. Какой кэш хранит этот рендер?",
    "options": [
      "Только HTTP-кэш браузера",
      "Full Route Cache, хранящий статический ответ",
      "Мемоизация запросов",
      "Кэш оптимизатора изображений"
    ],
    "correctIndex": 1,
    "explanation": "Full Route Cache отдаёт идентичный предрендеренный результат, поэтому значение времени сборки сохраняется.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "static-generation"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "Записи с тегом \"products\" кэшированы на трёх страницах. Вызывается revalidateTag(\"products\"). Что обновится при следующем обращении?",
    "options": [
      "Только страница, вызвавшая функцию",
      "Весь серверный кэш, включая сессии",
      "Все записи с тегом products",
      "Ничего, тегам нужны ещё вызовы путей"
    ],
    "correctIndex": 2,
    "explanation": "Инвалидация по тегу работает по группам и разом помечает устаревшими все подходящие записи во всех маршрутах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "Мягкий переход на другую страницу и нажатие кнопки «Назад» мгновенно возвращает к ранее просмотренной странице. Какой слой обеспечивает такую скорость?",
    "options": [
      "Кэш запросов к базе данных",
      "Кэш изображений",
      "Предзагрузка через сервис-воркер",
      "Клиентский Router Cache, хранящий данные посещённого маршрута"
    ],
    "correctIndex": 3,
    "explanation": "Сохранённые на клиенте данные посещённых маршрутов позволяют при навигации по истории переиспользовать ранее построенное дерево.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "navigating"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "cacheLife(\"hours\") применяется к хелперу статистики. По сравнению с \"days\" его записи, как ожидается, будут…",
    "options": [
      "Истекать раньше, соответствуя более короткому профилю свежести",
      "Никогда не истекать",
      "Кэшироваться только в браузере",
      "Пропускать инвалидацию по тегам"
    ],
    "correctIndex": 0,
    "explanation": "Профили задают разные окна устаревания, поэтому почасовые данные обновляются чаще ежедневных.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "revalidation"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "Функция с \"use cache\" возвращает заказы текущего пользователя, а ключом служит только имя функции. Чем рискуют два авторизованных пользователя?",
    "options": [
      "Двойным числом попаданий в кэш",
      "Тем, что увидят заказы того пользователя, которые закэшировались первыми, если идентичность не входит в ключ",
      "Автоматическим разделением по пользователям средствами фреймворка",
      "Ошибкой сборки в продакшене"
    ],
    "correctIndex": 1,
    "explanation": "Общее кэширование без ключей, учитывающих идентичность, угрожает корректности и приватности данных отдельных пользователей.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "cookies"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "```\nfetch(url, { cache: \"force-cache\" })\n```\n\nвпервые вызывается при сборке для эндпоинта конфигурации. Более поздний запрос в продакшене переиспользует его, потому что:",
    "options": [
      "Браузеры кэшируют серверные запросы",
      "React мемоизирует между процессами",
      "Data Cache сохраняет ответ между запросами",
      "URL добавляется в публичные ресурсы"
    ],
    "correctIndex": 2,
    "explanation": "force-cache сохраняет ответ в серверном Data Cache для переиспользования последующими рендерами.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "В пределах одного рендера getUser(), обёрнутый в React cache(), вызывается из layout и page. Сколько базовых запросов пользователя выполнится?",
    "options": [
      "Один на компонент",
      "Ноль, cache() запрашивает сам себя",
      "Один на навигацию навсегда",
      "Всего один для этого запроса"
    ],
    "correctIndex": 3,
    "explanation": "React cache мемоизирует в пределах запроса, поэтому все потребители разделяют первое вычисление.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/caching",
    "topics": [
      "caching",
      "data-fetching"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "Server Action обновляет пост, а затем вызывает revalidatePath(\"/blog/[slug]\", \"page\"). Какие страницы перегенерируются при следующем посещении?",
    "options": [
      "Только буквальный URL /blog/[slug]",
      "Только главная страница",
      "Каждый маршрут приложения",
      "Все сгенерированные страницы постов блога, соответствующие шаблону"
    ],
    "correctIndex": 3,
    "explanation": "Динамический шаблон нацелен на перегенерацию всего семейства сгенерированных страниц постов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "После revalidateTag(\"products\") следующий посетитель списка товаров увидит?",
    "options": [
      "Перегенерированные данные товаров, полученные заново",
      "Устаревшие товары до следующего развёртывания",
      "404 для страниц с тегом",
      "Имя тега, отрендеренное как контент"
    ],
    "correctIndex": 0,
    "explanation": "Инвалидированные записи с тегом перегенерируются по требованию при следующем обращении.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "Вебхук POST /api/revalidate проверяет секретный заголовок, а затем вызывает revalidatePath(\"/news\"). Что получит запрос с неверным секретом?",
    "options": [
      "Успешную инвалидацию в любом случае",
      "Отказ без инвалидации, потому что проверка не прошла",
      "Редирект на /news",
      "Содержимое страницы новостей"
    ],
    "correctIndex": 1,
    "explanation": "Аутентификация вебхуков служит защитой, не позволяющей посторонним вызывать постоянную перестройку кэша.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "route-handlers"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "Страницу с ISR и revalidate 60 запрашивают при t=61, а затем ещё раз после завершения фоновой работы. Что увидят два посетителя?",
    "options": [
      "Оба увидят совершенно новый контент с блокировкой",
      "Первый увидит 404, второй — контент",
      "Первый мгновенно увидит устаревший контент, второй — перегенерированный",
      "Оба навсегда увидят версию времени сборки"
    ],
    "correctIndex": 2,
    "explanation": "Стратегия «сначала устаревшее, затем ревалидация» отдаёт устаревшую копию первой, а для последующих запросов подставляет перегенерированную.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "Товар присутствует в кэшированном запросе с тегом \"catalog\" и в заголовке, тоже помеченном \"catalog\". Один revalidateTag(\"catalog\") обновит?",
    "options": [
      "Только ответ запроса, но не отрендеренные страницы",
      "Только заголовок",
      "Ничего, пока не истекут таймеры",
      "Обе поверхности с этим тегом при их следующих рендерах"
    ],
    "correctIndex": 3,
    "explanation": "Группы тегов объединяют все зависимые записи, независимо от того, какой компонент их получил.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "caching"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "Серверное действие сохраняет изменение настроек и ревалидирует путь, но открытая вкладка всё ещё показывает старые значения, пока:",
    "options": [
      "Обновление или навигация не запросят данные маршрута заново",
      "Вкладка не закроется навсегда",
      "Сервер не перезапустится",
      "CSS не перекомпилируется"
    ],
    "correctIndex": 0,
    "explanation": "Инвалидация влияет на будущие запросы; смонтированным клиентским деревьям нужно обновление, чтобы получить новые данные.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "navigating"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "revalidatePath(\"/dashboard\", \"page\") выполняется после действия с оплатой. Конечная страница оплаты перегенерируется при следующем посещении, а страницы «О нас»?",
    "options": [
      "Тоже перегенерируются",
      "Не затрагиваются, потому что инвалидация ограничена страницей",
      "Вернут 404",
      "Потеряют свои макеты"
    ],
    "correctIndex": 1,
    "explanation": "Область действия страницы ограничивает последствия конечной страницей указанного маршрута.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "Запрос использует.\n\n```\n\nnext: { revalidate: 30, tags: [\"menu\"] }\n\n```\n\nПроходит тридцать секунд без инвалидации тега. Следующий запрос?",
    "options": [
      "Должен ждать повторного развёртывания",
      "Выбросит ошибку, потому что теги истекли",
      "Перегенерирует после отдачи или получения свежих данных в соответствии с окном устаревания",
      "Прочитает тег как данные"
    ],
    "correctIndex": 2,
    "explanation": "Истечение по времени и теги — независимые триггеры перегенерации одной и той же записи.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "data-fetching"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Редактор меняет контент во внешней CMS без вебхука. Страница ISR в конце концов обновляется, потому что:",
    "options": [
      "CMS отправляет данные в браузеры",
      "Теги автоматически обнаруживают внешние правки",
      "Статические страницы напрямую опрашивают CMS",
      "Истекает интервал ревалидации и перегенерация запрашивает данные заново"
    ],
    "correctIndex": 3,
    "explanation": "Ревалидация по времени служит страховкой для изменений, инициированных не приложением.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/revalidating",
    "topics": [
      "revalidation",
      "isr"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "Мутирующее действие обновляет базу данных, ревалидирует путь списка, а затем перенаправляет на него. Что покажет страница назначения?",
    "options": [
      "Свежие данные, потому что инвалидация выполняется до рендера после редиректа",
      "Кэшированные данные до мутации",
      "Ошибку из-за редиректа после записи",
      "Снова форму"
    ],
    "correctIndex": 0,
    "explanation": "Порядок, при котором инвалидация идёт до последующего GET, гарантирует, что просматриваемая страница отражает запись.",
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
    "question": "Сборка предрендерит маркетинговую страницу без динамических API. В продакшене результат сборки помечает её как статическую, то есть запросы обслуживаются из?",
    "options": [
      "Предрендеренных данных без повторного рендеринга",
      "Свежего серверного рендера для каждого посетителя",
      "Только кэша браузера",
      "Клиентской реплики"
    ],
    "correctIndex": 0,
    "explanation": "Статические маршруты пропускают рендеринг на каждый запрос, потому что их данные уже существуют с момента сборки.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "output: \"export\" и удалённый Image с оптимизацией по умолчанию на странице. `next build`?",
    "options": [
      "Успешно завершится молча, с оптимизированными изображениями",
      "Выдаст ошибку/напомнит, что оптимизатору изображений нужен unoptimized или собственный loader для экспорта",
      "Превратит изображение в route handler",
      "Автоматически скачает изображение в public"
    ],
    "correctIndex": 1,
    "explanation": "Оптимизация во время запроса не может работать на статическом хостинге, поэтому для экспорта нужно отказаться от неё или предоставить loader.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "images"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "Страница читает (await headers()).get(\"x-region\"), чтобы выбрать контент. Каков её тип в продакшене?",
    "options": [
      "Полностью статический",
      "Только клиентский",
      "Динамический, потому что заголовок меняется от запроса к запросу",
      "Только для экспорта"
    ],
    "correctIndex": 2,
    "explanation": "Заголовки, зависящие от запроса, невозможно знать при сборке, поэтому такие маршруты рендерятся динамически.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "headers"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "Статически сгенерированная страница содержит клиентский счётчик. Посетитель может нажимать на счётчик, потому что:",
    "options": [
      "Статические страницы не поставляют JavaScript",
      "Счётчик повторно рендерится на сервере при каждом клике",
      "Статическая генерация включает SPA-фолбэк",
      "Клиентские компоненты гидрируются поверх предрендеренного HTML"
    ],
    "correctIndex": 3,
    "explanation": "«Статический» относится к созданию HTML, а не к отсутствию клиентской интерактивности.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "generateStaticParams перечисляет локали \"en\" и \"fr\" для app/[lang]/page.tsx. После сборки какие ответы отдаются из предрендеренных данных?",
    "options": [
      "/en и /fr",
      "Только /en",
      "Любой язык, который предпочитает посетитель",
      "Никакие до первого запроса"
    ],
    "correctIndex": 0,
    "explanation": "Каждая перечисленная комбинация создаёт конкретную предрендеренную страницу.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "dynamic-routes"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "После `next build` с output export на какую папку указывает статический хостинг?",
    "options": [
      ".next/server",
      "out/",
      "public/",
      "Корень проекта"
    ],
    "correctIndex": 1,
    "explanation": "Экспорт записывает самодостаточный статический сайт в out/, готовый для любого хостинга статических файлов.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "deployment"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "Страница ветвится по searchParams.q, чтобы показать результаты. При сборке её тип становится?",
    "options": [
      "Статическим для пустого запроса",
      "Автоматически клиентским компонентом",
      "Динамическим, потому что q приходит с каждым запросом",
      "Маршрутом только для экспорта"
    ],
    "correctIndex": 2,
    "explanation": "Неограниченные значения строки запроса нельзя предрендерить, поэтому маршрут рендерится на каждый запрос.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "navigating"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "```\nexport const dynamic = \"force-static\"\n```\n\nдобавлено на страницу, получающую данные через fetch. Как в продакшене трактуется результат fetch?",
    "options": [
      "Запрашивается заново для каждого посетителя",
      "Отправляется только в браузер",
      "Блокируется роутером",
      "Кэшируется как статические данные сборки"
    ],
    "correctIndex": 3,
    "explanation": "Значение force-static утверждает, что данные маршрута относятся ко времени сборки, и активно кэширует его запросы.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "caching"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Статическая оболочка показывает имя пользователя, полученное на клиенте после загрузки. Имени не было в результате сборки, потому что:",
    "options": [
      "Пользовательские данные должны приходить на клиент на общей статической странице",
      "Сборки не могут содержать текст",
      "Имена шифруются при сборке",
      "Статические страницы полностью запрещают персонализацию"
    ],
    "correctIndex": 0,
    "explanation": "Общие предрендеры исключают идентичность; клиентские дополнения персонализируют её после доставки.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation",
      "client-components"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "generateStaticParams каталога возвращает 500 слагов, и сборка тратит минуты на генерацию страниц. Что определяет стоимость?",
    "options": [
      "Скорость гидрирования в браузере",
      "Создание 500 конкретных предрендеров во время сборки",
      "Промахи кэша CDN",
      "Размер клиентского кэша роутера"
    ],
    "correctIndex": 1,
    "explanation": "Время сборки растёт с числом перечисленных маршрутов, потому что каждый рендерится заранее.",
    "docUrl": "https://nextjs.org/docs/app/guides/static-exports",
    "topics": [
      "static-generation"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "Страница экспортирует revalidate = 45 и показывает счётчик сборки. Какие счётчики покажут посещения в t=0, t=20, t=46 и после регенерации?",
    "options": [
      "0, 20, 46, 46 с блокировкой на 46",
      "0, 0, 0 с отдачей устаревшего содержимого, затем регенерированное значение",
      "0, 20, 46, 47 все свежие с блокировкой",
      "0 до повторного развёртывания"
    ],
    "correctIndex": 1,
    "explanation": "Внутри окна отдаётся кэшированная копия; первый запрос после истечения срока отдаёт устаревшую версию и запускает регенерацию для следующего.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "Экспортируется revalidate = false, а база данных меняется. Посетители увидят новые данные только после?",
    "options": [
      "Автоматически через 45 секунд",
      "Их следующего клика",
      "Повторного развёртывания или явной инвалидации по требованию",
      "Истечения срока кэша браузера"
    ],
    "correctIndex": 2,
    "explanation": "Значение false отключает регенерацию по таймеру, поэтому актуальность требует пересборки или намеренной инвалидации.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "Что делает revalidate = 0 на странице погоды при каждом посещении?",
    "options": [
      "Бесконечно отдаёт погоду, зафиксированную при сборке",
      "Регенерирует только в фоне",
      "Возвращает статический экспорт",
      "Рендерит свежие серверные данные на каждый запрос"
    ],
    "correctIndex": 3,
    "explanation": "Ноль отключает окно ISR, фактически запрашивая динамический рендеринг.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "После развёртывания запрашивается новый slug /posts/launch при dynamicParams по умолчанию. Он генерируется, а затем:",
    "options": [
      "Кэшируется и подчиняется сроку ISR маршрута",
      "Удаляется после одного просмотра",
      "Отдаётся только запросившему навсегда без кэширования",
      "Перенаправляется на статический соседний маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Генерация по требованию попадает в тот же жизненный цикл кэша ISR, что и страницы, собранные при сборке.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "dynamic-routes"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "В момент t=10 внутри окна в 600s вебхук вызывает revalidateTag для тега страницы. Что увидит следующий запрос?",
    "options": [
      "Старое содержимое до t=600",
      "Свежее регенерированное содержимое, потому что инвалидация по требованию обходит таймер",
      "Страницу-триггер 404",
      "Только ответ вебхука"
    ],
    "correctIndex": 1,
    "explanation": "Инвалидация по требованию ускоряет регенерацию независимо от состояния таймера.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "Та же конфигурация ISR развёртывается как output: \"export\" на файловый хостинг. Регенерация после истечения срока?",
    "options": [
      "Работает из статических файлов",
      "Происходит в браузере каждого посетителя",
      "Не может выполняться, потому что нет сервера для регенерации",
      "Запускает сборку в GitHub Actions"
    ],
    "correctIndex": 2,
    "explanation": "ISR нужна среда выполнения, чтобы перерендерить истёкшие маршруты; статический экспорт застывает на результате сборки.",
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
    "question": "Два посетителя приходят сразу после истечения срока. Что обычно получит второй, если регенерация уже завершилась?",
    "options": [
      "Всегда ту же устаревшую копию",
      "Скелет загрузки навсегда",
      "Редирект на главную",
      "Регенерированную страницу"
    ],
    "correctIndex": 3,
    "explanation": "Как только фоновая регенерация завершится, кэш содержит свежие данные для последующих запросов.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "Страница каталога использует revalidate = 3600, а редакторы ежечасно публикуют исправления через вебхук с тегом. Какова типичная актуальность?",
    "options": [
      "В худшем случае часовая, но изменения, помеченные вебхуком, появляются при следующем запросе после инвалидации",
      "Всегда ровно один час",
      "Никогда, потому что теги навсегда переопределяют таймеры",
      "В реальном времени на каждое нажатие клавиши"
    ],
    "correctIndex": 0,
    "explanation": "Сочетание обоих триггеров даёт ограниченное окно устаревания с мгновенным обновлением известных изменений.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr",
      "revalidation"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "Посетитель в момент истечения срока получает устаревшее содержимое и сразу жалуется, что исправления нет. Правильное объяснение:",
    "options": [
      "ISR тихо отказал",
      "Его запрос запустил фоновую регенерацию; следующий запрос получит исправление",
      "Страница никогда не кэшировалась",
      "Таймеры срабатывают только в полночь"
    ],
    "correctIndex": 1,
    "explanation": "Stale-while-revalidate намеренно жертвует свежестью этого одного ответа ради нулевой добавленной задержки.",
    "docUrl": "https://nextjs.org/docs/app/guides/incremental-static-regeneration",
    "topics": [
      "isr"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "Страница экспортирует revalidate = 120, но читает cookies для персонализации баннера. Персонализированная часть вынуждает?",
    "options": [
      "Чистую статическую отдачу для всех",
      "Автоматический экспорт результата",
      "Динамический рендеринг для персонализированного маршрута",
      "Маршрутизацию только на клиенте"
    ],
    "correctIndex": 2,
    "explanation": "Входные данные cookies на каждый запрос конфликтуют с единым кэшированным результатом, поэтому ISR сам по себе не может её персонализировать.",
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
    "question": "На странице есть статический заголовок и медленный асинхронный график внутри Suspense. Что содержит первый отправленный чанк?",
    "options": [
      "Только готовый график",
      "Ничего, пока график не разрешится",
      "Заголовок и заглушку графика",
      "Сообщение границы ошибок"
    ],
    "correctIndex": 2,
    "explanation": "Оболочка и заглушка отправляются рано; чанк графика заменяет заглушку, когда он готов.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "Файл app/reports/loading.tsx существует, а страница /reports ожидает данные. При мягкой навигации с /home сразу показывается?",
    "options": [
      "Пустое окно браузера",
      "Навсегда застывшая главная страница",
      "Спиннер полной перезагрузки документа",
      "Скелет reports внутри общего макета"
    ],
    "correctIndex": 3,
    "explanation": "Границы загрузки сегмента дают мгновенную обратную связь, пока целевая страница стримится.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "loading-ui"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Один огромный Suspense оборачивает и быстрый заголовок, и медленную таблицу. Что задерживает первую отрисовку заголовка?",
    "options": [
      "Медленная таблица, потому что обе части делят заглушку",
      "Ничего, границы автоматически по компонентам",
      "Только макет",
      "Клиентская гидратация"
    ],
    "correctIndex": 0,
    "explanation": "Грубые границы привязывают соседей к самому медленному элементу; их разделение возвращает независимый стриминг.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "Медленный асинхронный макет ожидает загрузку меню, прежде чем вернуть дочерние элементы. Посетители увидят оболочку только после?",
    "options": [
      "Разрешения страницы, меню по умолчанию стримятся позже",
      "Разрешения меню, потому что потомки ждут макет",
      "Завершения гидратации",
      "Истечения кэша маршрутизатора"
    ],
    "correctIndex": 1,
    "explanation": "Ожидания предка блокируют поддерево; оборачивание самого медленного меню в Suspense внутри макета исправляет задержку.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "layouts"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "У двух соседних секций есть собственные Suspense; левая разрешается за 100ms, правая за 2s. Что на экране в 150ms?",
    "options": [
      "Совсем ничего",
      "Обе заглушки",
      "Левое содержимое плюс правая заглушка",
      "Только правое содержимое"
    ],
    "correctIndex": 2,
    "explanation": "Независимые границы стримят результаты по мере завершения, а не синхронно.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "Стриминговый компонент рекомендаций выбрасывает ошибку, а app/error.tsx оборачивает сегмент. Что увидит пользователь?",
    "options": [
      "Оболочку, заменённую ошибкой браузера",
      "Заглушку-скелет навсегда",
      "Редирект на обработчик маршрута /500",
      "Интерфейс ошибки для этого региона, пока оболочка остаётся"
    ],
    "correctIndex": 3,
    "explanation": "Границы ошибок участвуют в стриминге, заменяя только сбойное поддерево.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "error-handling"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "Статическая оболочка предрендерится, а персонализированное приветствие стримится в дыру Suspense. Это форма частичного предрендеринга, потому что:",
    "options": [
      "Оболочка кэшируется, пока динамическая дыра разрешается на каждый запрос",
      "Вся страница статична",
      "Приветствие только на клиенте",
      "Оболочка экспортируется в файлы"
    ],
    "correctIndex": 0,
    "explanation": "Статическая оболочка плюс стриминговые динамические дыры — определяющий гибрид частичного предрендеринга.",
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
    "question": "Общая загрузка данных страницы по-прежнему занимает 3s, но заголовок отрисовывается за 100ms благодаря стримингу. Какая метрика улучшается наиболее непосредственно?",
    "options": [
      "Общий размер передачи",
      "Восприятие времени до первого байта/первой отрисовки",
      "Задержка базы данных",
      "Размер JavaScript-бандла"
    ],
    "correctIndex": 1,
    "explanation": "Стриминг выдвигает видимый прогресс вперёд, даже когда время завершения не меняется.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "loading.tsx размещён в app/feed, но навигация ведёт на /orders без такого файла. Что показывает нажатая ссылка?",
    "options": [
      "Скелет feed на orders",
      "Глобальную ошибку",
      "Никакого скелета сегмента, потому что orders его не определяет",
      "Саму страницу feed"
    ],
    "correctIndex": 2,
    "explanation": "Файлы loading ограничены только поддеревом своего сегмента.",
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
    "question": "Заглушка рендерит скелет серверного компонента с теми же размерами, что и будущая таблица. Её назначение помимо спиннеров?",
    "options": [
      "Кэшировать данные таблицы",
      "Запустить загрузку дважды",
      "Отключить гидратацию",
      "Зарезервировать место в макете и уменьшить сдвиг, когда появится содержимое"
    ],
    "correctIndex": 3,
    "explanation": "Заглушки совпадающего размера сохраняют стабильность макета, пока стриминговое содержимое заменяет плейсхолдер.",
    "docUrl": "https://nextjs.org/docs/app/guides/streaming",
    "topics": [
      "streaming",
      "performance"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Edge-обработчик импортирует node:fs, чтобы прочитать шаблон. В продакшене это падает, потому что:",
    "options": [
      "fs нужен клиентский компонент",
      "Обработчики вообще никогда не могут читать файлы",
      "В имени импорта забыли .js",
      "В Edge Runtime нет API файловой системы Node"
    ],
    "correctIndex": 3,
    "explanation": "Edge-изоляты предоставляют веб-стандарты, а не файловую систему Node, поэтому работа с файлами относится к среде выполнения Node.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "Обработчик гео-редиректа с runtime \"edge\" читает пересланные заголовки региона и возвращает редирект рядом с пользователем. Почему edge подходит?",
    "options": [
      "Работа крошечная, чувствительна к задержке и использует только веб-API",
      "Ему нужен сокет базы данных",
      "Он рендерит полную страницу для каждой страны",
      "Он хранит состояние в глобальных переменных"
    ],
    "correctIndex": 0,
    "explanation": "Чтение заголовков и редиректы — именно та лёгкая, чувствительная к близости работа, в которой изоляты превосходны.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "Edge-обработчик подписывает полезные нагрузки через crypto.subtle.digest. Это работает, потому что:",
    "options": [
      "Node crypto полифилится Next.js",
      "Web Crypto входит в поверхность API Edge Runtime",
      "Шифры отключены на edge",
      "Обработчики запускают ReactDOMServer"
    ],
    "correctIndex": 1,
    "explanation": "Стандартный Web Crypto заменяет Node crypto для задач дайджеста и подписи на edge.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "Минутное вычисление отчёта переносят в edge-обработчик, и оно упирается в тайм-аут. Где лучше?",
    "options": [
      "Клиентский компонент",
      "Статический экспорт",
      "Среда выполнения Node.js или фоновая задача, рассчитанная на длительную работу",
      "Промежуточный слой прокси"
    ],
    "correctIndex": 2,
    "explanation": "Бюджеты CPU на edge подходят для короткой работы; длительные вычисления относятся к Node или очередям воркеров.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "performance"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Изменяемые счётчики уровня модуля в edge-обработчике дают несогласованные итоги между запросами, потому что:",
    "options": [
      "Счётчики шифруются",
      "Строгий режим React сбрасывает их",
      "Fetch очищает состояние модуля",
      "Изоляты эфемерны, поэтому глобальные переменные не сохраняются надёжно"
    ],
    "correctIndex": 3,
    "explanation": "Никогда не храните авторитетное состояние в глобальных переменных edge; используйте внешнее хранилище.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "Обработчик использует драйвер Postgres по TCP с runtime \"edge\". Развёртывание падает или даёт ошибки, потому что:",
    "options": [
      "Сырые TCP-сокеты недоступны в Edge Runtime",
      "Postgres запрещает edge-регионы",
      "Драйверы требуют TypeScript",
      "Обработчики нигде не могут обращаться к базам данных"
    ],
    "correctIndex": 0,
    "explanation": "Драйверы на сокетах нуждаются в сетевом стеке Node; доступ к данным на edge идёт через HTTP-клиенты или остаётся на Node.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "data-fetching"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Удаление runtime = \"edge\" из обработчика, читающего локальные файлы, переносит его на:",
    "options": [
      "Браузер",
      "Среду выполнения Node.js по умолчанию, возвращая API Node",
      "Статический хостинг",
      "Воркер Pages Router"
    ],
    "correctIndex": 1,
    "explanation": "Node — среда выполнения по умолчанию, поэтому удаление экспорта возвращает выполнение к полным API Node.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "route-handlers"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "Edge-обработчик A/B распределяет пользователей по заголовку cookie и переписывает на вариант. Выгода по задержке возникает от:",
    "options": [
      "Рендеринга вариантов в браузере",
      "Кэширования вариантов в глобальных переменных",
      "Решения на edge до начала работы источника",
      "Отключения завершения TLS"
    ],
    "correctIndex": 2,
    "explanation": "Формирование запроса рядом с пользователем избегает кругового пути до источника ради решения размером с заголовок.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "middleware"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "Edge-маршрут импортирует нативный аддон Node. Проблема сборки/развёртывания в том, что:",
    "options": [
      "Нативным аддонам нужна клиентская гидратация",
      "Аддоны работают только в Pages Router",
      "Аддон нужно перенести в public",
      "Нативные модули не поддерживаются в изолятах"
    ],
    "correctIndex": 3,
    "explanation": "Изоляты запускают код веб-стандартов в песочнице, исключая нативные бинарники Node.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "Edge-маршрут возвращает Response.json({ region }) из заголовков запроса для пробы CDN поблизости. Что является его главным преимуществом перед Node?",
    "options": [
      "Меньший холодный старт и более близкое выполнение для тривиального ответа",
      "Более сильные гарантии согласованности",
      "Автоматический доступ к базе данных",
      "Статическая генерация JSON"
    ],
    "correctIndex": 0,
    "explanation": "Для тривиальных, чувствительных к задержке ответов выигрыш изолятов при запуске наиболее важен.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/edge",
    "topics": [
      "edge-runtime",
      "headers"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "app/api/users/[id]/route.ts GET ожидает params для /api/users/8 и возвращает { id }. Каково тело JSON?",
    "options": [
      "{ \"id\": \"8\" }",
      "{ \"id\": 8 }",
      "{}",
      "{ \"id\": \"users\" }"
    ],
    "correctIndex": 0,
    "explanation": "Захваченные значения сегмента являются строками, поэтому обработчик возвращает id как \"8\".",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "dynamic-routes"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "В app/items/route.ts экспортирован только GET. Что получит запрос DELETE к /items?",
    "options": [
      "Ответ обработчика GET",
      "405 Method Not Allowed",
      "Ошибку рендеринга страницы",
      "Перенаправление на /items"
    ],
    "correctIndex": 1,
    "explanation": "Не реализованные методы не наследуют экспорт GET; фреймворк отклоняет их явно.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "Обработчик POST ожидает request.json() для тела {\"qty\":2} и возвращает total qty*10. Каково тело ответа?",
    "options": [
      "{ \"qty\": 2 }",
      "Необработанный текст запроса",
      "{ \"total\": 20 }",
      "Пустой 204"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики сами разбирают входящее тело и вычисляют исходящий JSON.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "data-fetching"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "GET /api/search?q=shoes попадает в обработчик, читающий request.nextUrl.searchParams.get(\"q\"). Что он вернёт?",
    "options": [
      "\"search\"",
      "null",
      "Полный объект адреса",
      "\"shoes\""
    ],
    "correctIndex": 3,
    "explanation": "NextRequest разбирает строку запроса, поэтому q возвращает shoes из адреса запроса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "navigating"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Обработчик формирует.\n\n```\n\nNextResponse.json({ ok: true }, { status: 201 })\n\n```\n\nЧто получит клиент?",
    "options": [
      "201 с телом JSON",
      "200 с телом",
      "204 без тела",
      "Перенаправление, переносящее JSON"
    ],
    "correctIndex": 0,
    "explanation": "Параметры инициализации задают статус, а помощник сериализует полезную нагрузку.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "Обработчик устанавливает куки через response.cookies.set(\"session\", \"abc\"). Куда они доставляются?",
    "options": [
      "В теле JSON",
      "Как заголовок Set-Cookie в ответе",
      "Автоматически в localStorage",
      "Только при следующем GET от сервера"
    ],
    "correctIndex": 1,
    "explanation": "Помощники для куки в NextResponse формируют корректные заголовки Set-Cookie, которые сохраняет браузер.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "cookies"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "Обработчик GET возвращает Response.json({ version: 2 }), не используя заголовки, куки или данные запроса. Как его трактует продакшн-среда?",
    "options": [
      "Всегда динамический для каждого запроса",
      "Отрисованный на клиенте",
      "По умолчанию статический с возможностью кэширования",
      "Ошибку, требующую force-static"
    ],
    "correctIndex": 2,
    "explanation": "Без динамических API обработчики GET можно предварительно отрисовать и кэшировать, как статические маршруты.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "caching"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "Тот же обработчик читает (await cookies()).get(\"cart\"). Каким становится его режим кэширования?",
    "options": [
      "По-прежнему полностью статический",
      "Только для экспорта",
      "Кэшируется на клиенте навсегда",
      "Динамический, потому что куки различаются для каждого запроса"
    ],
    "correctIndex": 3,
    "explanation": "Динамические API выводят обработчик из статического кэширования для этого ресурса.",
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
    "question": "Обработчик POST для формы ожидает request.formData() и читает поля с файлами. Почему formData, а не json()?",
    "options": [
      "Формы с составным телом требуют парсера FormData, чтобы получить поля и файлы",
      "Оба разбирают одинаково",
      "json() запрещён в обработчиках",
      "FormData автоматически сохраняет загрузки"
    ],
    "correctIndex": 0,
    "explanation": "Выбор парсера, соответствующего отправленной кодировке, — обязанность обработчика.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "forms"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "После рефакторинга app/api/stock/route.ts существует рядом с app/api/stock/page.tsx. Что будет при `next build`?",
    "options": [
      "Отдаёт JSON для fetch и HTML для браузеров",
      "Сбой, потому что page и route не могут находиться в одном сегменте",
      "Объединяет их в один контракт",
      "Молча выбирает page.tsx"
    ],
    "correctIndex": 1,
    "explanation": "Сегмент должен выбрать либо рендеринг страницы, либо ответы эндпоинта; конфликт является ошибкой сборки.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/route-handlers",
    "topics": [
      "route-handlers",
      "routing"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "pages/api/echo.ts ветвится по req.method === \"POST\" и возвращает req.body. Что получит POST с JSON {\"a\":1}?",
    "options": [
      "404, потому что методы требуют отдельных файлов",
      "Разобранное тело, возвращённое как JSON",
      "Сериализованный объект необработанного потока",
      "Перенаправление на тот же путь"
    ],
    "correctIndex": 1,
    "explanation": "Разбор по умолчанию превращает тела JSON в объекты req.body до запуска обработчика.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "Обработчик разрешает только POST, а в остальных случаях вызывает res.status(405).end(). Что получит запрос GET?",
    "options": [
      "Всё равно логику POST",
      "200, потому что GET используется по умолчанию",
      "405 с пустым телом",
      "Отрисованную страницу ошибки"
    ],
    "correctIndex": 2,
    "explanation": "Ручные проверки метода позволяют обработчикам с одной функцией ограничить набор поддерживаемых методов.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "pages/api/docs/[...slug].ts обрабатывает /api/docs/a/b. Чему равен req.query.slug?",
    "options": [
      "\"a/b\"",
      "\"b\"",
      "undefined",
      "[\"a\", \"b\"]"
    ],
    "correctIndex": 3,
    "explanation": "Файлы API с ловлей всех путей собирают остаток в массив запроса под именем папки.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "catch-all-routes"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Обработчик создания выполняет.\n\n```\n\nres.status(201).json({ id: \"7\" })\n\n```\n\nЧто увидит клиент?",
    "options": [
      "201 Created с телом JSON",
      "200 с полем id",
      "Перенаправление на /api",
      "Пустой ответ"
    ],
    "correctIndex": 0,
    "explanation": "Цепочка помощников задаёт статус и сериализует полезную нагрузку за один вызов.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "```\nconfig = { api: { bodyParser: false } }\n```\n\nэкспортируется. Чему равен req.body внутри обработчика?",
    "options": [
      "Разобранный JSON, как обычно",
      "undefined; необработанный поток нужно читать вручную",
      "Объект FormData",
      "Строка запроса"
    ],
    "correctIndex": 1,
    "explanation": "Отключение парсера нужно для случаев с необработанной нагрузкой, например для проверки подписей вебхуков.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "configuration"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "Обработчик задаёт res.setHeader(\"Set-Cookie\", \"theme=dark; Path=/\"). Браузер сохраняет theme, потому что:",
    "options": [
      "Гидратация React читает заголовки res",
      "Куки выводятся из тела JSON",
      "Ответ содержит стандартный заголовок Set-Cookie",
      "req.cookies — записываемое состояние сервера"
    ],
    "correctIndex": 2,
    "explanation": "Установка куки через заголовок — это механизм API страниц для ответов в стиле входа в систему.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "cookies"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "Для GET /api/items/42?verbose=true req.query в pages/api/items/[id].ts содержит?",
    "options": [
      "Только { id: \"42\" }",
      "Только { verbose: \"true\" }",
      "{}",
      "{ id: \"42\", verbose: \"true\" }"
    ],
    "correctIndex": 3,
    "explanation": "Значения сегмента и настоящие параметры запроса объединяются в один объект req.query.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "dynamic-routes"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "Обработчик оборачивает логику в try/catch и при сбое вызывает.\n\n```\n\nres.status(500).json({ error })\n\n```\n\nЧто даст исключение базы данных?",
    "options": [
      "Контролируемый ответ 500 в формате JSON",
      "Упавший процесс сервера",
      "Ближайшую границу error.tsx",
      "Зависание без ответа"
    ],
    "correctIndex": 0,
    "explanation": "Маршруты API сами управляют своими ошибками, потому что ни одна граница React не отрисовывает их вывод.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "error-handling"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "В обработчике API страниц выполняется res.redirect(307, \"/new-home\"). Что получит клиент?",
    "options": [
      "Отрисованную страницу по адресу /new-home",
      "Ответ-перенаправление 307 на этот адрес",
      "JSON с описанием перенаправления",
      "Перезапись с сохранением адреса"
    ],
    "correctIndex": 1,
    "explanation": "Помощник res формирует настоящий ответ-перенаправление, в отличие от вызовов навигации внутри страницы.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "При миграции pages/api/ping.ts (req, res) превращается в app/api/ping/route.ts. Что теперь должен делать его экспорт GET?",
    "options": [
      "Сохранить res.status().json()",
      "Отрисовать JSX в макет",
      "Вернуть Response, например Response.json({ pong: true })",
      "Экспортировать компонент по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики маршрутов возвращают веб-ответы Response из именованных экспортов методов, заменяя стиль с помощником res.",
    "docUrl": "https://nextjs.org/docs/pages/building-your-application/routing/api-routes",
    "topics": [
      "api-routes",
      "route-handlers"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Каждая строка отрисовывает.\n\n```\n\n<form action={deletePost.bind(null, post.id)}>\n\n```\n\nС чем запустится действие при нажатии Delete у поста 9?",
    "options": [
      "Без id; строка неизвестна серверу",
      "Весь объект поста из браузера",
      "Идентификатор 9, привязанный перед отправленными полями формы",
      "Идентификатор из строки запроса"
    ],
    "correctIndex": 2,
    "explanation": "Привязанные аргументы передаются вместе со ссылкой на действие, определяя целевую строку на сервере.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "Встроенное действие внутри серверной страницы захватывает свойство productId и удаляет этот продукт. Клиент никогда не отправляет productId, потому что:",
    "options": [
      "Он читается из куки",
      "Формы подставляют свойства автоматически",
      "Адреса всегда содержат идентификаторы",
      "Замыкание захватило его на сервере при определении"
    ],
    "correctIndex": 3,
    "explanation": "Встроенные серверные действия замыкаются на серверную область, что позволяет не доверять идентификаторам, присланным клиентом.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "server-components"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "useOptimistic мгновенно показывает новую задачу, затем действие отклоняет её как дубликат. Что в итоге покажет интерфейс?",
    "options": [
      "Возврат к достоверному списку без оптимистичного элемента",
      "Застревание на показе фантомной задачи",
      "Дублирование задачи",
      "Перенаправление на страницу ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Оптимистичное состояние является временным; результат сервера согласует его или откатывает.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "Действие проверяет ввод и возвращает { error: \"Title required\" }, которое использует useActionState. Что отобразит форма?",
    "options": [
      "Страницу ошибки фреймворка",
      "Возвращённое состояние ошибки рядом с полем ввода",
      "Ничего, потому что действия не могут возвращать состояние",
      "Молчаливый успех"
    ],
    "correctIndex": 1,
    "explanation": "Возврат сериализуемого состояния проверки — это предусмотренный канал обратной связи для форм действий.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "При отключённом JavaScript отправка формы серверного действия всё равно работает, потому что браузер выполняет?",
    "options": [
      "Вызов RPC через websocket",
      "Ничего, пока не загрузятся скрипты",
      "Нативный POST формы на эндпоинт действия",
      "Предзагруженный переход GET"
    ],
    "correctIndex": 2,
    "explanation": "Прогрессивное улучшение означает, что путь без JavaScript — это обычная отправка по HTTP.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "forms"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "Действие сохранения обновляет базу данных, перепроверяет список, затем вызывает redirect(\"/posts\"). Куда попадает пользователь?",
    "options": [
      "На форму с сохранёнными значениями",
      "На ошибку, потому что redirect идёт после записи",
      "На тот же адрес с повторной отправкой формы",
      "На обновлённый список постов после изменения"
    ],
    "correctIndex": 3,
    "explanation": "Перенаправление после отправки — канонический способ завершения изменений через действия.",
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
    "question": "Действие проверяет currentUser() и выбрасывает исключение, когда ресурс принадлежит другому. Что получит специально сформированный прямой вызов?",
    "options": [
      "Отказ авторизации, потому что проверки находятся в эндпоинте",
      "Всё равно данные другого пользователя",
      "Отрисовку формы на клиенте",
      "Автоматическую передачу владения"
    ],
    "correctIndex": 0,
    "explanation": "Авторизация на уровне эндпоинта — единственная граница, которую прямой вызывающий не может обойти.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Клиентская кнопка оборачивает вызов действия в startTransition и читает isPending. Во время обращения к серверу кнопка?",
    "options": [
      "Замораживает весь поток интерфейса",
      "Показывает состояние ожидания или отключения, оставаясь отзывчивой",
      "Немедленно выполняет переход",
      "Повторяет действие снова и снова"
    ],
    "correctIndex": 1,
    "explanation": "Состояние ожидания из переходов позволяет медленным действиям сообщать о себе, не блокируя взаимодействие.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "Модуль действий с пометкой \"use server\" также экспортирует const VERSION = 1. Каков результат сборки?",
    "options": [
      "VERSION передаётся клиенту",
      "VERSION становится аргументом действия",
      "Ошибка: экспортировать можно только асинхронные функции",
      "Директива игнорируется для констант"
    ],
    "correctIndex": 2,
    "explanation": "Файлы действий уровня модуля предоставляют только функции; константы не имеют представления в эндпоинте.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "typescript"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "Клиентский компонент импортирует saveName из файла \"use server\" и вызывает его по клику. Где выполняется saveName?",
    "options": [
      "В браузерном бандле",
      "В сервисном работнике",
      "Во время статической предварительной отрисовки",
      "На сервере через эндпоинт действия"
    ],
    "correctIndex": 3,
    "explanation": "Импортированные действия являются удалёнными ссылками; выполнение остаётся на сервере независимо от вызывающего.",
    "docUrl": "https://nextjs.org/docs/app/guides/server-actions",
    "topics": [
      "server-actions",
      "client-components"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "matcher задан как [\"/admin/:path*\"]. Какие запросы запускают прокси?",
    "options": [
      "Только /admin ровно",
      "Каждый запрос, кроме admin",
      "Никакие; массивы отключают сопоставление",
      "/admin и всё, что под ним"
    ],
    "correctIndex": 3,
    "explanation": "Шаблон :path* покрывает поддерево admin, оставляя остальные маршруты без ограничения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "routing"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Прокси читает куки сессии; если их нет на /dashboard, он возвращает редирект на /login?next=/dashboard. Что получит анонимный посетитель?",
    "options": [
      "Редирект до рендеринга dashboard",
      "Страницу dashboard с предупреждением",
      "Перезапись, показывающая содержимое login по адресу /dashboard",
      "404 из-за отсутствующих куки"
    ],
    "correctIndex": 0,
    "explanation": "Проверка авторизации в прокси прерывает рендеринг и возвращает ответ-редирект.",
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
    "question": "Прокси устанавливает x-locale из Accept-Language через заголовки запроса NextResponse.next. Серверная страница читает его через headers() и получает?",
    "options": [
      "Исходное имя заголовка Language браузера, произвольно изменённое",
      "Установленное прокси значение x-locale для этого запроса",
      "Всегда undefined, заголовки везде доступны только для чтения",
      "Локаль из CSS"
    ],
    "correctIndex": 1,
    "explanation": "Перезаписанные заголовки запроса передаются дальше, предоставляя контекст локали серверным компонентам.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "matcher \"/((?!api|_next/static|_next/image|favicon.ico).*)\" — будет ли прокси обрабатывать запрос к /_next/static/chunk.js?",
    "options": [
      "Да, он обрабатывает все запросы",
      "Только в режиме разработки",
      "Нет, негативный просмотр вперёд исключает статические чанки",
      "Только для POST"
    ],
    "correctIndex": 2,
    "explanation": "Шаблон исключения полностью убирает трафик статических ресурсов из проверки запросов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Прокси внутренне переписывает /old-home на /home. Что покажет адресная строка посетителя после загрузки?",
    "options": [
      "/home",
      "Пустой URL",
      "Путь к файлу прокси",
      "/old-home, пока отображается содержимое home"
    ],
    "correctIndex": 3,
    "explanation": "Перезапись сопоставляет адреса на стороне сервера, не меняя видимый URL.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Прокси добавляет X-Frame-Options через response.headers.set перед NextResponse.next(). Что получит каждая подходящая страница?",
    "options": [
      "Заголовок безопасности в своём ответе",
      "Заголовок только в режиме разработки",
      "Куки с именем X-Frame-Options",
      "Ничего, заголовки ответа игнорируются"
    ],
    "correctIndex": 0,
    "explanation": "Установка заголовков ответа — так прокси централизованно усиливает защиту всех подходящих ответов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "headers"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "В зависимости от куки темы прокси переписывает /page на /page-dark. Что увидят два посетителя с разными куки?",
    "options": [
      "Всегда одинаковое содержимое",
      "Разные внутренние варианты по одному и тому же видимому URL",
      "Цикл редиректов",
      "Удаление своих куки"
    ],
    "correctIndex": 1,
    "explanation": "Перезаписи на основе куки незаметно персонализируют маршрутизацию, а метаданные остаются в заголовках.",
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
    "question": "Тяжёлая проверка базы данных выполняется в прокси без matcher на в основном статическом сайте. На что ложится нагрузка?",
    "options": [
      "Только на время сборки",
      "Только на маршруты авторизованных пользователей",
      "На каждый подходящий запрос, включая ресурсы и страницы, которым это никогда не требовалось",
      "На оптимизацию изображений"
    ],
    "correctIndex": 2,
    "explanation": "Перехват без ограничения множит работу на каждый запрос; matcher нужен, чтобы ограничить зону поражения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware",
      "performance"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Прокси возвращает NextResponse.next() без изменений для /about. Рендеринг продолжается, потому что:",
    "options": [
      "Прокси сам отрендерил страницу",
      "Внутренне был выполнен редирект",
      "matcher исключил /about",
      "Пропуск запроса позволяет маршрутизации и рендерингу продолжиться обычным образом"
    ],
    "correctIndex": 3,
    "explanation": "next() — явный сигнал продолжить в цепочке перехвата.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "Есть два шаблона matcher: [\"/account/:path*\", \"/checkout/:path*\"]. Будет ли прокси обрабатывать запрос к /pricing?",
    "options": [
      "Нет, он не соответствует ни одному шаблону",
      "Да, массивы всегда работают везде",
      "Только при POST",
      "Только после входа"
    ],
    "correctIndex": 0,
    "explanation": "Массив matcher — это объединение его шаблонов; несовпавшие пути пропускают прокси.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    "topics": [
      "middleware"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "Два отмеченных чекбокса имеют общий name=\"tag\" со значениями \"a\" и \"b\". Как серверное действие соберёт их?",
    "options": [
      "formData.getAll(\"tag\"), возвращая [\"a\", \"b\"]",
      "formData.get(\"tag\"), возвращая оба",
      "Массив formData.tags",
      "Куки с именем tag"
    ],
    "correctIndex": 0,
    "explanation": "Повторяющиеся имена образуют запись с несколькими значениями, которую getAll превращает в массив.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "Поле ввода файла с именем avatar отправляет photo.png. Что вернёт formData.get(\"avatar\")?",
    "options": [
      "Строку \"photo.png\"",
      "Объект File, описывающий загрузку",
      "Путь к файлу в файловой системе сервера",
      "undefined, пока не сохранено"
    ],
    "correctIndex": 1,
    "explanation": "Поля файлов приходят как записи File, несущие имя, тип и содержимое для валидации.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "Подделанное скрытое поле меняет id с 5 на 9 перед отправкой. Как ответит безопасное действие удаления?",
    "options": [
      "Удалит запись 9, потому что так сказала форма",
      "Полностью проигнорирует id",
      "Проверит, что цель принадлежит текущему пользователю, и иначе отклонит",
      "Сделает редирект без проверки"
    ],
    "correctIndex": 2,
    "explanation": "Скрытые поля контролируются клиентом, поэтому проверка владения входит в действие.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Компонент Submit, использующий useFormStatus, отрендерен рядом с формой, а не внутри неё. Что покажет его флаг pending?",
    "options": [
      "True во время отправки благодаря общему контексту",
      "Ошибку, выброшенную хуком",
      "Возвращаемое значение серверного действия",
      "False, потому что статус передаётся только потомкам"
    ],
    "correctIndex": 3,
    "explanation": "Статус формы ограничен потомками; соседи выше формы видят состояние простоя по умолчанию.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "Сигнатура действия регистрации — (prevState, formData), возвращающая { error }. После неудачной отправки что предоставит useActionState?",
    "options": [
      "Возвращённый объект error как текущее состояние",
      "Только выброшенную ошибку",
      "Предыдущий DOM формы",
      "Новый редирект"
    ],
    "correctIndex": 0,
    "explanation": "Передача состояния превращает возвращённые результаты валидации в отображаемую обратную связь.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "server-actions"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Кнопки Save и Delete в одной форме имеют name=\"intent\". Что отправится как intent при нажатии Delete?",
    "options": [
      "\"save\", первая кнопка",
      "\"delete\", значение нажатой кнопки отправки",
      "Оба значения",
      "Ничего, кнопкам нужен JS"
    ],
    "correctIndex": 1,
    "explanation": "Нативная отправка включает только активированную кнопку, различая два намерения.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Неуправляемое поле title использует defaultValue=\"Draft\" и не имеет onChange. Ввод работает, а что уйдёт при отправке формы?",
    "options": [
      "Ничего, пока не синхронизируется состояние React",
      "defaultValue навсегда",
      "Текущее значение из DOM как FormData",
      "Предупреждение о контролируемом компоненте"
    ],
    "correctIndex": 2,
    "explanation": "Неуправляемые поля хранят значения в DOM, откуда FormData читает их при отправке.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Страница поиска использует <form action=\"/search\"> с method get и полем name=\"q\". Куда перейдёт отправка?",
    "options": [
      "На эндпоинт серверного действия",
      "На ту же страницу без изменения URL",
      "На страницу с телом POST",
      "На /search?q=typed-value как новый URL"
    ],
    "correctIndex": 3,
    "explanation": "Формы GET кодируют поля в строку запроса, создавая URL результатов, которым можно поделиться.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "navigating"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Что вернёт перебор formData.entries() после отправки name=Ada и role=admin?",
    "options": [
      "Обе записи, name и role, в порядке отправки",
      "Только запись name",
      "Сначала заголовки, затем поля",
      "Ничего, entries доступны только на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "Итератор entries предоставляет пару имя/значение каждого успешного элемента управления.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Клиентский дочерний компонент Submit внутри формы отключает себя по pending из useFormStatus, пока выполняется действие. Серверный родитель рендерит форму, потому что:",
    "options": [
      "Состояние pending требует серверных компонентов",
      "Дочерний компонент-граница отвечает за интерактивность, а структура формы остаётся серверной",
      "Формы не могут содержать клиентских дочерних компонентов",
      "useFormStatus работает без вложенности"
    ],
    "correctIndex": 1,
    "explanation": "Выделение кнопки в клиентского потомка сочетает серверное владение формой с живым интерфейсом ожидания.",
    "docUrl": "https://nextjs.org/docs/app/guides/forms",
    "topics": [
      "forms",
      "client-components"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Выполняется серверное действие.\n\n```\n\n(await cookies()).set(\"session\", \"tok\", { httpOnly: true, secure: true, sameSite: \"lax\", path: \"/\" })\n\n```\n\nЧто несёт ответ браузера?",
    "options": [
      "Запись в localStorage",
      "Set-Cookie с этими флагами, защищающими сессию",
      "Параметр запроса",
      "Ничего, действия не могут устанавливать куки"
    ],
    "correctIndex": 1,
    "explanation": "Действия формируют ответы, поэтому усиленные флаги куки возвращаются как инструкции Set-Cookie.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-actions"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "Страница читает (await cookies()).get(\"theme\")?.value, когда куки theme отсутствуют. Что она отрендерит?",
    "options": [
      "Строку \"theme\"",
      "Ошибку сборки",
      "undefined благодаря опциональной цепочке, обработается в UI",
      "Куки по умолчанию из public"
    ],
    "correctIndex": 2,
    "explanation": "Отсутствующие куки читаются как undefined, поэтому опциональная цепочка даёт безопасную пустую ветку.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "Обработчик выхода вызывает (await cookies()).delete(\"session\"). Браузеры удалят куки, когда path и domain?",
    "options": [
      "Полностью игнорируются",
      "Заменяются на /logout",
      "Неизвестны, поэтому удаление не сработает",
      "Совпадают со значениями, использованными при установке"
    ],
    "correctIndex": 3,
    "explanation": "Идентичность куки включает path и domain, поэтому удаление должно нацеливаться на ту же идентичность.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "route-handlers"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "Серверный компонент пытается выполнить (await cookies()).set(\"x\", \"1\") во время рендеринга. Что сделает фреймворк?",
    "options": [
      "Вернёт ошибку, потому что серверные компоненты не могут устанавливать куки во время рендеринга",
      "Отправит куки вместе со стриминговым HTML",
      "Отложит это на клиент",
      "Сохранит их в кэше маршрутизатора"
    ],
    "correctIndex": 0,
    "explanation": "Изменяющая ответ запись куки относится к обработчикам или действиям, а не к функциям рендеринга.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "server-components"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Прокси читает request.cookies.get(\"locale\")?.value, чтобы выбрать перезапись. Откуда взялось значение?",
    "options": [
      "Из localStorage, синхронизированного React",
      "Из заголовка Cookie, разобранного обёрнутым запросом",
      "Из константы времени сборки",
      "Из конструируемого ответа"
    ],
    "correctIndex": 1,
    "explanation": "Прокси просматривает входящие куки до маршрутизации, чтобы решить путь запроса.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "middleware"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "Что вернёт getAll() для хранилища куки запроса с theme и cart?",
    "options": [
      "Только первую запись куки",
      "Массив сырых строк заголовка",
      "Обе записи куки по имени",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Хранилище перечисляет каждую разобранную куки, а не только одиночные выборки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "Куки установлены с path \"/shop\". Будет ли запрос к /admin передавать эти куки?",
    "options": [
      "Да, пути декоративны",
      "Только при POST",
      "Только если убрать secure: true",
      "Нет, браузеры ограничивают отправку путём куки"
    ],
    "correctIndex": 3,
    "explanation": "Ограничение по path применяет браузер, решая, каким URL достанутся куки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Обработчик маршрута читает theme через (await cookies()).get(\"theme\"), чтобы персонализировать JSON. Это чтение переводит обработчик в режим?",
    "options": [
      "Динамической обработки каждого запроса",
      "Статического кэширования",
      "Экспорта статического вывода",
      "Клиентского рендеринга"
    ],
    "correctIndex": 0,
    "explanation": "Зависящие от куки ответы различаются для каждого посетителя и не могут быть единым кэшируемым ответом.",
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
    "question": "Установка maxAge: 0 в\n\n```\ncookies().set(\"promo\", \"\", { maxAge: 0, path: \"/\" })\n```\n\nфактически?",
    "options": [
      "Делает куки постоянными",
      "Немедленно истекает срок действия куки promo",
      "Удваивает срок их жизни",
      "Помечает их как httpOnly"
    ],
    "correctIndex": 1,
    "explanation": "Нулевой max-age — стандартная инструкция браузерам о немедленном истечении.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "Клиентский код пытается через document.cookie прочитать куки сессии, установленные с httpOnly: true. Что он найдёт?",
    "options": [
      "Значение сессии",
      "Зашифрованный токен",
      "Никакой читаемой записи для этих куки в document.cookie",
      "Серверные логи"
    ],
    "correctIndex": 2,
    "explanation": "HttpOnly намеренно скрывает куки от JavaScript, но браузеры всё равно отправляют их на сервер.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/cookies",
    "topics": [
      "cookies",
      "client-components"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Конфигурация headers() задаёт X-Content-Type-Options: nosniff для источника \"/:path*\". Ответ страницы содержит этот заголовок, потому что:",
    "options": [
      "Страницы должны подключать его вручную для каждого компонента",
      "Браузеры добавляют его по умолчанию",
      "Заголовки из конфигурации централизованно применяются ко всем подходящим ответам",
      "Заголовок действует только в режиме разработки"
    ],
    "correctIndex": 2,
    "explanation": "Декларативная конфигурация добавляет заголовок к каждому подходящему ответу без кода страницы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "Серверный компонент вызывает (await headers()).set(\"x-frame-options\", \"DENY\"), чтобы усилить защиту ответа. Что произойдёт?",
    "options": [
      "Ответ получит заголовок",
      "Заголовок будет поставлен в очередь на следующий рендер",
      "Он превратится в куки",
      "Ничего не выйдет: полученные заголовки доступны только для чтения, так как относятся к входящему запросу"
    ],
    "correctIndex": 3,
    "explanation": "Усиление защиты ответа настраивается в конфигурации, в прокси или в ответах обработчиков, а не изменением заголовков во время рендера.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "server-components"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "За доверенным прокси обработчик читает x-forwarded-for как \"203.0.113.7, 10.0.0.2\". Как лучше определить исходного клиента?",
    "options": [
      "203.0.113.7 — первая запись, добавленная доверенной цепочкой",
      "10.0.0.2 — последний хоп",
      "Заголовок Host",
      "undefined за прокси"
    ],
    "correctIndex": 0,
    "explanation": "Доверенные прокси добавляют хопы в конец, поэтому первый адрес соответствует исходному клиенту.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "Обработчик логирует (await headers()).get(\"USER-AGENT\") для клиента, отправляющего User-Agent: Bot/1. Как обстоит дело с регистром в имени заголовка?",
    "options": [
      "Должен совпадать точно, иначе вернётся null",
      "Регистр не важен, согласно семантике Headers",
      "Выбрасывает ошибку на именах в верхнем регистре",
      "Существуют только имена в нижнем регистре"
    ],
    "correctIndex": 1,
    "explanation": "Поиск заголовка нормализует регистр, поэтому привычные константы в верхнем регистре безопасны.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "Что вернёт h.get(\"x-missing\") при отсутствии такого заголовка запроса и что даст `?? \"anon\"`?",
    "options": [
      "\"\", затем \"\"",
      "undefined, затем \"anon\", несмотря на типы",
      "null, затем \"anon\"",
      "Исключение"
    ],
    "correctIndex": 2,
    "explanation": "Оператор нулевого слияния обрабатывает документированный null для отсутствующих заголовков.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "Обработчик маршрута возвращает NextResponse.json(body) после response.headers.set(\"Cache-Control\", \"public, max-age=60\"). Что получат клиенты?",
    "options": [
      "JSON без указаний о кэшировании",
      "Редирект вместо JSON",
      "Заголовок только для POST",
      "JSON с явно заданным заголовком Cache-Control"
    ],
    "correctIndex": 3,
    "explanation": "Заголовки кэша для конкретной конечной точки уместны именно в ответах, собранных обработчиком.",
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
    "question": "Страница ветвится по Accept-Language из headers(), хотя раньше тот же URL был статическим. Что теперь отдаёт продакшен?",
    "options": [
      "Динамический рендер для каждого запроса",
      "Статический вариант с языком первого посетителя",
      "Всегда только на клиенте",
      "Как экспортированный файл"
    ],
    "correctIndex": 0,
    "explanation": "Вывод, зависящий от языка, различается от запроса к запросу, что исключает единый общий пререндер.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "caching"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Прокси задаёт заголовок запроса x-user-role=admin для доверенной сессии. Что увидит страница, читающая headers().get(\"x-user-role\")?",
    "options": [
      "Исходный заголовок роли от браузера",
      "admin, перезаписанный прокси для последующего кода",
      "null, потому что прокси не может задавать заголовки",
      "Только значение куки"
    ],
    "correctIndex": 1,
    "explanation": "Перезапись заголовка запроса — это санкционированный канал передачи данных от прокси к рендеру.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "middleware"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Заголовки из конфигурации применяют Cache-Control только к источнику \"/api/:path*\". Получит ли этот заголовок страница по адресу /about?",
    "options": [
      "Да, заголовки из конфигурации действуют глобально",
      "Только в режиме разработки",
      "Нет, шаблон ограничивает его ответами API",
      "Только после редиректа"
    ],
    "correctIndex": 2,
    "explanation": "Шаблоны путей ограничивают политику нужным семейством ответов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "configuration"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "Обработчик маршрута читает request.headers.get(\"content-type\") со значением \"application/json\" перед разбором. Откуда он берётся?",
    "options": [
      "Из хранилища next/headers()",
      "Из куки",
      "Из ответа, который будет собран",
      "Из входящего веб-запроса Request, переданного обработчику"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики напрямую работают с исходным запросом, включая его тип содержимого.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/headers",
    "topics": [
      "headers",
      "route-handlers"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Заголовок метаданных макета равен\n\n```\n{ default: \"Trail Shop\", template: \"%s · Trail Shop\" }\n```\n\nа страница задаёт заголовок \"Boots\". Каким будет отрендеренный <title>?",
    "options": [
      "\"Trail Shop\"",
      "\"%s · Trail Shop\"",
      "\"Boots\"",
      "\"Boots · Trail Shop\""
    ],
    "correctIndex": 3,
    "explanation": "Строковые заголовки дочерних страниц проходят через шаблон предка, а значения по умолчанию служат страницам без заголовка.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "Страница задаёт title: { absolute: \"Checkout\" } в том же макете с шаблоном. Каким станет заголовок?",
    "options": [
      "\"Checkout\"",
      "\"Checkout · Trail Shop\"",
      "\"Trail Shop\"",
      "\"%s Checkout\""
    ],
    "correctIndex": 0,
    "explanation": "Абсолютные заголовки намеренно обходят шаблоны предков ради точного контроля.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "metadataBase равен https://shop.example.com, а openGraph.images — \"/og/boots.png\". Что получат поисковые роботы?",
    "options": [
      "\"/og/boots.png\"",
      "https://shop.example.com/og/boots.png",
      "Путь относительно текущей страницы",
      "Ничего, для изображений нужны абсолютные литералы"
    ],
    "correctIndex": 1,
    "explanation": "metadataBase разрешает относительные пути к ресурсам относительно источника сайта.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "generateMetadata использует parent, чтобы прочитать заголовок макета и добавить слаг. Зачем передавать parent?",
    "options": [
      "Чтобы изменить компонент макета",
      "Чтобы получить куки",
      "Чтобы собрать заголовок дочерней страницы из уже разрешённых метаданных предка",
      "Чтобы пропустить params"
    ],
    "correctIndex": 2,
    "explanation": "Аргумент parent передаёт уже разрешённые метаданные предка для композиции.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "Страница экспортирует:\n\n```\n\nmetadata = { robots: { index: false, follow: false } }\n\n```\n\nЧто этим сообщают поисковым системам?",
    "options": [
      "Индексировать её, но не переходить по ссылкам",
      "Кэшировать навсегда",
      "Рендерить статически",
      "Не индексировать страницу и не переходить по её ссылкам"
    ],
    "correctIndex": 3,
    "explanation": "Поля robots превращаются в директивы для роботов именно для этого сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "Макет задаёт description \"All gear\", а страница задаёт только title \"Tents\". Каким будет итоговое description?",
    "options": [
      "\"All gear\", унаследованное от макета",
      "Пустым",
      "\"Tents\"",
      "Слагом"
    ],
    "correctIndex": 0,
    "explanation": "Слияние на уровне полей сохраняет значения предка по умолчанию, которые страница не переопределила.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "layouts"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "alternates.canonical равен \"/gear\" при заданном metadataBase. Во что разрешается каноническая ссылка?",
    "options": [
      "В относительный href без хоста",
      "В абсолютный канонический URL на источнике metadataBase",
      "В заголовок страницы",
      "В URL ближайшего родителя"
    ],
    "correctIndex": 1,
    "explanation": "Канонические альтернативы разрешаются относительно metadataBase, как и другие относительные URL метаданных.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Добавлен отдельный\n\n```\nexport const viewport = { themeColor: \"#111827\", width: \"device-width\" }\n```\n\nГде должен находиться его theme-color?",
    "options": [
      "Внутри metadata.title",
      "Только в CSS-переменной",
      "В meta viewport, сгенерированном экспортом viewport",
      "В метаданных robots"
    ],
    "correctIndex": 2,
    "explanation": "По текущим соглашениям App Router настройки viewport находятся в отдельном экспорте.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "generateImageMetadata возвращает три идентификатора для сегмента opengraph-image. Что войдёт в социальные метаданные?",
    "options": [
      "Только первое изображение",
      "Ни одного изображения, потому что генерация возможна только статически",
      "Вместо них изображения из папки public",
      "Три сгенерированных варианта изображения для сегмента"
    ],
    "correctIndex": 3,
    "explanation": "Несколько дескрипторов разворачивают соглашение в несколько ресурсов социальных изображений.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/functions/generate-metadata",
    "topics": [
      "metadata",
      "images"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "Страница и её generateMetadata обе вызывают getPost(slug), обёрнутый в React-cache(). Сколько раз выполнятся запросы к базе данных?",
    "options": [
      "Один раз за рендер, результат общий для обеих",
      "Дважды, по одному на каждого потребителя",
      "Ноль раз, метаданные вычисляются только при сборке",
      "По одному разу на посетителя навсегда"
    ],
    "correctIndex": 0,
    "explanation": "Мемоизированные вспомогательные функции сводят метаданные и тело страницы к одному общему запросу.",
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
    "question": "Главное изображение первого экрана размером 1200x800 объявляет width={1200} height={800}. Пока файл не загрузился, чему соответствует зарезервированное место?",
    "options": [
      "Соотношению сторон 3:2, что предотвращает сдвиг",
      "Квадратной заглушке",
      "Всей области просмотра",
      "Ничему, пока размеры не будут измерены через JS"
    ],
    "correctIndex": 0,
    "explanation": "Известные размеры резервируют настоящую рамку с нужным соотношением сторон, поэтому поздно загрузившиеся пиксели не сдвигают окружающий контент.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "При fill родитель имеет position:relative, width 100%, aspect-ratio 16/9. Как ведёт себя изображение?",
    "options": [
      "В своём естественном размере в пикселях, выходя за пределы контейнера",
      "Заполняет контейнер родителя, а обрезку определяет object-fit",
      "Как обтекаемая миниатюра",
      "Скрыто до наведения"
    ],
    "correctIndex": 1,
    "explanation": "fill привязывает изображение к позиционированному родителю, и теперь именно его рамка с соотношением сторон управляет вёрсткой.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "remotePatterns разрешает https cdn.example.com с pathname \"/media/**\". Какой src допускается?",
    "options": [
      "http://cdn.example.com/media/a.png",
      "https://cdn.example.com/private/a.png",
      "https://cdn.example.com/media/a.png",
      "https://other.example.com/media/a.png"
    ],
    "correctIndex": 2,
    "explanation": "Каждое поле шаблона должно совпадать, поэтому подходит только путь media по https на этом хосте.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "next-config"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "Удалённое главное изображение использует placeholder=\"blur\" без blurDataURL. Что сообщит продакшен?",
    "options": [
      "Размытие будет сгенерировано автоматически",
      "Свойство будет молча удалено",
      "Вместо него будет скелетон, отрендеренный на клиенте",
      "Ошибку: удалённым размытым заглушкам нужен blurDataURL"
    ],
    "correctIndex": 3,
    "explanation": "Оптимизатор не может придумать размытый образец для произвольных удалённых файлов, поэтому этому свойству нужны данные.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "Статически импортированный PNG рендерится без свойств width и height. Это допустимо, потому что:",
    "options": [
      "Импорт несёт собственные размеры, известные на этапе сборки",
      "Размеры необязательны везде",
      "Подразумевается режим fill",
      "Браузер измеряет размеры после загрузки"
    ],
    "correctIndex": 0,
    "explanation": "Статические импорты предоставляют width и height из самого ресурса, что обеспечивает резервирование места без свойств.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "Сетка миниатюр ниже первого экрана использует загрузку по умолчанию. При первой загрузке браузер обычно:",
    "options": [
      "Скачивает все миниатюры сразу",
      "Откладывает миниатюры за пределами экрана, пока они не приблизятся к области просмотра",
      "Задерживает первую отрисовку до загрузки всех",
      "Использует priority для каждой"
    ],
    "correctIndex": 1,
    "explanation": "Ленивая загрузка по умолчанию тратит пропускную способность сначала на видимый контент.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "Главное изображение LCP задаёт quality={50} вместо значения по умолчанию. Какой ожидается эффект по сравнению с качеством по умолчанию?",
    "options": [
      "Более крупные файлы и более чёткие контуры",
      "Без изменений в размере в байтах",
      "Меньший объём данных с возможными артефактами сжатия",
      "Преобразование в SVG"
    ],
    "correctIndex": 2,
    "explanation": "В оптимизированных вариантах качество напрямую обменивает точность на объём передаваемых байтов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "Пользовательский SVG передаётся в удалённый src next/image без включённой поддержки SVG. Что сделает оптимизатор?",
    "options": [
      "Отдаст его автоматически очищенным",
      "Преобразует его в PNG",
      "Отрендерит его как клиентский компонент",
      "Отклонит его, потому что отдача SVG включается вручную из соображений безопасности"
    ],
    "correctIndex": 3,
    "explanation": "Потенциальный скриптовый код в SVG заставляет включать его отдачу фреймворком осознанно и осторожно.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "Декоративное изображение-разделитель использует alt=\"\". Как скринридеры с ним обращаются?",
    "options": [
      "Пропускают как декоративное",
      "Читают как изображение с пустым именем",
      "Сообщают об ошибке повреждённого изображения",
      "Объявляют заголовком"
    ],
    "correctIndex": 0,
    "explanation": "Пустой alt — семантический сигнал для чисто декоративных изображений.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "Для изображения карточки в двухколоночном десктопном макете задано sizes=\"(max-width: 768px) 100vw, 50vw\". Чему отдаёт предпочтение телефон среди кандидатов?",
    "options": [
      "50vw от ширины телефона",
      "100vw, слоту на всю ширину на мобильном",
      "Всегда наибольшему кандидату",
      "Только размытой заглушке"
    ],
    "correctIndex": 1,
    "explanation": "Медиаусловие совпадает с мобильным макетом и сообщает браузеру, что изображение рендерится на всю ширину.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/images",
    "topics": [
      "images",
      "performance"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "Греческий текст отрисовывается системным запасным шрифтом, несмотря на загруженный латинский шрифт. Загрузчик объявил подмножества: [\"latin\"] и ничего больше. Каково исправление?",
    "options": [
      "Отключить подстройку",
      "Добавить подмножество \"greek\" для этих глифов",
      "Увеличить время блокировки display",
      "Перенести шрифт в public"
    ],
    "correctIndex": 1,
    "explanation": "Подмножества определяют, какие диапазоны глифов генерируются; отсутствующие диапазоны неизбежно откатываются к запасному шрифту.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "Загрузчик запрашивает только начертание \"400\", но заголовки используют font-weight 700. Чем отрисуются заголовки?",
    "options": [
      "Настоящими глифами 700 из того же файла",
      "Ошибкой при сборке",
      "Синтезированной или запасной жирностью, потому что начертание 700 не было сгенерировано",
      "Автоматическим расширением вариативного шрифта"
    ],
    "correctIndex": 2,
    "explanation": "Начертания генерируются только объявленные, поэтому необъявленные не могут появиться волшебным образом.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "localFont получает записи src для Regular.woff2 с начертанием 400 и Bold.woff2 с начертанием 700. Во что разрешается CSS font-weight 700?",
    "options": [
      "Только искусственно растянутый Regular",
      "Загрузку с Google Fonts",
      "Всегда системную жирность",
      "Объявленный локальный файл Bold"
    ],
    "correctIndex": 3,
    "explanation": "Дескрипторы с несколькими src сопоставляют каждое начертание своему файлу в пределах одного семейства шрифтов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "className={inter.className} применяется к <body>. Каким станет текст в дочерних элементах?",
    "options": [
      "Inter во всём поддереве благодаря наследуемому font-family",
      "Inter только для самого элемента body",
      "Monospace из значения загрузчика по умолчанию",
      "Без стилей до гидратации"
    ],
    "correctIndex": 0,
    "explanation": "font-family наследуется, поэтому класс на уровне body стилизует всё отрисованное дерево.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "variable: \"--font-display\" настроен, но ни один CSS не использует var(--font-display). Каков видимый эффект?",
    "options": [
      "Шрифт применяется везде автоматически",
      "Определено только пользовательское свойство; ни один элемент не меняет семейство, пока CSS его не использует",
      "Ошибка сборки",
      "Tailwind обнаруживает его без конфигурации"
    ],
    "correctIndex": 1,
    "explanation": "Переменные — это токены, которые ждут, пока CSS сошлётся на них в нужных элементах.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "css"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "display: \"optional\" используется для главного шрифта при медленной сети. Что, скорее всего, покажет первая отрисовка?",
    "options": [
      "Пустой текст до загрузки шрифта",
      "Шрифт с CDN мгновенно",
      "Запасной текст, возможно, без подмены в этом представлении",
      "Ошибку макета"
    ],
    "correctIndex": 2,
    "explanation": "Значение optional соглашается на отрисовку запасным шрифтом вместо риска задержек FOUT при плохом соединении.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "adjustFontFallback: false установлен для подменяемого шрифта. По сравнению с умолчанием сдвиг при подмене текста?",
    "options": [
      "Полностью устранён",
      "Не изменён, потому что метрики никогда не важны",
      "Преобразован в FOIT",
      "Скорее всего, больше, потому что метрики запасного шрифта больше не подгоняются"
    ],
    "correctIndex": 3,
    "explanation": "Подстройка метрик существует, чтобы укротить этот сдвиг, поэтому её отключение возвращает к обычному размеру запасного шрифта.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "Загрузчик шрифта создаётся в теле компонента при каждом рендере, а не в области модуля. В чём цена?",
    "options": [
      "Нестабильная идентичность загрузчика и потеря общего доступа между рендерами",
      "Шрифты скачиваются при каждом рендере",
      "Другое имя семейства каждый раз",
      "Серверные компоненты становятся клиентскими"
    ],
    "correctIndex": 0,
    "explanation": "Создание загрузчика на верхнем уровне — задокументированный стабильный подход для общих объектов шрифтов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "preload: false установлен для редко используемого декоративного шрифта. На основные текстовые шрифты это не влияет, потому что:",
    "options": [
      "Предзагрузка глобальна",
      "Предзагрузка действует для каждого загрузчика отдельно, поэтому откладывается только этот шрифт",
      "Все шрифты делят одну очередь предзагрузки",
      "Декоративные шрифты не могут предзагружаться"
    ],
    "correctIndex": 1,
    "explanation": "Управление предзагрузкой для каждого шрифта позволяет критичному тексту оставаться ранним, пока декоративные начертания ждут.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts",
      "performance"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "Вариативный шрифт загружен с осями { wght: [\"100..900\"] }. Как отрисуется font-weight 650 в CSS?",
    "options": [
      "Только ближайший статический файл",
      "Ошибку сборки из-за дробных начертаний",
      "Интерполированное начертание из вариативной оси",
      "Системную жирность"
    ],
    "correctIndex": 2,
    "explanation": "Вариативные оси плавно интерполируются по объявленному диапазону в одном файле.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/fonts",
    "topics": [
      "fonts"
    ]
  },
  {
    "id": 1321,
    "type": "practical",
    "question": "Скрипт темы должен установить класс до первой отрисовки. Его размещают как встроенный Script со стратегией beforeInteractive в корневом макете. Почему именно там?",
    "options": [
      "Любая страница подошла бы так же",
      "Скрипты на страницах выполняются при сборке",
      "Только внедрение beforeInteractive из корневого макета попадает в исходный HTML достаточно рано",
      "Встроенные скрипты запрещают id"
    ],
    "correctIndex": 2,
    "explanation": "Для выполнения до отрисовки нужно размещение на уровне документа, которое скрипты уровня страницы обеспечить не могут.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 1322,
    "type": "practical",
    "question": "Script аналитики использует strategy=\"lazyOnload\". Посетители взаимодействуют до его загрузки, потому что:",
    "options": [
      "Скрипт сломан",
      "Аналитика выполняется только на серверах",
      "lazyOnload блокирует гидратацию",
      "Он намеренно ждёт простоя браузера после критичной работы"
    ],
    "correctIndex": 3,
    "explanation": "Откладывание до простоя и есть цель стратегии для некритичных сторонних скриптов.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 1323,
    "type": "practical",
    "question": "Серверный компонент передаёт onLoad в Script, и сборка падает. Исправление — отрисовать этот Script внутри?",
    "options": [
      "Обёртки клиентского компонента",
      "Обработчика маршрута",
      "Папки public",
      "Экспорта metadata"
    ],
    "correctIndex": 0,
    "explanation": "Колбэки загрузки — это клиентские обработчики событий, поэтому компоненту-хозяину нужна клиентская граница.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 1324,
    "type": "practical",
    "question": "Встроенный Script устанавливает window.__analytics = true, но не задаёт id. Что сообщит Next.js?",
    "options": [
      "Тихое успешное выполнение со сгенерированным именем",
      "Ошибку о том, что встроенным скриптам нужен id для идентификации",
      "Автоматическое преобразование в JSON-LD",
      "Предупреждение CSS"
    ],
    "correctIndex": 1,
    "explanation": "Встроенное содержимое адресуется по id, и фреймворк требует этой идентичности.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1325,
    "type": "practical",
    "question": "Один и тот же Script аналитики с id=\"analytics\" отрисовывается двумя ветвями макета, показанными одновременно. Каково число выполнений?",
    "options": [
      "Два, по одному на ветвь",
      "Ноль при мягкой навигации",
      "Один, дедуплицировано по id",
      "Один на вкладку браузера навсегда"
    ],
    "correctIndex": 2,
    "explanation": "Стабильные id позволяют компоненту схлопнуть дубликаты в одну управляемую загрузку.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1326,
    "type": "practical",
    "question": "Виджет чата, который должен быть готов после гидратации, использует стратегию по умолчанию. Когда он загружается?",
    "options": [
      "До HTML",
      "При простое браузера спустя дни",
      "Только по клику",
      "После того как страница станет интерактивной"
    ],
    "correctIndex": 3,
    "explanation": "afterInteractive — это баланс по умолчанию для виджетов, нужных вскоре после загрузки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1327,
    "type": "practical",
    "question": "Обычный тег <script src> вставлен в JSX на серверной странице вместо next/script. Какое управляемое преимущество потеряно?",
    "options": [
      "Планирование стратегии, дедупликация и колбэки загрузки",
      "Скрипт перестаёт работать совсем",
      "Рендеринг React",
      "Доставка по HTTPS"
    ],
    "correctIndex": 0,
    "explanation": "Сырые теги выполняются неуправляемо, теряя гарантии планирования, ради которых существует компонент.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts"
    ]
  },
  {
    "id": 1328,
    "type": "practical",
    "question": "onReady выводит \"ready\" и при первой загрузке, и после клиентской навигации обратно на страницу. Это соответствует назначению onReady, потому что:",
    "options": [
      "Он срабатывает и во время сборки",
      "Он сигнализирует о готовности при монтировании в разных навигациях",
      "Он заменяет конфигурацию стратегии",
      "Он выполняется на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Колбэки готовности покрывают жизненный цикл повторного монтирования, который упускают одноразовые хуки загрузки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "client-components"
    ]
  },
  {
    "id": 1329,
    "type": "practical",
    "question": "Script со стратегией beforeInteractive по ошибке размещён на листовой странице. Каков результат со стороны фреймворка?",
    "options": [
      "Он работает как afterInteractive",
      "Он автоматически перемещается в head из любого компонента",
      "Возникает ошибка, потому что предынтерактивное внедрение допустимо только в корневом макете",
      "Он преобразуется в lazyOnload"
    ],
    "correctIndex": 2,
    "explanation": "Ограничения размещения защищают контракт раннего внедрения от случайного неправильного использования глубоко в дереве.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "layouts"
    ]
  },
  {
    "id": 1330,
    "type": "practical",
    "question": "Маркетинговый тег со strategy=\"afterInteractive\" конкурирует с гидратацией на медленном телефоне. Переход на lazyOnload в основном улучшает?",
    "options": [
      "Точность аналитики до миллисекунды",
      "Гарантии порядка выполнения скриптов",
      "Скорость серверного рендеринга",
      "Начальную интерактивность за счёт откладывания некритичной работы до простоя"
    ],
    "correctIndex": 3,
    "explanation": "Откладывание откладываемых сторонних скриптов напрямую меняет бюджет INP и LCP.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/components/script",
    "topics": [
      "scripts",
      "performance"
    ]
  },
  {
    "id": 1331,
    "type": "practical",
    "question": "Компонент использует styles.card из card.module.css. Что содержит отрисованный атрибут class?",
    "options": [
      "Глобальную буквальную строку \"card\"",
      "Ничего, модули отрисовывают объекты стилей",
      "Имя файла card.module.css",
      "Сгенерированное ограниченное имя класса, уникальное для этого модуля"
    ],
    "correctIndex": 3,
    "explanation": "CSS Modules хешируют локальные имена, поэтому styles.card разрешается в сгенерированный ограниченный селектор.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1332,
    "type": "practical",
    "question": "Корневой макет перестаёт импортировать globals.css после рефакторинга. Что теряют существующие страницы?",
    "options": [
      "Глобальные сбросы и базовые стили повсюду",
      "Только серверный рендеринг",
      "Клиентскую гидратацию",
      "Загрузку шрифтов"
    ],
    "correctIndex": 0,
    "explanation": "Удаление единственной глобальной точки входа лишает все маршруты общей базовой линии.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "layouts"
    ]
  },
  {
    "id": 1333,
    "type": "practical",
    "question": "Макет группы marketing импортирует marketing.css со сбросом для секции, а группа приложения нет. К чему применяется сброс?",
    "options": [
      "Ко всем маршрутам сайта",
      "Только к маршрутам группы marketing, несущим этот макет",
      "Только к серверным компонентам",
      "Ни к каким маршрутам; CSS группы игнорируется"
    ],
    "correctIndex": 1,
    "explanation": "Размещение ограничивает глобальные пакеты поддеревом, макет которого их импортирует.",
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
    "question": "Файл .scss использует $brand-color, определённую в variables.scss, импортированном в его начале. После установки sass скомпилированный CSS использует?",
    "options": [
      "Буквальный текст \"$brand-color\"",
      "Автоматически переменную CSS времени выполнения",
      "Разрешённое значение переменной в объявлениях",
      "Ничего, импорты SCSS игнорируются"
    ],
    "correctIndex": 2,
    "explanation": "Компиляция Sass подставляет переменные ещё до того, как браузер увидит таблицу стилей.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1335,
    "type": "practical",
    "question": ":root определяет --surface: white, а тёмный медиазапрос переопределяет её на #111. Что получит компонент, использующий var(--surface), в тёмном режиме?",
    "options": [
      "Всегда white",
      "Пустое значение, потому что переменным нужны модули",
      "Светлое значение до перезагрузки",
      "#111 из подходящего переопределения в медиазапросе"
    ],
    "correctIndex": 3,
    "explanation": "Пользовательские свойства каскадируются по медиаусловиям так же, как обычные объявления.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1336,
    "type": "practical",
    "question": "CSS пакета карусели импортируется один раз в корневом макете. Что получают страницы, использующие карусель?",
    "options": [
      "Стили вендора, упакованные вместе с глобальным импортом",
      "Никаких стилей, пока не добавлен тег link",
      "Встроенные стили, сгенерированные для каждого слайда",
      "Ошибку сборки из-за CSS вендора"
    ],
    "correctIndex": 0,
    "explanation": "Импорт CSS из пакетов — стандартный способ подключить стили сторонних компонентов.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1337,
    "type": "practical",
    "question": "Два глобальных файла задают margin у body; reset.css импортируется перед theme.css в корневом макете. При равной специфичности победитель?",
    "options": [
      "Всегда reset.css",
      "theme.css, позже в порядке исходников",
      "Алфавитный порядок",
      "Тот, который браузер загрузил первым"
    ],
    "correctIndex": 1,
    "explanation": "При равной специфичности решает порядок каскада, поэтому механизмом переопределения становится последовательность импорта.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1338,
    "type": "practical",
    "question": "Класс Tailwind dark:bg-black используется с настроенной стратегией class. Когда он применяется?",
    "options": [
      "ОС предпочитает тёмную тему, автоматически",
      "JavaScript переключает cookie",
      "Класс dark присутствует у предка согласно настроенной стратегии",
      "Страница статически сгенерирована"
    ],
    "correctIndex": 2,
    "explanation": "Стратегия варианта определяет триггер; стратегия class опирается на класс у предка.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1339,
    "type": "practical",
    "question": "Внутри CSS-модуля,\n\n```\n:global(.no-scroll) { overflow: hidden; }\n```\n\nна что это нацелено?",
    "options": [
      "Ограниченный сгенерированный класс",
      "Только элементы с атрибутом data",
      "Ничего; :global недопустим",
      "Глобальный класс .no-scroll откуда угодно"
    ],
    "correctIndex": 3,
    "explanation": ":global — это явный выход из области действия модуля для общих хуков.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css"
    ]
  },
  {
    "id": 1340,
    "type": "practical",
    "question": "Autoprefixer обрабатывает user-select: none в конвейере. Что получают старые браузеры WebKit?",
    "options": [
      "Варианты с префиксом, например -webkit-user-select, вместе со стандартным свойством",
      "Никаких объявлений вообще",
      "Вместо этого полифилл JavaScript",
      "Ошибку с требованием ручных префиксов"
    ],
    "correctIndex": 0,
    "explanation": "Автоматизация префиксов сохраняет работу написанного современного CSS в поддерживаемой матрице браузеров.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/css",
    "topics": [
      "css",
      "configuration"
    ]
  },
  {
    "id": 1341,
    "type": "practical",
    "question": "app/settings/page.tsx выбрасывает ошибку; app/settings/error.tsx существует. Что увидит посетитель при переходе на /settings?",
    "options": [
      "Интерфейс ошибки настроек, при этом корневой макет сохраняется",
      "Пустой документ",
      "Глобальную страницу not-found",
      "Содержимое страницы /about"
    ],
    "correctIndex": 0,
    "explanation": "Граница сегмента заменяет только поддерево своей страницы, оставляя окружающую оболочку работоспособной.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1342,
    "type": "practical",
    "question": "app/billing/layout.tsx сам выбрасывает ошибку, а рядом лежит app/billing/error.tsx. Какая граница может её перехватить?",
    "options": [
      "billing/error.tsx из того же сегмента",
      "Граница выше по дереву, например обработка ошибок корневого сегмента",
      "Никакая граница никогда не перехватывает макеты",
      "Файл loading.tsx для billing"
    ],
    "correctIndex": 1,
    "explanation": "Граница сегмента находится внутри своего макета, поэтому сбои макета требуют границы у предка.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1343,
    "type": "practical",
    "question": "Корневой макет выбрасывает ошибку при рендере, и существует app/global-error.tsx. Что всё-таки отрендерится?",
    "options": [
      "Совсем ничего",
      "Запасной интерфейс ошибки настроек",
      "Интерфейс глобальной ошибки с собственными html и body",
      "Частично оформленный корневой макет"
    ],
    "correctIndex": 2,
    "explanation": "Глобальная ошибка заменяет сбойный корневой документ, поэтому каркас предоставляет именно этот файл.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1344,
    "type": "practical",
    "question": "Временный сбой базы данных вызывает ошибку страницы; после восстановления пользователь нажимает кнопку повторной попытки на границе. Что произойдёт с сегментом?",
    "options": [
      "Обязательно перезагрузит весь документ",
      "Перенаправит на страницу входа",
      "Останется сломанным до повторного деплоя",
      "Попытается отрендериться заново и теперь может успешно завершиться"
    ],
    "correctIndex": 3,
    "explanation": "Повторная попытка заново выполняет сбойный сегмент, а не заставляет проходить весь жизненный цикл документа.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1345,
    "type": "practical",
    "question": "Страница выбрасывает ошибку внутри дочернего компонента, передаваемого потоком через Suspense. Что получают посетители?",
    "options": [
      "Уже отправленную оболочку плюс замену ошибкой сегмента для этой области",
      "Обрезанную страницу без возможности восстановления",
      "JSON-ошибку Route Handler",
      "Только консоль ошибок браузера"
    ],
    "correctIndex": 0,
    "explanation": "Потоковые границы заменяют сбойные области на месте после того, как оболочка отрисовалась.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "streaming"
    ]
  },
  {
    "id": 1346,
    "type": "practical",
    "question": "Route Handler выбрасывает ошибку при получении данных и не имеет catch. Что получают клиенты API?",
    "options": [
      "HTML из error.tsx",
      "Ответ 500, обработанный на уровне HTTP, а не границами страниц",
      "Ближайший макет",
      "Потоковый запасной интерфейс"
    ],
    "correctIndex": 1,
    "explanation": "Эндпоинты сами формируют ответы с ошибками, потому что их вывод не рендерится деревом интерфейса.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "route-handlers"
    ]
  },
  {
    "id": 1347,
    "type": "practical",
    "question": "В продакшене интерфейс ошибки показывает код digest из объекта ошибки. Где находится подробный стек?",
    "options": [
      "В исходном HTML для отладки",
      "В cookie",
      "В серверных логах, сопоставленных по этому digest",
      "Отправляется следующему посетителю"
    ],
    "correctIndex": 2,
    "explanation": "Код digest позволяет сопоставлять логи, не раскрывая конфиденциальные внутренности в браузере.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling"
    ]
  },
  {
    "id": 1348,
    "type": "practical",
    "question": "Страница вызывает redirect(\"/login\") внутри блока try, чей catch рендерит баннер ошибки. Правильный шаблон требует, чтобы catch делал что?",
    "options": [
      "Превращал редиректы в баннеры",
      "Возвращал там JSX страницы входа",
      "Проглатывал все выбросы",
      "Пробрасывал дальше сигналы навигации, чтобы redirect всё равно сработал"
    ],
    "correctIndex": 3,
    "explanation": "Сигналы навигации управляют ходом выполнения, и их общий перехват сломал бы редиректы.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "redirects-rewrites"
    ]
  },
  {
    "id": 1349,
    "type": "practical",
    "question": "Дочерняя страница под app/shop выбрасывает ошибку, а шапка макета shop здорова. При наличии shop/error.tsx что увидят посетители?",
    "options": [
      "Целую шапку shop с интерфейсом ошибки в области содержимого",
      "Пропавшую шапку и глобальный сбой",
      "Только подвал",
      "Редирект на /shop"
    ],
    "correctIndex": 0,
    "explanation": "Границы вложены в макеты, сохраняя здоровую оболочку предков вокруг места сбоя.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "layouts"
    ]
  },
  {
    "id": 1350,
    "type": "practical",
    "question": "instrumentation регистрирует onRequestError, логируя digest вместе с контекстом запроса. Какова его роль по сравнению с error.tsx?",
    "options": [
      "Он рендерит запасные интерфейсы",
      "Он централизованно сообщает об ошибках, пока границы занимаются восстановлением интерфейса",
      "Он заменяет серверное логирование",
      "Он выполняется в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Наблюдаемость и восстановление для пользователя — взаимодополняющие слои обработки ошибок.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/error-handling",
    "topics": [
      "error-handling",
      "project-structure"
    ]
  },
  {
    "id": 1351,
    "type": "practical",
    "question": "app/invoices/loading.tsx рендерит скелетон таблицы, а страница счетов ожидает данные. Куда ведёт мягкая навигация по ссылке из меню?",
    "options": [
      "На застывший экран без счетов",
      "На URL счетов со скелетоном внутри макета приложения",
      "На спиннер полной перезагрузки браузера",
      "На предыдущую страницу, пока данные не готовы"
    ],
    "correctIndex": 1,
    "explanation": "Мгновенные состояния загрузки обновляют URL и показывают скелетон сегмента, пока данные передаются потоком.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "navigating"
    ]
  },
  {
    "id": 1352,
    "type": "practical",
    "question": "Существуют и app/docs/loading.tsx, и app/docs/guides/loading.tsx. При переходе на /docs/guides/install используется…",
    "options": [
      "Всегда скелетон docs",
      "Оба скелетона друг над другом",
      "Скелетон guides как ближайший к целевому сегменту",
      "Никакого скелетона, потому что вложенность конфликтует"
    ],
    "correctIndex": 2,
    "explanation": "Для своего поддерева побеждает ближайшая граница загрузки.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "routing"
    ]
  },
  {
    "id": 1353,
    "type": "practical",
    "question": "Пока /orders загружается за скелетоном, боковая навигация из макета orders остаётся кликабельной, потому что:",
    "options": [
      "Скелетоны — интерактивные страницы",
      "Браузер кэширует боковую панель",
      "Загрузка задерживает только изображения",
      "Макет находится вне границы загрузки и остаётся смонтированным"
    ],
    "correctIndex": 3,
    "explanation": "Размещение границы внутри макета сохраняет общую оболочку в состоянии ожидания.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "layouts"
    ]
  },
  {
    "id": 1354,
    "type": "practical",
    "question": "Полностью статическую страницу /about открывают при наличии app/loading.tsx в корне. Скелетон обычно…",
    "options": [
      "Осмысленно не появляется, потому что содержимое готово сразу",
      "Блокирует статическую страницу на секунды",
      "Навсегда заменяет about",
      "Показывается только при ошибке"
    ],
    "correctIndex": 0,
    "explanation": "Интерфейс ожидания появляется только тогда, когда есть незавершённая работа, которую нужно перекрыть.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "static-generation"
    ]
  },
  {
    "id": 1355,
    "type": "practical",
    "question": "На панели управления с @panel loading.tsx навигация меняет только данные панели. Что показывает главная страница?",
    "options": [
      "Глобальный скелетон, заменяющий всё",
      "Скелетон панели в её области, пока главная остаётся",
      "Содержимое панели, продублированное в главную",
      "Границу ошибок"
    ],
    "correctIndex": 1,
    "explanation": "Загрузка в пределах слота оставляет ожидающие области независимыми.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "parallel-routes"
    ]
  },
  {
    "id": 1356,
    "type": "practical",
    "question": "Жёсткая загрузка медленной страницы /feed возвращает потоковый HTML. Что содержит первая отрисовка?",
    "options": [
      "Ничего, пока данные не завершатся",
      "Закэшированную старую главную страницу",
      "Макет и скелетон ленты из loading.tsx",
      "Только встроенный спиннер браузера"
    ],
    "correctIndex": 2,
    "explanation": "Начальные документы передают оболочку потоком с запасными интерфейсами сегментов ещё до разрешения данных.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 1357,
    "type": "practical",
    "question": "После скелетона выборка данных страницы выбрасывает ошибку. Какой интерфейс вступает в силу?",
    "options": [
      "Скелетон навсегда",
      "Только макет с пустым содержимым",
      "Редирект на loading",
      "Запасной интерфейс ближайшей границы ошибок"
    ],
    "correctIndex": 3,
    "explanation": "Состояния ожидания и ошибки передают управление соответствующим границам.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "error-handling"
    ]
  },
  {
    "id": 1358,
    "type": "practical",
    "question": "Показывается ли скелетон при повторном переходе на /feed, когда его данные уже попали в кэш роутера?",
    "options": [
      "Обычно нет, потому что данные готовы мгновенно",
      "Всё время полной загрузки при каждом переходе",
      "Только по вторникам в режиме разработки",
      "Как постоянный оверлей"
    ],
    "correctIndex": 0,
    "explanation": "Закэшированные данные маршрута убирают интервал ожидания, для которого существует скелетон.",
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
    "question": "Скелетон точно совпадает по высоте строк с входящей таблицей. Когда данные появляются, сдвиг макета…",
    "options": [
      "Максимален",
      "Минимизирован, потому что геометрия была зарезервирована",
      "Не меняется от дизайна скелетона",
      "Определяется только размерами изображений"
    ],
    "correctIndex": 1,
    "explanation": "Заглушки, совпадающие по размеру, — осознанное средство против сдвига макета (CLS).",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "performance"
    ]
  },
  {
    "id": 1360,
    "type": "practical",
    "question": "Страница оборачивает в Suspense только медленную диаграмму, а остальное сразу рендерится на сервере. По сравнению с loading.tsx сегмента какова область действия запасного интерфейса?",
    "options": [
      "Весь сегмент страницы",
      "Корневой макет",
      "Только область диаграммы",
      "Всё приложение"
    ],
    "correctIndex": 2,
    "explanation": "Ручные границы внутри страницы дают более точную гранулярность потоковой передачи, чем файлы загрузки уровня сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/loading",
    "topics": [
      "loading-ui",
      "streaming"
    ]
  },
  {
    "id": 1361,
    "type": "practical",
    "question": "Существует app/products/[id]/not-found.tsx, и для отсутствующего id страница вызывает notFound(). Что увидит посетитель?",
    "options": [
      "Пустую страницу",
      "Страницу товара с пустыми полями",
      "Интерфейс not-found товаров внутри окружающих макетов",
      "Редирект на /products"
    ],
    "correctIndex": 2,
    "explanation": "Для неудачного поиска товара рендерится ближайшая граница not-found.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 1362,
    "type": "practical",
    "question": "Под app/teams нет сегментного not-found, зато есть корневой app/not-found.tsx. Что покажет переход на /teams/missing/extra?",
    "options": [
      "Стандартную страницу фреймворка, игнорирующую корневой файл",
      "Только макет teams",
      "Ошибку 500",
      "Корневой интерфейс not-found после всплытия"
    ],
    "correctIndex": 3,
    "explanation": "Рендер несовпавшего маршрута всплывает к ближайшей объявленной границе, здесь к корневой.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "routing"
    ]
  },
  {
    "id": 1363,
    "type": "practical",
    "question": "Страница оборачивает поиск в try/catch и на каждый catch рендерит <p>No error</p>. Что тогда даст notFound() для отсутствующего идентификатора?",
    "options": [
      "Страницу 200, скрывающую отсутствующий ресурс, потому что сигнал был проглочен",
      "Надлежащую страницу 404",
      "Цикл редиректов",
      "Ошибку сборки в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Общий catch должен пробрасывать сигналы навигации, иначе 404 никогда не отрендерится.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "error-handling"
    ]
  },
  {
    "id": 1364,
    "type": "practical",
    "question": "Жёсткое обновление открывает /does-not-exist/deep, а есть только корневой кастомный not-found. Что содержит ответ?",
    "options": [
      "Статус 200 с содержимым главной",
      "Статус 404 с кастомным корневым интерфейсом в корневом макете",
      "Редирект на /",
      "Ближайший скелетон загрузки"
    ],
    "correctIndex": 1,
    "explanation": "Несовпавшие жёсткие загрузки рендерят всплывшую границу not-found со статусом 404.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 1365,
    "type": "practical",
    "question": "Включён globalNotFound, и случайный /nope ничему не соответствует. Какой файл может полностью взять на себя этот ответ?",
    "options": [
      "app/products/not-found.tsx",
      "app/error.tsx",
      "app/global-not-found.tsx",
      "Только public/404.html"
    ],
    "correctIndex": 2,
    "explanation": "Глобальный not-found существует для запросов вне любой границы сегмента.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "configuration"
    ]
  },
  {
    "id": 1366,
    "type": "practical",
    "question": "Обработчик API для отсутствующего заказа возвращает.\n\n```\n\nNextResponse.json({ error: \"not found\" }, { status: 404 })\n\n```\n\nЧто увидят клиенты API?",
    "options": [
      "HTML-страницу not-found",
      "Редирект на страницу заказа",
      "Границу ошибок сегмента",
      "JSON 404, соответствующий контракту эндпоинта"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики сообщают об отсутствующих ресурсах через HTTP-ответы, а не через границы страниц.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "route-handlers"
    ]
  },
  {
    "id": 1367,
    "type": "practical",
    "question": "app/docs/[slug]/page.tsx не находит документ и вызывает notFound(); app/docs/not-found.tsx рендерит поле поиска. Шапка макета docs остаётся, потому что:",
    "options": [
      "Интерфейс not-found рендерится внутри макетов предков",
      "Граница заменяет документ",
      "Страницы docs являются клиентскими компонентами",
      "Поля поиска глобальны"
    ],
    "correctIndex": 0,
    "explanation": "Границы сегментов вложены в свои макеты, сохраняя общую оболочку вокруг сообщения.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "layouts"
    ]
  },
  {
    "id": 1368,
    "type": "practical",
    "question": "В проекте на Pages Router отсутствующие URL настраивают через pages/404.tsx. Какой аналог App Router его заменяет?",
    "options": [
      "app/404/page.tsx",
      "Сегментные файлы not-found.tsx",
      "public/404.html",
      "app/global-error.tsx"
    ],
    "correctIndex": 1,
    "explanation": "App Router переименовал это соглашение в файл всплывающей границы.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "pages-router"
    ]
  },
  {
    "id": 1369,
    "type": "practical",
    "question": "Поиск для /products/7 успешен. notFound() не вызывается, и страница рендерит товар 7 со статусом…",
    "options": [
      "404, потому что маршрут динамический",
      "500 из поиска",
      "200, как обычно",
      "302 на not-found"
    ],
    "correctIndex": 2,
    "explanation": "Найденные ресурсы рендерятся нормально; исход меняет только явный сигнал.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found",
      "dynamic-routes"
    ]
  },
  {
    "id": 1370,
    "type": "practical",
    "question": "Краулер запрашивает /old-article после удаления страницы, и срабатывает notFound(). Что он получит?",
    "options": [
      "200, чтобы избежать штрафа",
      "500",
      "Мягкий редирект на главную",
      "404, сообщающий об удалении"
    ],
    "correctIndex": 3,
    "explanation": "Правильный статус 404 — это машиночитаемый сигнал о том, что ресурс исчез.",
    "docUrl": "https://nextjs.org/docs/app/api-reference/file-conventions/not-found",
    "topics": [
      "not-found"
    ]
  },
  {
    "id": 1371,
    "type": "practical",
    "question": "Конфигурация Playwright задаёт команду webServer \"npm run build && npm run start\" с reuseExistingServer false в CI. Что поэтому делает каждый запуск CI?",
    "options": [
      "Переиспользует устаревший сервер с ноутбука",
      "Пропускает сборку, потому что тесты компилируют",
      "Запускает вместо этого сервер разработки",
      "Создаёт свежую продакшен-сборку и запускает собственный сервер"
    ],
    "correctIndex": 3,
    "explanation": "CI не должен наследовать неизвестные процессы; свежая продакшен-сборка соответствует условиям развёртывания.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "deployment"
    ]
  },
  {
    "id": 1372,
    "type": "practical",
    "question": "Компонентный тест Vitest выполняет render(<Nav/>), а затем screen.getByRole(\"link\", { name: \"Billing\" }). На что он опирается?",
    "options": [
      "Запросы к DOM jsdom, соответствующие ролям доступности",
      "Настоящий маршрутизатор в браузере",
      "Фикстуру page из Playwright",
      "Серверный рендеринг на порту"
    ],
    "correctIndex": 0,
    "explanation": "Testing Library обращается к имитированному DOM по роли, повторяя то, как пользователи воспринимают элементы управления.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "client-components"
    ]
  },
  {
    "id": 1373,
    "type": "practical",
    "question": "Клиентский компонент вызывает usePathname из next/navigation. Его юнит-тест подменяет модуль так, чтобы тот возвращал \"/billing\", чтобы можно было проверить?",
    "options": [
      "Строку базы данных",
      "Что ссылка на биллинг получает стиль активного состояния",
      "Режим статической генерации",
      "Трассировки Playwright"
    ],
    "correctIndex": 1,
    "explanation": "Мок хука предоставляет контекст маршрутизатора, которого изолированный рендер дать не может.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "navigating"
    ]
  },
  {
    "id": 1374,
    "type": "practical",
    "question": "Интеграционный тест запрашивает GET /api/health у запущенного тестового сервера и ожидает { ok: true }. Что проверяет набор тестов?",
    "options": [
      "Компонент в jsdom",
      "Страницу браузера Playwright",
      "Настоящий обработчик маршрута через HTTP в Node",
      "Снимок исходного кода"
    ],
    "correctIndex": 2,
    "explanation": "Тесты на уровне HTTP проверяют обработчики и сериализацию без накладных расходов браузера.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "route-handlers"
    ]
  },
  {
    "id": 1375,
    "type": "practical",
    "question": "Два E2E-теста используют один общий админский аккаунт и переименовывают одну и ту же организацию. Они периодически падают при параллельном запуске. Какое исправление?",
    "options": [
      "Вслепую увеличить тайм-ауты",
      "Удалить проверки",
      "Запускать только в режиме разработки",
      "Изолировать фикстуры для каждого теста или воркера"
    ],
    "correctIndex": 3,
    "explanation": "Общие изменяемые фикстуры — классический источник нестабильности при параллельном запуске; изоляция устраняет взаимные помехи.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1376,
    "type": "practical",
    "question": "Тест сценария под залогиненным пользователем переиспользует аутентифицированный контекст браузера, сохранённый как storageState. Что он проверяет?",
    "options": [
      "Страницы за логином с использованием сохранённого состояния сессии",
      "Содержимое статического экспорта",
      "Генерацию подмножеств шрифтов",
      "Вывод оптимизатора изображений"
    ],
    "correctIndex": 0,
    "explanation": "Сохранённое состояние аутентификации позволяет наборам тестов попадать в защищённые разделы, не повторяя шаги входа.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "cookies"
    ]
  },
  {
    "id": 1377,
    "type": "practical",
    "question": "Проверка axe в Playwright отмечает кнопку без доступного имени на /cart. Этот сбой — это?",
    "options": [
      "Ошибка типов",
      "Нарушение доступности, пойманное до того, как его встретят пользователи",
      "Промах кэша",
      "Конфликт маршрутизации"
    ],
    "correctIndex": 1,
    "explanation": "Автоматизированные аудиты выявляют отсутствующие имена и подписи во время прогона тестов, а не после релиза.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "performance"
    ]
  },
  {
    "id": 1378,
    "type": "practical",
    "question": "NODE_ENV=test загружает API_URL из .env.test.local. Что получит компонентный тест, читающий его?",
    "options": [
      "Всегда продакшен-URL",
      "undefined, потому что тесты пропускают файлы окружения",
      "Значение из тестового файла по приоритету окружения",
      "Значение, внедрённое браузером"
    ],
    "correctIndex": 2,
    "explanation": "Слои dotenv для тестов удерживают наборы тестов на фикстурах, а не на реальных сервисах.",
    "docUrl": "https://nextjs.org/docs/app/guides/testing",
    "topics": [
      "testing",
      "environment-variables"
    ]
  },
  {
    "id": 1379,
    "type": "practical",
    "question": "Тесту нужно проверить асинхронную страницу серверного компонента с запросами к базе данных и границами Suspense. Какой уровень самый реалистичный?",
    "options": [
      "Чистый рендер в jsdom без сервера",
      "Снимок исходного файла",
      "Только линт CSS",
      "Интеграционный тест или E2E-тест Playwright против запущенного приложения"
    ],
    "correctIndex": 3,
    "explanation": "Серверное исполнение фреймворка и стриминг достоверно передаются только запуском приложения.",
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
    "question": "Тест серверного действия подменяет модуль действия в тесте клиентской формы так, чтобы он возвращал { error: \"Taken\" }. Что он проверяет?",
    "options": [
      "Что форма отображает возвращённое состояние ошибки",
      "Правила уникальности в базе данных",
      "HTTP-коды состояния",
      "Результат статической генерации"
    ],
    "correctIndex": 0,
    "explanation": "Мок на границе действия изолирует поведение состояния формы от слоя хранения.",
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
    "question": "Dockerfile копирует .next/standalone и выполняет CMD [\"node\", \"server.js\"]. Какую команду фактически исполняет контейнер?",
    "options": [
      "Точку входа сервера Node, сформированную трассировкой standalone",
      "next start",
      "next build",
      "npm install next"
    ],
    "correctIndex": 0,
    "explanation": "Результат standalone обслуживается напрямую сгенерированным сервером через node, и next CLI во время работы не нужен.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "next-config"
    ]
  },
  {
    "id": 1382,
    "type": "practical",
    "question": "Контейнер standalone отдаёт страницы, но чанки /_next/static возвращают 404. Какого шага развёртывания не хватает?",
    "options": [
      "Копирования src обратно в образ",
      "Копирования .next/static в дерево standalone",
      "Копирования тестов в продакшен",
      "package-lock.json"
    ],
    "correctIndex": 1,
    "explanation": "Трассированный результат не включает статические ресурсы, поэтому образ должен вручную разместить их рядом с сервером.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1383,
    "type": "practical",
    "question": "Публичные изображения по адресу /logo.png тоже возвращают 404 в образе standalone. Исправление повторяет шаг со статикой и заключается в копировании?",
    "options": [
      "node_modules",
      "app/global-error.tsx",
      "public/ в дерево среды выполнения",
      "next-env.d.ts"
    ],
    "correctIndex": 2,
    "explanation": "Публичные файлы не входят в трассированный серверный результат, и их нужно доставлять явно.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "project-structure"
    ]
  },
  {
    "id": 1384,
    "type": "practical",
    "question": "Платформа назначает PORT=9000, и команда запуска обновлена с -p 9000. Без этого сервер слушает?",
    "options": [
      "9000 от платформы автоматически",
      "Всегда порт 80",
      "Никакой порт, только unix-сокеты",
      "Порт 3000 по умолчанию, куда трафик платформы никогда не доходит"
    ],
    "correctIndex": 3,
    "explanation": "next start по умолчанию использует порт 3000, если не указано иное, поэтому порты платформы при необходимости нужно передавать явно.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1385,
    "type": "practical",
    "question": "Экспортированный сайт out/ развёрнут на статическом хостинге, но обработчик маршрута /api/feed возвращает 404. Почему?",
    "options": [
      "У статических хостов нет сервера для исполнения обработчиков маршрутов",
      "Обработчикам нужен TypeScript",
      "Файл обработчика назван неправильно",
      "CDN блокируют JSON"
    ],
    "correctIndex": 0,
    "explanation": "Экспорт замораживает HTML на этапе сборки; эндпоинты, работающие во время запроса, требуют серверной среды выполнения.",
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
    "question": "NEXT_PUBLIC_API_URL должен различаться для каждой платформы развёртывания и задаётся как переменная платформы до сборки. Что нужно, чтобы позже изменить его для существующих клиентов?",
    "options": [
      "Только перезапуск",
      "Пересборка и повторное развёртывание, потому что значения встраиваются при сборке",
      "Очистка куки",
      "Изменение DNS"
    ],
    "correctIndex": 1,
    "explanation": "Переменные с префиксом вмораживаются в бандлы на этапе компиляции, поэтому повторное развёртывание становится частью изменения.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "environment-variables"
    ]
  },
  {
    "id": 1387,
    "type": "practical",
    "question": "Приложение развёрнуто по адресу https://example.com/portal через прокси, и basePath равен \"/portal\". Куда ведут сгенерированные ссылки?",
    "options": [
      "На голые пути, которые дают 404 за пределами корня прокси",
      "Всегда на корень хоста прокси",
      "Последовательно на /portal/...",
      "На относительные хэши"
    ],
    "correctIndex": 2,
    "explanation": "basePath заставляет фреймворк добавлять префикс к каждому сгенерированному URL при развёртывании по подпути.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "configuration"
    ]
  },
  {
    "id": 1388,
    "type": "practical",
    "question": "Балансировщик нагрузки опрашивает GET /api/health, который возвращает { ok: true } из крошечного обработчика. Чего избегают пробы?",
    "options": [
      "TLS полностью",
      "Всей сети",
      "Заголовков аутентификации",
      "Рендеринга дорогих страниц только ради проверки работоспособности"
    ],
    "correctIndex": 3,
    "explanation": "Отдельный дешёвый эндпоинт отделяет проверки готовности от затрат на рендеринг страниц.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "route-handlers"
    ]
  },
  {
    "id": 1389,
    "type": "practical",
    "question": "Хэшированный чанк /_next/static/chunk-abc123.js кэшируется как неизменяемый на год. Позднее развёртывание меняет этот код, так что клиенты загружают?",
    "options": [
      "Новый хэшированный URL, созданный новой сборкой",
      "Тот же URL с устаревшими байтами навсегда",
      "Ничего, чанки никогда не кэшируются",
      "Вместо этого оптимизатор изображений"
    ],
    "correctIndex": 0,
    "explanation": "Хэширование содержимого делает длительное время жизни кэша безопасным при развёртываниях.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment",
      "caching"
    ]
  },
  {
    "id": 1390,
    "type": "practical",
    "question": "Неудачный релиз откатывают, направляя трафик на предыдущий артефакт развёртывания. От чего зависит безопасный откат?",
    "options": [
      "От пересборки по памяти",
      "От неизменяемых артефактов сборки, сохраняемых для каждого релиза",
      "От правки .next на месте",
      "От удаления переменных окружения"
    ],
    "correctIndex": 1,
    "explanation": "Сохранённые неизменяемые артефакты превращают откат в перенаправление трафика обратно, а не в восстановление.",
    "docUrl": "https://nextjs.org/docs/app/getting-started/deploying",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1391,
    "type": "practical",
    "question": "Анализатор бандла показывает библиотеку графиков на 400KB внутри чанка главной страницы, хотя графики появляются только после прокрутки. Каково точечное исправление?",
    "options": [
      "Увеличить все времена кэширования",
      "Загружать график лениво через next/dynamic или разделение кода",
      "Пометить каждое изображение как priority",
      "Отключить минификацию"
    ],
    "correctIndex": 1,
    "explanation": "Отложенная загрузка тяжёлых виджетов ниже первого экрана убирает их из критической начальной нагрузки.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1392,
    "type": "practical",
    "question": "Компонент карты использует window на уровне модуля и динамически импортируется с ssr: false из клиентской страницы. Почему здесь ssr: false?",
    "options": [
      "Чтобы ускорить сервер",
      "Чтобы закэшировать его в public",
      "Потому что компонент работает только на клиенте и не может рендериться на сервере",
      "Чтобы пропустить TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Код, работающий только в браузере, не должен исполняться при серверном рендеринге, поэтому подходит динамическая загрузка только для клиента.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "client-components"
    ]
  },
  {
    "id": 1393,
    "type": "practical",
    "question": "Каждое изображение галереи получает priority, и LCP ухудшается. В чём причина?",
    "options": [
      "Изображения стали статическими",
      "Подмножества шрифтов выросли",
      "Кэш маршрутизатора очистился",
      "Предзагрузки конкурируют и задерживают настоящий крупнейший контент"
    ],
    "correctIndex": 3,
    "explanation": "Поголовный priority размывает бюджет ранней загрузки сети, который больше всего нужен главному изображению.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1394,
    "type": "practical",
    "question": "Тяжёлая библиотека дат импортируется целиком из своего barrel-файла в клиентском листовом компоненте. Что в основном улучшают optimizePackageImports или прямые импорты?",
    "options": [
      "Устранение неиспользуемого кода, чтобы лишние модули уходили из бандла",
      "Серверный TTFB",
      "Форматы изображений",
      "Теги кэша"
    ],
    "correctIndex": 0,
    "explanation": "Точные импорты позволяют бандлеру отбрасывать неиспользуемый код из больших barrel-пакетов.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "next-config"
    ]
  },
  {
    "id": 1395,
    "type": "practical",
    "question": "useReportWebVitals фиксирует всплески CLS на странице с поздно загружаемыми изображениями. Какое структурное исправление, скорее всего, нужно?",
    "options": [
      "Больше изображений с priority",
      "Зарезервированные размеры или контейнеры пропорций для медиа",
      "Отключение отчётов о метриках",
      "Статический экспорт"
    ],
    "correctIndex": 1,
    "explanation": "Поздно приходящие медиа без зарезервированного места — классический источник смещений, который выявляет эта метрика.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1396,
    "type": "practical",
    "question": "Перенос преобразования статистики (не его интерактивного графика) в серверный компонент уменьшает клиентский чанк, потому что:",
    "options": [
      "React кэширует преобразования",
      "Графики рендерятся без данных",
      "Библиотека преобразований теперь остаётся только на сервере",
      "Бандлы игнорируют импорты"
    ],
    "correctIndex": 2,
    "explanation": "Держать тяжёлую обработку на сервере, отдавая простые результаты, — стандартный приём для уменьшения бандла.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "server-components"
    ]
  },
  {
    "id": 1397,
    "type": "practical",
    "question": "ANALYZE=true npm run build с обёрткой анализатора бандла создаёт?",
    "options": [
      "Более быстрый продакшен-сервер",
      "Автоматическое удаление кода",
      "Новые статические страницы",
      "Интерактивный отчёт о составе чанков для изучения"
    ],
    "correctIndex": 3,
    "explanation": "Анализатор визуализирует, куда ушли байты, чтобы оптимизация опиралась на данные, а не на догадки.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "deployment"
    ]
  },
  {
    "id": 1398,
    "type": "practical",
    "question": "Телефон загружает главное изображение шириной 3000px для слота 380px, ухудшая LCP. Чего не хватает?",
    "options": [
      "sizes и адаптивных кандидатов, соответствующих отображаемой ширине",
      "priority на каждом изображении",
      "Собственного сервера",
      "Отключения ленивой загрузки везде"
    ],
    "correctIndex": 0,
    "explanation": "Именно выбор кандидатов, привязанный к размеру отображения, предотвращает загрузку чрезмерно больших главных изображений.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance",
      "images"
    ]
  },
  {
    "id": 1399,
    "type": "practical",
    "question": "Логи запросов показывают три последовательных некэшированных вызова API на каждый рендер страницы. Какие здесь признаки проблем с производительностью?",
    "options": [
      "Слишком много параллелизма",
      "Водопад запросов и упущенные возможности кэширования",
      "Шрифты разбиваются на подмножества",
      "Изображения оптимизируются"
    ],
    "correctIndex": 1,
    "explanation": "Логи превращают расплывчатую медлительность в выявленные проблемы оркестрации и кэширования.",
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
    "question": "Полевые метрики ухудшаются только на бюджетных Android-устройствах, тогда как лабораторные оценки на десктопе остаются зелёными. Что упускают, опираясь только на лабораторные данные?",
    "options": [
      "Ошибки типов",
      "Имена маршрутов",
      "Реальное разнообразие устройств и сетей в продакшене",
      "Названия семейств шрифтов"
    ],
    "correctIndex": 2,
    "explanation": "Телеметрия реальных пользователей — это корректирующая линза для условий, которые лаборатории не воспроизводят.",
    "docUrl": "https://nextjs.org/docs/app/guides/production-checklist",
    "topics": [
      "performance"
    ]
  }
];
