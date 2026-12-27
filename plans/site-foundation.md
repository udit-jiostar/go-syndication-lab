# Site foundation · implementation plan

**Draft for review.** Read [AGENTS](../AGENTS.md), [teaching standards](../TEACHING.md), [curriculum](../CURRICULUM.md) and [Lesson 1](lessons/01-first-program.md). Implement only after approval. No deployment, staging, commit or push is part of this task.

## Scope

Preserve the current header, blue course path, illustrated hero, typography, code panel, dark mode, mobile disclosure and **Learn / Practice / Quick check** navigation. Keep the current static HTML, CSS and JavaScript approach. Update one lesson. Avoid a framework, backend, server-side execution, analytics, login, build pipeline or custom editor.

1. Change the hero to “Lesson 1.1 · Your first Go program”. Replace the fixed duration with “Self-paced”. Keep the illustration clear of the title at narrow widths.
2. Group the course path by curriculum module. Expand Module 1 initially. Open the active lesson directly. Mark every unavailable unit **Planned** and show only its outcome and repository activity in an accessible preview. Use the curriculum as the source of truth. Replace the six-lesson percentage with this lesson's three independent indicators. Keep the Sky milestone visible.
3. In Learn, use ordered headings and a small “On this page” list. Make every section addressable (for example `#run`). Put a **Bookmark this section** toggle next to the heading and show a “Resume at …” link for the most recent saved section. One bookmark per lesson. Unsetting it removes Resume. Follow a fragment on load, back and forward, showing the correct lesson tab and focused heading. Fall back to Learn on unknown fragments.
4. Show the beginner explanation in the normal reading flow. Use native disclosure controls for deeper definitions, FAQs, predictions, hints and solutions. Add short visible “Later in …” notes that name their target unit. Let a planned destination open the same course preview. Never link to an empty page.
5. Render the numbered Go example once with selectable annotation controls for the meaningful lines. Give each control a keyboard-accessible name such as “Explain line 6, title”. Show its explanation immediately below the listing, announce changes politely, and provide an ordered text version via “Explain all lines”. Keep line numbers and controls out of clipboard text. Copy buttons use the exact code or commands only, never expected output or prompt characters. Offer manual selection on clipboard failure.
6. Pair commands with their working directory, expected result and visible explanations. Keep output visually distinct. Use horizontally scrollable code blocks only where needed.
7. Practice links the site to local VS Code folders using copyable repository-relative paths. Never use machine-specific URLs or attempt to access the learner's files. Include skipped-step recovery, two progressive hints, independent solution reveal, and the local verification checklist. The site cannot run Go or verify local work.
8. Quick check uses the exact lesson question bank. Use labeled radio groups with a legend per question and a submit button. On incomplete submission focus the first unanswered item and show a text message. Show the score, feedback for each choice selected and remediation links after grading. Keep inputs editable. Clear stale feedback for changed items and mark the attempt ungraded until resubmission. **Retry** clears choices and feedback, retaining the best completed result. End with recap and revisit links.

## State and accessibility

| Independent state | Trigger | Display |
| --- | --- | --- |
| Reading | Explicit “Mark as read” toggle at the recap | Read / Unread, reversible |
| Practice | Learner checks “I ran the tests and verified the executable” | Confirmed / Unconfirmed, reversible |
| Assessment | Complete submission | Latest score and best score out of 10, initially unattempted |
| Bookmark | Explicit section toggle | Named resume link or no saved section |

Use a versioned key such as `go-lab.v2.1.1` for small localStorage data. Validate loaded types, bounds and section IDs. Handle disabled storage, malformed JSON and write errors with in-memory state and a short notice that progress is temporary. Leave the legacy `go-lab.lesson1` flag untouched. Its two-question result cannot establish the new outcomes. Explain once to returning learners that the revised check has a separate score. Never transmit answers. No score threshold, automatic completion or locked sections.

Use semantic headings, buttons, fieldsets and details. Show keyboard focus in both themes. Use text as well as color for correct, incorrect and planned states. Preserve Escape and focus return for dialogs. Name icon-only buttons, update pressed and expanded states, and keep hidden controls out of the tab order. Avoid moving focus on every choice. Respect reduced motion.

## File and verification contract

- Keep `docs/` self-contained with relative links, `index.html` and `.nojekyll`. Keep `preview.py` serving the same repository prefix. Preserve the old title-validator example and checks for 1.4. Remove it from the new 1.1 learner flow. Update README to reflect the implemented folder layout and commands.
- Create a root Go module for local exercises and solutions as specified in Lesson 1. Keep the existing nested `docs/go.mod` separate. Run checks in both modules. Leave personal work untouched.
- Test the local preview at `http://127.0.0.1:8000/go-syndication-lab/`. Check for failed requests, console errors and domain-root assumptions. Test desktop, 390px and 320px mobile layouts, light and dark mode, keyboard-only use, browser zoom and code overflow.
- Verify navigation, the mobile course path, planned previews, setup, annotations, copied text, command explanations, hints, solutions, fragment reload, bookmarks and history. Check for accidental output or line numbers in copied code.
- Test unanswered, all-wrong, mixed and perfect submissions. Check feedback, correction, retry and best-score retention. Toggle read and practice independently and reload. Check old, corrupt and blocked storage. Ensure every learner can still navigate.
- Verify every Go example and failure case from a clean temporary copy. Confirm the starter fails the intended challenge check and the unchanged tests pass for the reference solution. Report commands, outcomes, limitations and changed files. Stop for learner review after 1.1.
