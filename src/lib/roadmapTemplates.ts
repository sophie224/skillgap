import type { TaskKind } from './database.types'

export type TemplateTask = { title: string; kind: TaskKind; minutes: number; resourceUrl?: string }
export type SkillTemplate = { weekTitle: string; tasks: TemplateTask[] }

export const SKILL_TEMPLATES: Record<string, SkillTemplate> = {
  react: {
    weekTitle: 'React in depth',
    tasks: [
      { title: 'Read "Thinking in React"', kind: 'docs', minutes: 30, resourceUrl: 'https://react.dev/learn/thinking-in-react' },
      { title: 'Learn state and effects the modern way', kind: 'docs', minutes: 40, resourceUrl: 'https://react.dev/learn/managing-state' },
      { title: 'Build a filterable list with lifted state', kind: 'exercise', minutes: 45 },
      { title: 'Refactor a component into custom hooks', kind: 'project', minutes: 60 },
    ],
  },
  typescript: {
    weekTitle: 'TypeScript you will use daily',
    tasks: [
      { title: 'Read the TypeScript handbook basics', kind: 'docs', minutes: 40, resourceUrl: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html' },
      { title: 'Narrowing and union types', kind: 'docs', minutes: 30, resourceUrl: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html' },
      { title: 'Type a small API response end to end', kind: 'exercise', minutes: 45 },
      { title: 'Generics in practice: a typed fetch helper', kind: 'project', minutes: 50 },
    ],
  },
  javascript: {
    weekTitle: 'Modern JavaScript',
    tasks: [
      { title: 'Work through the MDN JavaScript guide', kind: 'docs', minutes: 45, resourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
      { title: 'Promises and async/await', kind: 'docs', minutes: 30, resourceUrl: 'https://javascript.info/async' },
      { title: 'Array methods: map, filter, reduce drills', kind: 'exercise', minutes: 30 },
      { title: 'Build a small app without a framework', kind: 'project', minutes: 60 },
    ],
  },
  'html-css': {
    weekTitle: 'Layout with HTML and CSS',
    tasks: [
      { title: 'Learn CSS layout on web.dev', kind: 'course', minutes: 45, resourceUrl: 'https://web.dev/learn/css' },
      { title: 'Flexbox and grid by example', kind: 'docs', minutes: 30, resourceUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout' },
      { title: 'Rebuild a landing page from a screenshot', kind: 'project', minutes: 60 },
      { title: 'Make it responsive from 375px wide', kind: 'exercise', minutes: 30 },
    ],
  },
  tailwind: {
    weekTitle: 'Tailwind CSS',
    tasks: [
      { title: 'Read the core concepts', kind: 'docs', minutes: 30, resourceUrl: 'https://tailwindcss.com/docs/styling-with-utility-classes' },
      { title: 'Responsive design and dark mode', kind: 'docs', minutes: 20, resourceUrl: 'https://tailwindcss.com/docs/responsive-design' },
      { title: 'Restyle one of your pages with Tailwind', kind: 'exercise', minutes: 45 },
      { title: 'Set up a theme with your own colors', kind: 'exercise', minutes: 30 },
    ],
  },
  nextjs: {
    weekTitle: 'Next.js basics',
    tasks: [
      { title: 'Follow the Next.js learn course', kind: 'course', minutes: 60, resourceUrl: 'https://nextjs.org/learn' },
      { title: 'Server and client components', kind: 'docs', minutes: 30, resourceUrl: 'https://nextjs.org/docs/app/getting-started/server-and-client-components' },
      { title: 'Build a page that fetches data on the server', kind: 'exercise', minutes: 45 },
      { title: 'Deploy it to Vercel', kind: 'project', minutes: 30 },
    ],
  },
  nodejs: {
    weekTitle: 'Node.js on the server',
    tasks: [
      { title: 'Read "Learn Node.js"', kind: 'docs', minutes: 40, resourceUrl: 'https://nodejs.org/en/learn' },
      { title: 'Read and write files, use environment variables', kind: 'exercise', minutes: 30 },
      { title: 'Build a small JSON API', kind: 'project', minutes: 60 },
      { title: 'Handle errors and status codes', kind: 'exercise', minutes: 30 },
    ],
  },
  'rest-apis': {
    weekTitle: 'Working with REST APIs',
    tasks: [
      { title: 'HTTP methods and status codes', kind: 'docs', minutes: 30, resourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods' },
      { title: 'Using fetch with loading and error states', kind: 'docs', minutes: 30, resourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
      { title: 'Call a public API and show the results', kind: 'exercise', minutes: 45 },
      { title: 'Add pagination and retry to your API calls', kind: 'project', minutes: 45 },
    ],
  },
  graphql: {
    weekTitle: 'GraphQL basics',
    tasks: [
      { title: 'Read "Introduction to GraphQL"', kind: 'docs', minutes: 40, resourceUrl: 'https://graphql.org/learn/' },
      { title: 'Write queries with variables and fragments', kind: 'exercise', minutes: 30 },
      { title: 'Build a page that reads from a GraphQL API', kind: 'project', minutes: 60 },
    ],
  },
  sql: {
    weekTitle: 'SQL you will use',
    tasks: [
      { title: 'Interactive SQL lessons 1–6', kind: 'course', minutes: 45, resourceUrl: 'https://sqlbolt.com/' },
      { title: 'JOINs with two and three tables', kind: 'exercise', minutes: 30, resourceUrl: 'https://sqlbolt.com/lesson/select_queries_with_joins' },
      { title: 'GROUP BY and aggregates', kind: 'exercise', minutes: 30, resourceUrl: 'https://sqlbolt.com/lesson/select_queries_with_aggregates' },
      { title: 'Write 10 queries against your own Supabase data', kind: 'project', minutes: 45 },
    ],
  },
  postgresql: {
    weekTitle: 'PostgreSQL',
    tasks: [
      { title: 'Read the PostgreSQL tutorial', kind: 'docs', minutes: 45, resourceUrl: 'https://www.postgresql.org/docs/current/tutorial.html' },
      { title: 'Indexes and EXPLAIN', kind: 'docs', minutes: 30, resourceUrl: 'https://www.postgresql.org/docs/current/using-explain.html' },
      { title: 'Design tables for a small app with foreign keys', kind: 'exercise', minutes: 45 },
      { title: 'Write a view and a function', kind: 'project', minutes: 45 },
    ],
  },
  'testing-vitest': {
    weekTitle: 'Testing basics',
    tasks: [
      { title: 'Read the Vitest getting started guide', kind: 'docs', minutes: 20, resourceUrl: 'https://vitest.dev/guide/' },
      { title: 'Write unit tests for three pure functions', kind: 'exercise', minutes: 30 },
      { title: 'Mocking and spies', kind: 'docs', minutes: 25, resourceUrl: 'https://vitest.dev/guide/mocking' },
      { title: 'Add tests to one of your projects and run them in watch mode', kind: 'project', minutes: 60 },
    ],
  },
  'testing-library': {
    weekTitle: 'Testing React components',
    tasks: [
      { title: 'Read the Testing Library intro', kind: 'docs', minutes: 20, resourceUrl: 'https://testing-library.com/docs/' },
      { title: 'Which query should I use?', kind: 'docs', minutes: 15, resourceUrl: 'https://testing-library.com/docs/queries/about' },
      { title: 'Test a form: typing, submit and errors', kind: 'exercise', minutes: 45 },
      { title: 'Quiz yourself: queries and matchers', kind: 'quiz', minutes: 15 },
    ],
  },
  playwright: {
    weekTitle: 'End-to-end tests',
    tasks: [
      { title: 'Install Playwright and run the example', kind: 'docs', minutes: 30, resourceUrl: 'https://playwright.dev/docs/intro' },
      { title: 'Write a test for log in and log out', kind: 'exercise', minutes: 45 },
      { title: 'Locators and auto-waiting', kind: 'docs', minutes: 20, resourceUrl: 'https://playwright.dev/docs/locators' },
      { title: 'Run your tests in CI', kind: 'project', minutes: 40 },
    ],
  },
  git: {
    weekTitle: 'Git with confidence',
    tasks: [
      { title: 'Read Pro Git chapters 2 and 3', kind: 'docs', minutes: 45, resourceUrl: 'https://git-scm.com/book/en/v2' },
      { title: 'Practice branching visually', kind: 'exercise', minutes: 30, resourceUrl: 'https://learngitbranching.js.org/' },
      { title: 'Rebase, squash and resolve a conflict', kind: 'exercise', minutes: 30 },
      { title: 'Open a pull request with a clear description', kind: 'project', minutes: 20 },
    ],
  },
  docker: {
    weekTitle: 'Docker basics',
    tasks: [
      { title: 'Docker get started guide', kind: 'course', minutes: 45, resourceUrl: 'https://docs.docker.com/get-started/' },
      { title: 'Write a Dockerfile for a Node or Vite app', kind: 'exercise', minutes: 40 },
      { title: 'Run an app and a database with Compose', kind: 'project', minutes: 45, resourceUrl: 'https://docs.docker.com/compose/' },
    ],
  },
  'ci-cd': {
    weekTitle: 'CI/CD with GitHub Actions',
    tasks: [
      { title: 'Read the GitHub Actions quickstart', kind: 'docs', minutes: 25, resourceUrl: 'https://docs.github.com/en/actions/writing-workflows/quickstart' },
      { title: 'Run lint and tests on every push', kind: 'exercise', minutes: 40 },
      { title: 'Add a status badge to your README', kind: 'exercise', minutes: 10 },
      { title: 'Deploy automatically after tests pass', kind: 'project', minutes: 45 },
    ],
  },
  figma: {
    weekTitle: 'Figma for developers',
    tasks: [
      { title: 'Figma basics for developers', kind: 'course', minutes: 40, resourceUrl: 'https://help.figma.com/hc/en-us' },
      { title: 'Inspect a design and read spacing and colors', kind: 'exercise', minutes: 30 },
      { title: 'Build one screen from a Figma file', kind: 'project', minutes: 60 },
    ],
  },
  accessibility: {
    weekTitle: 'Accessibility',
    tasks: [
      { title: 'Learn accessibility on web.dev', kind: 'course', minutes: 45, resourceUrl: 'https://web.dev/learn/accessibility' },
      { title: 'Use only the keyboard on your own app', kind: 'exercise', minutes: 20 },
      { title: 'Check contrast and fix three problems', kind: 'exercise', minutes: 30 },
      { title: 'Learn the WCAG quick reference', kind: 'docs', minutes: 25, resourceUrl: 'https://www.w3.org/WAI/WCAG22/quickref/' },
    ],
  },
  supabase: {
    weekTitle: 'Supabase',
    tasks: [
      { title: 'Supabase with React quickstart', kind: 'docs', minutes: 30, resourceUrl: 'https://supabase.com/docs/guides/getting-started/quickstarts/reactjs' },
      { title: 'Row Level Security', kind: 'docs', minutes: 30, resourceUrl: 'https://supabase.com/docs/guides/database/postgres/row-level-security' },
      { title: 'Add auth and one protected table to an app', kind: 'project', minutes: 60 },
    ],
  },
}

export function fallbackTemplate(skillName: string): SkillTemplate {
  return {
    weekTitle: skillName,
    tasks: [
      { title: `Read the official ${skillName} docs: getting started`, kind: 'docs', minutes: 40 },
      { title: `Follow one free beginner tutorial on ${skillName}`, kind: 'video', minutes: 45 },
      { title: `Build something small with ${skillName}`, kind: 'project', minutes: 60 },
      { title: `Write down 5 things you learned about ${skillName}`, kind: 'quiz', minutes: 15 },
    ],
  }
}
