# 1.2 · Values and variables

**Draft for review.** Planning only. Follow the [teaching guide](../../TEACHING.md), [course map](../../CURRICULUM.md) and [site plan](../site-foundation.md). The new scope is one additional lesson. Keep Lesson 1.1 available. The catalog examples and bug below are fictional.

## Learn

### Start here

A catalog editor changes a movie title. The preview shows the correction, but the published card still has the old title. Both lines came from the same run. How could that happen?

You'll learn to predict what Go stores, choose between `:=` and `=`, and catch a bug that passes the compiler. You'll need Lesson 1.1's ability to save and run a Go file. If you skipped it, revisit **Setup** and **Run** there.

In VS Code open the lab root. In Explorer create `_work/values` and a file named `main.go` inside it. Use an unused folder if that path already holds your work. Open **Terminal → New Terminal**.

```sh
pwd
cd _work/values
pwd
```

`pwd` prints the current directory. The first path should end in `go-syndication-lab`. If it doesn't, reopen the lab folder in VS Code and start another terminal. `cd` changes folders. The slash in `_work/values` separates the two directory names. Success is silent. The second path should end in `_work/values`. If you see “no such file or directory”, check Explorer and the first path.

### Predict the card

Save this program in `main.go`. Which lines will change between the first print and the second? Will Go preserve the two zeros in the ID?

```go
package main

import "fmt"

func main() {
	const assetID = "007"
	title := "Night Train"
	var minutes int
	var ready bool
	fmt.Println(assetID, title, minutes, ready)

	title = "Night Train North"
	minutes = 94
	ready = true
	fmt.Println(assetID, title, minutes, ready)
}
```

From `_work/values`, use this same command after every Learn edit. Save first.

```sh
go run main.go
```

`go` starts the Go tool. `run` builds and starts a temporary program from the named file `main.go`. It leaves the saved source alone. If it can't find the file, check `pwd` and the filename. If the output looks stale, save and rerun.

**Reveal output**

```text
007 Night Train 0 false
007 Night Train North 94 true
```

Read the two lines as snapshots from different points in time. The first print already happened by the time Go reached the updates.

**Line annotations** Offer individual controls and “Explain all lines” as in 1.1.

| Lines | What to look for |
| --- | --- |
| 1, 3, 5 and 16 | The executable package, formatting import and entry function are the same as in 1.1. The braces mark the function body. Blank lines separate steps. |
| 6 | `const` declares a constant. The equals sign supplies its value here. The double quotes make `"007"` text. We chose a constant because this example keeps the same ID throughout. For a value loaded while the service runs, use a variable. |
| 7 | `title :=` declares a local variable and gives it a starting value. Go infers the type `string` from the quoted text. Inference means the compiler figures out the type. |
| 8 | `var` declares a variable. The name comes first, then its type. `int` stores whole numbers. Without an initial value, Go supplies the zero value, here 0. |
| 9 | `bool` holds a yes/no value. The two spellings are `true` and `false`, lowercase and unquoted. The zero value is false. |
| 10 and 15 | Each comma separates arguments. Println reads the current values in order, prints spaces between them and ends the line. |
| 12–14 | Each `=` assigns a new value to a variable already in scope. Its type stays the same. The first print remains unchanged. |

**Checkpoint** Point to one value that never changes, two starting values the programmer didn't type and three assignments. Stop here if you want to try the next part later.

### Types and zero values

A type tells Go which values a variable can hold and which operations make sense. In Python you can bind a name to 94 and later to "94". In Go a variable declared as an integer continues to expect integers. Quotes affect the type even when printed output looks identical.

| Declaration | Meaning | Starting value |
| --- | --- | --- |
| `var title string` | Text | `""`, the empty string |
| `var minutes int` | Whole number | `0` |
| `var score float64` | Number that can have a fractional part, stored using 64 bits | `0` |
| `var ready bool` | True or false | `false` |

**Try it** Replace only the title declaration on line 7 with `var title string`. Run again. Is the first line missing a field? Reveal that the empty string prints no characters between the two spaces. The second line still has the updated title. Restore the original declaration.

**Explore further — How do I see a type?** Insert this line immediately after line 9, save and run.

```go
fmt.Printf("%T %T %T\n", title, minutes, ready)
```

`Printf` prints according to a format string. Each `%T` asks for the type of the next argument. The spaces are literal. Inside quotes, `\n` means a newline. Printf needs that here because it doesn't add a line ending automatically. Expect `string int bool` before the original output. In VS Code, hovering over a variable with the Go extension active can also show the type. Remove the extra line.

**FAQ — Does zero mean missing?** A zero duration could mean no duration was supplied or someone explicitly entered zero. The number alone can't tell you which. A false flag has the same ambiguity. Lesson 2.3 explores how a pointer can represent an absent value.

### Declare or update?

These are alternative ways to start a variable. Try just one at a time in place of line 7.

| Code | When to use it |
| --- | --- |
| `title := "Night Train"` | Inside a function, when the starting value makes the type clear. |
| `var title = "Night Train"` | Also infers string. The var form works both inside functions and at package level. |
| `var title string = "Night Train"` | Gives the type explicitly. Here it repeats information the compiler already has. |
| `var title string` | Start empty and fill it later. |

**FAQ — Is = always reassignment?** Read the whole statement. In `var title = "Night Train"` the declaration introduces the name. In `title = "Night Train North"` the name must already exist. A constant also uses `=` for its initial value. Its value must be known at compile time.

**Try two names** Inside main, replace both consecutive assignments to minutes and ready with `minutes, ready = 94, true`. Commas pair the names and values by position. The output is unchanged. Now try `minutes, ready := 94, true`. It fails because neither name is new in this block. Restore the original two assignments.

**Explore further — Can a short declaration reuse a name?** Replace only line 13 with the following two lines.

```go
minutes, source := 94, "editor"
fmt.Println(source)
```

Here `minutes` was declared in the same block and keeps its type. The new name `source` makes this legal. Expect an extra line reading `editor` between the two original lines. Restore the original program. You'll see declarations with multiple results again in 1.4.

### Break one thing at a time

For each card, begin with the original 16-line program. **Predict** a build error, a changed result or the same result. **Edit** only the indicated line. Save and run `go run main.go`. **Read** the first useful message or compare both output lines. **Repair** the edit and run again before moving on. Keep the diagnosis and repair hidden behind separate reveals. If VS Code formats your file, locate the statement by name when the line numbers differ.

| Edit | Reveal diagnosis | Reveal repair and check |
| --- | --- | --- |
| 1. On line 7 change `:=` to `=`. | `undefined: title`. Nothing declared the name before this assignment. Later complaints about title share the same cause. | Restore `:=`. Verify both titles print again. |
| 2. On line 12 change `=` to `:=`. | `no new variables on left side of :=`. The only name is already declared in the same block. | Use `=` to update the existing title. Check the second title. |
| 3. On line 13 assign `"94"` instead of `94`. | Go reports that the string cannot be used as an int. A number written as text is still text. | Remove the quotes. The second duration should be 94. Real text input needs parsing and error handling, introduced with functions in 1.4. |
| 4. On line 14 replace `true` with Python's `True`. | `undefined: True`. Go treats that spelling as a name it hasn't seen. | Use lowercase `true`. Verify false then true. |
| 5. On line 12 replace the whole statement with `assetID = "008"`. | You cannot assign to assetID because it is constant. The issue is independent of both strings having the same type. | Restore the title update. Both lines should begin with 007. |
| 6. Change line 6 to `const assetID = 7`. | This compiles. Both lines now begin with 7. The number has lost the formatting of the original identifier. | Restore the quoted ID. Verify both lines preserve 007. Don't rely on a successful build to protect catalog meaning. |

**Read an error together** For experiment 3, locate `main.go:13` in the message. The next number is a column. Find the value supplied, then read the type Go expected. Look back at line 8 to explain why. Changing the declaration to string would hide the mismatch by changing what the field means. Keep durations numeric.

### The program runs, but which title changed?

A block is a group of statements between braces. Scope means the part of the program where a name is available. In Python a plain pair of braces doesn't create a nested scope like this. In Go you can use a nested block to demonstrate what happens inside a branch before learning conditions.

Save the following as `scope.go` **beside** main.go in the same scratch folder. Predict all three printed titles before running it.

```go
package main

import "fmt"

func main() {
	title := "Night Train"
	fmt.Println("Before:", title)
	{
		title := "Night Train North"
		fmt.Println("Preview:", title)
	}
	fmt.Println("Published:", title)
}
```

Run `go run scope.go` in `_work/values`. This time the filename selects only the scope example. Running the whole folder would combine two main functions and fail. If you see a redeclaration of main, check that you supplied exactly one filename.

**Reveal**

```text
Before: Night Train
Preview: Night Train North
Published: Night Train
```

Line 6 declares the outer title. Line 8 opens a smaller block. On line 9, `:=` creates a second title. It hides the outer name until the closing brace on line 11. This is called **shadowing**. On line 12 the outer variable is visible again. Both variables were used, so the compiler accepts the program.

**One-character repair** Which character could you remove to make the published title match the preview? Reveal only after a prediction. Remove the colon from line 9. With `=`, Go updates the visible outer title. Rerun the same command. The first line stays the same and the last two now end in Night Train North. Restore the broken example if you want to repeat the investigation.

**Checkpoint** Explain why experiment 2 rejected `:=` but this one accepted it. In 1.3 we'll use the same reasoning inside an `if` block.

### Visit the repository

Optional and read-only. Open the local content-syndication checkout in a second VS Code window. Press **Command+P** (Quick Open) and enter `config/sky_integration_config.go`. Find a function with `string` immediately after its closing parenthesis. What kind of value can its caller receive? Can you infer the actual value from that type alone?

**Reveal** The word after the parentheses gives the result type. It promises text, which could even be empty. It doesn't supply a particular setting. Use **Find All References** on the function name to find a caller. Trace only the type. Don't run the service or copy private values. See 1.4 for function results and 4.3 for configuration.

**Recap** Choose a type by what the field means. Locate the declaration and nearest braces before editing an assignment. Verify what gets published even when compilation succeeds. Offer **Mark as read** and **Try the exercise** separately.

## Practice

### Fix the stale release card

A fictional catalog preview says episode 8 is ready, but the release card still shows episode 0 and false. The title is already correct. Your task is to preserve it, keep the preview and fix the published values without changing either print call.

In VS Code copy the entire `exercises/02-values-and-variables` directory into `_work`. Keep existing attempts safe. Use a different copy name if necessary and adjust the folder argument below. Open a fresh terminal at the repository root. Edit only your copy of `card.go`.

```sh
cd _work/02-values-and-variables
go run card.go
go test -tags challenge .
```

- `cd` enters your copy. Check `pwd` if a file can't be found.
- `go run card.go` builds and starts the saved starter file. Expect a correct preview followed by the wrong release card.
- `go test` runs tests. The `-tags` flag enables files marked with the following label, `challenge`. The dot selects this folder's package. The supplied `card_test.go` checks printed output. The lab already has a module. You don't need to initialize another one.

**Expected first failure** Look for `FAIL` and `Example`. Compare the last line under `got:` with the last line under `want:`. If there are no tests, check the tag and copied test filename. A compiler message instead of a mismatch means the program couldn't run. Fix that first.

```text
Preview: Signal Hill 8 true
Published: Signal Hill 8 true
```

These are the required lines. Before editing, point to the declarations responsible for 0 and false. Why didn't the preview change them?

**Hint 1** Follow episode and ready past the closing brace. Which block declared each variable the last print sees?

**Hint 2** Both names already exist outside the preview block. The comma can assign two values at once. Change one operator so the preview updates both existing variables.

**Show solution**

```go
package main

import "fmt"

func main() {
	const title = "Signal Hill"
	var episode int
	var ready bool
	{
		episode, ready = 8, true
		fmt.Println("Preview:", title, episode, ready)
	}
	fmt.Println("Published:", title, episode, ready)
}
```

Removing the colon updates both outer variables. This preserves the data flow instead of hardcoding the answer in the final print. The extra braces isolate the experiment. In ordinary code, keep blocks only where they serve a purpose.

**Verify** Save and run these from the practice copy.

```sh
gofmt -w card.go
go test -tags challenge .
go run card.go
```

`gofmt` formats the source. `-w` writes the result to card.go and is usually silent. Repeat the same test and look for `ok`. Rerun the program to compare the two lines yourself. As a final check, change only 8 to 9 and rerun the program. Both lines should change. Restore 8 and repeat the test. The automated check tests output, so also confirm you left both print calls untouched.

Offer **I verified both lines and ran the passing test** independently of reading and grading.

## Quick check

One point per question. Each feedback cell maps to A, B and C respectively. Show only selected feedback after grading. Each prompt is independent. Assume snippets occur inside main with all declared variables used. Use separate Go statements on separate lines.

| # · revisit | Question and choices | Key and feedback |
| --- | --- | --- |
| 1 · Types | A catalog ID must keep the characters 0042. A. int B. string C. bool | **B**. A — An integer loses the formatting. B — Text preserves all four characters. C — A flag holds only true or false. |
| 2 · Types | With `var ready bool` and `var minutes int`, what does `fmt.Println(ready, minutes)` print? A. false 0 B. True 0 C. A build error | **A**. A — Both variables start with their zero values. B — The flag starts false and Go prints lowercase booleans. C — Explicit types let Go initialize both. |
| 3 · Declare | Which statement creates a local variable from 94 and infers its type? Assume minutes is new. A. `minutes = 94` B. `var minutes int` C. `minutes := 94` | **C**. A — Assignment needs an existing variable. B — This explicitly declares an int starting at zero. C — Go infers int from 94. |
| 4 · Break | After `minutes := 94`, why does `minutes = "95"` fail? A. Reassignment is forbidden. B. The new value is text. C. It needs another colon. | **B**. A — Variables can change. B — The original type is int and quotes give a string. C — A second short declaration would introduce no new name here. |
| 5 · Declare | Given `const title = "Orbit"`, which change permits later reassignment in main? A. Declare `title := "Orbit"` instead. B. Use `title := "New"` later in the same block. C. Put the new value in quotes. | **A**. A — The first declaration now creates a variable. B — The name already exists in this block. C — A constant stays fixed even for a matching type. |
| 6 · Declare | With minutes already an int in the same block and ready new, what does `minutes, ready := 90, true` do? A. Fails because minutes exists. B. Leaves minutes unchanged. C. Updates minutes and declares ready. | **C**. A — One new name suffices here. B — Both positions receive values. C — The existing variable keeps its type and ready is new. |
| 7 · Scope | An outer title is A. An inner block declares title as B with `:=` and prints it. After the block the program prints title again. Which order? A. B then B B. B then A C. A then A | **B**. A — This would follow assignment to the outer name. B — The inner name hides the outer one temporarily. C — The inner print sees the new value. |
| 8 · Scope | The preview has the right value but the final line is stale. Which observation best supports shadowing? A. An inner block declares the same name with `:=`. B. The filename changed. C. The final print has more arguments. | **A**. A — Look for two declarations in different blocks. B — A filename doesn't change scope. C — More arguments don't change which variable a name reads. |
| 9 · Types | A flag prints false. Can you tell whether someone explicitly assigned false? A. Yes, it must be explicit. B. Yes, it must be the default. C. No, either can produce false. | **C**. A — The zero value also prints false. B — Code can explicitly assign false. C — Look at how the value was populated to tell the difference. |
| 10 · Practice | After the supplied test passes, why try episode 9 temporarily? A. To change the test's expected result. B. To check both prints follow the variable. C. To make Go infer a different type. | **B**. A — Keep the original expectation and restore 8 afterwards. B — Hardcoded output could pass one case and fail another. C — Both literals are whole numbers. |

After grading, show the score, individual feedback and revisit links. Offer Retry and a **1.3 Decisions** preview. At full marks, ask the learner to explain the difference between a compiler error and a valid program with the wrong result.

## Implementation appendix

- Preserve Lesson 1.1 URLs, progress and UI. Activate 1.2 in the course path and all 1.1 references to it. Use stable repository-relative navigation and distinct fragment targets per lesson. Reuse shared behavior and styles. Keep the 1.1 storage key unchanged. Store 1.2 under `go-lab.v2.1.2` with independent reading, confirmation, latest score, best score and bookmark. Scope the legacy notice to 1.1. Other units remain planned.
- Keep answers collapsed for the six experiments. Offer the same predict, edit, diagnose, repair and verify sequence for the shadowing exercise. Maintain keyboard access, mobile layout, clipboard fidelity and dark mode. Use the existing progress pattern. Avoid new dependencies.
- Use the existing root module. Put the revealed solution in `solutions/02-values-and-variables/card.go`. Create the starter in `exercises/02-values-and-variables/card.go` by changing only `episode, ready = 8, true` to `episode, ready := 8, true`. Supply this `card_test.go` in both folders, omitting the build tag and following blank line in the solution.

```go
//go:build challenge

package main

func Example() {
	main()
	// Output:
	// Preview: Signal Hill 8 true
	// Published: Signal Hill 8 true
}
```

### Acceptance checks

1. In a clean temporary directory verify the two baseline lines, type probe, zero value, alternate declarations, multiple assignment experiments, all six edits and their repairs. Check both versions of scope.go with named-file commands. Never touch personal work.
2. Format the Go files. Run the tagged check in a disposable starter copy. Require an output mismatch on the published line, then pass the unchanged check with only the colon removed. Verify episode 9 propagates and restore 8. Run `go test ./...` separately in the root and docs modules.
3. Run the foundation browser checks under `/go-syndication-lab/` for both lessons. Test navigation from each old 1.2 preview, in-page bookmarks, back and reload, keyboard navigation, blocked storage and isolation of progress. Verify the 1.2 key B A C B A C B A C B, feedback and retry. Recheck 1.1 grading.
4. Update README with the implemented practice location. Keep 1.3 and later content at preview depth. Report changed files, checks and limitations. No staging, commit, push or deployment is part of implementation.
