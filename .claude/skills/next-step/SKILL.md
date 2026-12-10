---
name: next-step
description: Start the next step of the SkillGap build plan in docs/ROADMAP.md. Use when the user says "continue", "next step" or "start step N".
---

# Start the next roadmap step

1. Read `docs/ROADMAP.md`. Find the first step that is not done (or the step number the user gave).
2. Read the files that step touches, `src/lib/api.ts` and `docs/DATABASE.md` if data is involved.
3. If the step builds a page, use the `build-page` skill. If it changes the database, use the `db-change` skill.
4. Before writing code, tell the user in 3–6 short bullets what you will build in this step. If something is unclear, ask one question.
5. Build only this step. Keep the task list updated.
6. Check: `npm run build` and `npm run lint` must pass. If the step has UI, open it in the browser (`npm run dev`) and look at it.
7. Update the step's status in `docs/ROADMAP.md`.
8. Explain in simple English: what you made, which files changed, and how it works. Then stop and wait for the user. Do not commit; the user runs `/finish-step` for that.
