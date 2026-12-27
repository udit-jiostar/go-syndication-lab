# From first program to Sky ownership

**Draft for review.** The existing site has one lesson. This map describes its replacement and future lessons. Each row is a small, independently revisitable unit. The numbers indicate teaching order, not access restrictions.

## Route to the first fix

Follow 1.1–1.4, 2.1–2.3 and 3.1–3.3 for the first simulated regression. Visit the private checkout alongside each unit. If a real ticket arrives, start with its symptom and nearest test, then pull in the relevant units below. A field missing in XML points to 4.1 and 5.2. A duplicate after an update points to 2.2 and 5.3. Never infer the cause solely from the symptom.

For every visit, open the local service in a second VS Code window. Read only. Use **Go to Definition**, **Find All References** and project search. Record explanations in your own words locally. The lab works without access to the service.

## 1 · Run and reason about small programs

Start with Python experience and an editor. Use guided practice.

| Unit | Lab outcome | Repository visit |
| --- | --- | --- |
| [1.1 First program](plans/lessons/01-first-program.md) | Run, build and break a catalog printer. Explain the three uses of main. | Compare root `main.go` with `cmd/catalogvalidate/main.go`. Locate each entry point. |
| [1.2 Values and variables](plans/lessons/02-values-and-variables.md) | Use strings, numbers, booleans, zero values, constants, `var`, `:=` and reassignment. Fix a type mismatch. | Identify a string setting in `config/sky_integration_config.go`. |
| 1.3 Decisions | Trace comparisons, boolean conditions, branches and early returns. | Find the missing-title condition in `middleware/sky_catalog_validation_middleware.go`. |
| 1.4 Functions and errors | Write a function returning a label and an error. Handle both outcomes. | Find the difference between rejecting one item and rejecting unreadable feed data. |

**Checkpoint.** Reuse the current missing-title exercise here. Run valid and empty titles, explain why returning an error helps the caller, and verify both outcomes with supplied tests.

## 2 · Read and change catalog data

Requires Module 1. Move from guided to assisted changes.

| Unit | Lab outcome | Repository visit |
| --- | --- | --- |
| 2.1 Structs | Model a title inside an item. Read nested fields and predict missing values. | Find the feed, channel, item and title types in `dto/sky_integration/sky_integration_catalog_feed.go`. |
| 2.2 Collections | Compare arrays, slices and maps. Use `range`, append and lookup to keep valid items in order. | Trace the collection of accepted items in the validator. |
| 2.3 Pointers and panics | Compare copies and pointers, guard `nil`, and trace a controlled panic to its source line. | Find an optional asset identifier in the feed types and how a caller checks it. |

**Checkpoint.** Filter a fictional mixed catalog without dropping valid neighbors or panicking. Explain empty text versus an absent pointer.

## 3 · Reproduce and fix a regression

Build on Module 2. Use VS Code test controls and the terminal.

| Unit | Lab outcome | Repository visit |
| --- | --- | --- |
| 3.1 Modules and packages | Trace a module path into imports. Explain dependencies, `go.sum`, package boundaries and build targets. | Compare root `go.mod`, root program and commands in `cmd/`. |
| 3.2 Unit tests | Write a small `TestXxx` in an adjacent `_test.go` file, read a failure and rerun a single case. | Compare the middleware source with `middleware/sky_catalog_validation_middleware_test.go`. |
| 3.3 Debugging a bug report | Use table-driven cases, a breakpoint, variables, stepping and the call stack. Verify a narrow fix and rerun the suite. | Locate one regression case in `adapter/sky/adapter_test.go` and identify its setup and assertions. |

**Layout rule for 3.1.** A module starts at its `go.mod`. A directory normally contains one package, with a separate external test package allowed. Commands often live under `cmd/` by convention. Go restricts imports from `internal/` to the tree rooted at its parent. Package discovery skips `testdata/`, which tests can read for fixtures. Teach these with a lab tree, without implying that this service uses every convention.

**First bug checkpoint.** Fictional report — an empty title causes every later item to disappear. Reproduce with valid, empty and valid titles. Write a failing test preserving both valid titles in order, isolate the incorrect control flow and verify the fix. Explain the behavior before and after in a short review note.

## 4 · Understand the feed boundary

Use Modules 1–3 as needed. Practice independent implementation.

| Unit | Lab outcome | Repository visit |
| --- | --- | --- |
| 4.1 JSON and XML | Decode fictional input and encode XML. Explain tags, namespaces, optional fields and malformed data. | Compare feed types to `dto/sky_integration/schema/`. |
| 4.2 Methods and interfaces | Compare value and pointer receivers. Define a small interface from a caller's needs. | Follow selection in `adapter/adapter.go` into `adapter/sky/adapter.go`. |
| 4.3 Mapping and configuration | Explain the difference between eligibility, mapping and validation. Test a fallback. | Relate `config/sky_integration_config.go`, `utils/sky_data_mapper.go` and the Sky adapter. |

**Checkpoint.** Convert a fictional input into a simplified XML feed. Verify selected fields by decoding the result. Explain where an omitted field first disappeared.

## 5 · Own a Sky change

Requires the relevant units above. Use realistic exercises with original fixtures.

| Unit | Lab outcome | Repository visit |
| --- | --- | --- |
| 5.1 Entry points and configuration | Draw a path from startup to integration selection. Distinguish standalone tools from the running service. | Start at root `main.go`. Compare commands under `cmd/` and trace the adapter selector. |
| 5.2 Adapter and feed | Trace one field from content to a feed item. Compare a movie and an episode. | Read the Sky adapter alongside its tests and the XML types. |
| 5.3 Synchronisation | Trace insert, replacement and removal. Test that an unrelated item survives. | Follow `feed_synchroniser/feed_synchroniser.go` into `feed_synchroniser/sky/impl.go` and adjacent `impl_test.go`. |
| 5.4 Middleware | Explain when validation runs, why an item was dropped and how that differs from a feed error. | Follow middleware application from the synchroniser into the Sky validator and its tests. |
| 5.5 Review-ready fix | Reproduce a simulated duplicate after an update, isolate the cause and protect unaffected data. | Identify the smallest relevant test package and adjacent coverage. |

**Ownership checkpoint.** Explain the complete flow, expected behavior, evidence, regression test, minimal fix, risks and verification results. Draft a PR description locally. No publication is part of the exercise.

## 6 · Follow-up topics on demand

Introduce context and cancellation, goroutines, channels, concurrency tests, mocking, profiling and operational debugging when a task requires them. For each, start with a reproduced symptom and finish with a tested change. Revisit deeper language internals after the first contribution.
