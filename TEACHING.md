# Teaching Go for a first Sky fix

The learner wants to investigate a production bug soon and eventually own the integration. They have time to understand a change properly. Prefer a small, testable change they can explain over rushing through syntax. No ticket is currently assigned. Label simulations as fictional.

## What to assume

| Experience | Teaching decision |
| --- | --- |
| Comfortable with Python, pip, virtual environments and Git | Use Python to anchor familiar ideas. Skip Git basics. Explain where an analogy breaks down. |
| Some Java, basic object orientation and interfaces | Start with a concrete function or type. Introduce a small interface when a caller needs a behavior. |
| Basic terminal, HTTP, JSON, XML and Docker | Demonstrate exact commands, directory context and data shapes. Introduce only tools needed today. |
| New to compilers and build systems | Show the path from text file to running process, including what changes on disk. |
| Little testing, mocking or concurrency experience | Explain the problem a tool solves before using it. Start with real values and deterministic tests. |

Use VS Code on macOS as the main path. Give short platform notes when commands differ. Never assume a fixed lesson duration. Break at outcomes the learner can verify before stopping.

## Authoring contract

1. Open with a concrete catalog task, prerequisites and a short list of things the learner will be able to do. Include a visible stopping point after each experiment.
2. Explain each unfamiliar word inline in ordinary language. Offer a nearby expandable definition with a concrete example. Avoid forcing a glossary detour. Explain each keyword, punctuation mark, operator and file convention when it first matters.
3. For every command, show the folder, what to save, what the command does, what each argument or flag contributes, expected output or silence, side effects and how to recover from a likely mistake. Explain placeholders. Never paste a shell prompt into copyable commands.
4. For a new rule, ask what happens if it changes. Distinguish a language requirement, a tool behavior, a convention and a project choice. Let the learner predict, change one thing, run, compare, then restore.
5. Keep the first example runnable. Use fictional values, idiomatic names and explicit error checks for fallible operations. Explain deliberate simplifications. Prefer the standard library.
6. Defer details only after answering the immediate question. Use a small visible note with an exact destination, e.g. “Next in 1.2 — when to use = instead of :=.” Show planned status for unavailable lessons.
7. End with a local exercise, a short browser assessment, a read-only repository visit and a recap. Explain how the skill helps diagnose a Sky issue. Let learners revisit any part freely.

## Teaching diagnostics

- Compiler or build error — isolate the first useful diagnostic, explain file, line and column when present, translate it, change one thing, rerun the same command. Some linker and package errors have no line number.
- Failing test — identify the package, test name, file and line, then compare actual and expected values. Reproduce the failure before fixing code. Rerun the smallest relevant test and then the module suite.
- Panic — explain that execution started. Read the panic message and locate the relevant application frame in the stack. Trace the input, add a regression case and verify the fix. Never demonstrate against a live service.

## Practice and feedback

| Level | What the learner gets | What they do |
| --- | --- | --- |
| Guided | Working example, one change and a check | Predict, edit and verify |
| Assisted | Signature, cases and tests | Write the implementation |
| Independent | Behavior and tests | Design and implement the solution |
| Realistic | Fictional bug report and small existing package | Reproduce, add a regression test, fix and review |

Use multiple levels across a module. Offer two progressively more specific hints before a separately revealed solution. Explain why the solution works and one code-quality consideration. Give help without forcing a reveal. Never overwrite learner edits.

Use roughly 8–12 questions when the lesson warrants it. Mix output prediction, code completion, diagnosis, transfer and command selection. Explain each plausible wrong choice. Allow retries and give a targeted next action. A browser score alone cannot certify local execution. Track reading, best assessment result and learner-confirmed practice independently. No locked lessons.

## Handoff and review

The planner writes the actual lesson and answer key, tests the examples, and supplies acceptance checks. The implementer uses the approved copy and behavior, runs the checks and reports discrepancies. Keep drafts clearly marked. Review one lesson with the learner before planning the next in detail.

Use public-safe descriptions of repository paths only. Keep personal notes optional and local. Do not create a learner diary by default. For other lessons, follow [the map](CURRICULUM.md) and [the site contract](plans/site-foundation.md).
