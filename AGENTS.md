# Purpose

- Teach Go from the beginning so the learner can contribute to
  `content-syndication`.
- The learner has mostly Python experience and some Java experience.
- Make Sky catalog integration the first practical milestone. Cover Go
  fundamentals and repository patterns that support broader contributions.

# Teaching

- Teach idiomatic Go from the first lesson. Show how to handle errors
  explicitly, use clear names, and keep interfaces small.
- Use short explanations, runnable examples, hands-on exercises, and
  quick assessments. Ask the learner to predict output, fix bugs, or
  write tests. Offer hints before solutions and give feedback on
  correctness and code quality.
- Teach learners to read compiler errors, test failures, and panic stack
  traces. Use broken examples to practice finding the relevant file and
  line, interpreting the message, and verifying the fix.
- Explain where `go.mod`, packages, entry points, and `*_test.go` files
  typically live. Use `cmd/`, `internal/`, and `testdata/` to explain
  which layout conventions Go recognizes or enforces.
- Walk through the actual `content-syndication` layout. Show where to
  find entry points, configuration, adapters, feed types, middleware,
  synchronisers, and tests. Use the Sky integration as the first
  example of how those pieces fit together.

# Learning site

- Build the learning artifact as an interactive static site. Deploy it
  only to GitHub Pages. Lessons and assessments must work without a backend.
- Keep site code, exercises, and build scripts readable and maintainable.
  Use accessible controls and avoid unnecessary dependencies and abstractions.
- Verify the site build and any interactions you change. Format Go code
  with `gofmt` and run `go test ./...` from the relevant module.

# Source references

- Read `~/Desktop/content-syndication` first. If a reference is missing
  locally, use `gh` to read `hotstar/content-syndication`.
- Use original examples and sample data in published lessons. Keep
  internal source code, credentials, and private data out of the site.

# Git and GitHub

- Commit or push only when explicitly instructed to do so.
- Use the configured Git author identity. Never add co-authors or
  `Co-authored-by` trailers.
- Use only the `udit-jiostar` account for `gh` commands. If it is
  unavailable, ask before proceeding.

# Planning and implementation

- Start with [TEACHING.md](TEACHING.md) and the relevant section of
  [CURRICULUM.md](CURRICULUM.md). Prioritize diagnosing and fixing Sky bugs,
  then build toward ownership. A real ticket can change the order.
- Keep planning and execution separate. During planning, write the educational
  content, examples, expected results, hints, quiz feedback, local checks and
  acceptance criteria. Mark drafts for review. Planning alone does not authorize
  implementation. Implement only the scope the user approves.
- For site work, read [the foundation plan](plans/site-foundation.md) and the
  approved lesson plan. Preserve the existing visual design, explanations and
  practice depth. If a check contradicts the plan, report the evidence and
  correct the discrepancy. Avoid unrelated redesigns or extra lessons.
- Explain every command and new symbol at first use. Give the learner enough
  context to continue and name the lesson that goes deeper. Use VS Code and
  local exercises. Track reading, assessment and practice independently.
- Keep the private checkout read-only during course work. Never commit private
  material anywhere in this public repo, including plans and test fixtures.
  Refer to paths and describe behavior in original language.
- Keep the static site in docs/. Use relative URLs and verify the preview under
  /go-syndication-lab/ using preview.py. Follow [README.md](README.md) for
  checks and publishing. Obtain explicit instructions before deploying or
  changing Pages settings. A push to the publishing source can deploy the site.
