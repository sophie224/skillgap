---
name: build-page
description: Build or redesign a SkillGap page or UI component so it matches the mockup and the project style. Use when making the Dashboard, Roadmap, Skills, Jobs, login or any other screen.
---

# Build a page

1. Read the design: the "SkillGap new look" canvas (https://claude.ai/artifact/2AjrmwZ3L1dgpgxNkzCMGL) with `list_files` and `read_file`. Find the artboard for this page. If the page has no artboard yet, follow the same Night Shift style (see CLAUDE.md).
2. Look at `src/index.css` (theme colors), `src/components/layout/` and existing pages to copy their style.
3. Structure:
   - Page file in `src/pages/NamePage.tsx`, named export. Reused parts go in `src/components/`.
   - Data comes from `src/lib/api.ts` only.
   - Add the route in `src/App.tsx` and the link in `Sidebar.tsx` if needed.
4. Every page that loads data shows three states: **loading** (skeleton or spinner), **empty** (friendly text and a button to the next action), **error** (short message and a retry button).
5. Style: Night Shift rules from CLAUDE.md: theme colors only, orange `you` = user, blue `need` = job, `font-display` titles, `font-mono` numbers, `rounded-3xl` cards. Must work on mobile (from 375px wide) and desktop.
6. Accessibility: real `<button>` and `<label>`, alt text, visible focus, text contrast that is easy to read.
7. No code comments. No new libraries without asking.
8. Check it: `npm run build`, `npm run lint`, then open it in the browser at desktop and mobile size and look at a screenshot.
