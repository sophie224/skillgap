---
name: finish-step
description: Check, document, commit and push a finished SkillGap roadmap step. Use after a step is built and its code review is fixed.
---

# Finish a roadmap step

1. Run `npm run build` and `npm run lint`. If tests exist, run `npm test -- --run`. Stop and report if anything fails.
2. Run `git status` and `git diff --stat`. Make sure `.env` and other secrets are not staged.
3. Look over the diff for leftovers: code comments, `console.log`, unused files, hard-coded hex colors.
4. Make sure `docs/ROADMAP.md` shows the right status, and `README.md` / `docs/DATABASE.md` match the code.
5. Commit with the message `Step N: short description` (or `Step N (part X): ...` for half a step), matching `git log`.
6. Push to `origin main`.
7. Tell the user in two or three lines what was committed and what the next step is.
