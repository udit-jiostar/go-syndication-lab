# 1.1 · Your first Go program

**Draft for review.** This is the content and answer key for the implementation model. Use the [site plan](../site-foundation.md) for controls and state. The learner-facing copy starts below. Put predictions before results and hide answers until requested. Keep the practice solution and answer key out of the initial view.

## Learn

### Start here

A catalog entry needs a title. Today you'll print one, find out how Go starts your program and build a file you can run again. By the end you should be able to rename a Go file safely, diagnose a missing entry point and explain why a program still prints an old title after you edit the source.

You'll need VS Code, a terminal and Go. You can stop after any experiment and bookmark the next heading. No knowledge of compilers, testing or the private service is required.

### Setup

Open the lab repository in VS Code with **File → Open Folder**. The Explorer should show `README.md` and `docs/`. A terminal lets you type commands. The shell is the program that interprets them. Choose **Terminal → New Terminal**. Run one line at a time.

```sh
pwd
go version
```

- `pwd` means print working directory. It shows where commands look for files. Expect a path ending in `go-syndication-lab`. If it differs, open the project folder and start a fresh terminal there.
- `go` starts the Go command-line tool. `version` asks which installation the terminal found. Expect something like `go version go1.23.0 darwin/arm64`. The last part identifies the operating system and processor. Your values can differ.
- If the shell says “command not found”, follow [Install Go](https://go.dev/doc/install), reopen VS Code and check again. Use Go 1.20 or newer for this lab. In Extensions, install **Go** by the Go Team for editing support. It helps with navigation and formatting. The terminal runs Go independently.

In Explorer create a folder named `_work` at the lab root, then a folder called `first` inside it. Create an empty file named `main.go` there. Use a fresh folder if you've already saved work there. The underscore is a lab choice to keep practice copies separate. Git ignores this folder. Save before running a command.

```sh
cd _work/first
pwd
```

`cd` changes the terminal's current directory. `_work/first` is a path from the repository root. The slash separates folder names. Success usually produces no text. Verify the new path ends in `_work/first`. If the shell can't find it, check spelling, capitalization and your starting folder. All Learn commands below run here.

### From text to a running program

A source file is text you edit. A compiler checks the code and translates it into instructions. A linker joins the compiled pieces into an **executable**, a file the operating system can start. A **process** is a running instance of that program.

When you run a Python script with the Python interpreter, Python handles execution for you. In Go, one command can build and launch your program. You can also keep the executable for later.

**Explore further — What does statically typed mean?** Go knows the type of a variable before the program runs. It can figure out a type from a value. If you later try to put a number into a string variable, the compiler catches it. You'll try this in 1.2.

### Read the program

Save this exact text in `main.go`. Predict what the terminal will display. Where does the space before the movie name come from?

```go
package main

import "fmt"

func main() {
	title := "Moonlight Express"
	fmt.Println("Now showing:", title)
}
```

Use these explanations for the line controls and expanded view.

| Line | Explanation |
| --- | --- |
| 1 | A package groups Go files that belong together, usually in one directory. Every Go source file needs a package declaration before imports or functions. Comments can precede it. The name `main` identifies a package intended to build as a program. |
| 2 and 4 | Blank lines separate ideas for readability. Go's formatter takes care of spacing. |
| 3 | `import` makes another package available to this file. `"fmt"` is the quoted import path of the formatting package in Go's standard library. It comes with Go. Remove the import while keeping its use and Go won't know what `fmt` means. |
| 5 | `func` declares a function, a named block of work. Go calls `main` after package initialization. The empty parentheses mean it takes no arguments. No result type follows them because it returns no value. The opening brace starts the body. Unlike a Java entry method, this function needs no surrounding class. |
| 6 | `title` is a local variable, a name for a value in this function. `:=` is one operator. It declares a variable and sets its first value. The double quotes make the text a string, so Go infers the type `string`. The quotes are not printed. |
| 7 | The dot selects `Println` from `fmt`. Its capital P matters. Parentheses call it. The comma separates two arguments. The colon inside the quotes is ordinary text. The second argument reads the value of `title`. `Println` puts a space between the arguments and ends the line. |
| 8 | The closing brace ends the function. When `main` returns, this program finishes. Indentation helps humans read it. Braces define the block. |

**FAQ — Must all three names match?** No. The file could be `catalog.go`. The executable package needs the name `main`, and that package needs one entry function named `main` with no arguments or return values. A reusable package can have a different name and generally has no entry function. One executable package can span several files. Module 3 covers how Go groups them.

**FAQ — Why can't I just write a print call at the top like Python?** Go permits declarations at package level. A standalone call like this belongs inside a function. Moving the call above `func main()` gives a syntax error about a statement outside a function body.

**FAQ — Why not use = everywhere?** `=` assigns to an existing variable. Inside this function, replacing the first `:=` with `=` leaves `title` undefined. After the declaration you can write `title = "Green Comet"` on its own line to change the value. A second `title :=` in the same block by itself declares nothing new. Short declarations work inside functions. Lesson 1.2 covers scope, explicit types and declaring several variables.

### Run

From `_work/first`, after saving the file, run this command.

```sh
go run main.go
```

`go` invokes the tool. `run` asks it to compile, link and start a program. `main.go` selects this particular source file in the working directory. Go uses a temporary executable and may cache compiled pieces. You won't see a new program file in your folder. If the shell says it can't find the file, check `pwd`, save the file and verify the extension in Explorer.

**Reveal output**

```text
Now showing: Moonlight Express
```

There is a single space after the colon because you passed two arguments. **Experiment — Is a name the same as text?** Keep the original print call and add a second call, `fmt.Println("Now showing:", "title")`, immediately below it inside the braces. Predict, save and rerun.

**Reveal** The first line prints the movie name. The second prints `Now showing: title`. Quotes make the second argument literal text. Now remove the original print call and rerun. Go reports `declared and not used: title` because the quoted text no longer reads the variable. Restore the original program and verify that it prints just the movie name with its label.

### Keep an executable

In `_work/first`, run these lines one by one. Use the fresh practice directory because a build replaces an existing file with the chosen output name.

```sh
go build -o catalog main.go
./catalog
```

- `build` compiles and links the program, then stops. The flag `-o` sets the output path. The next word, `catalog`, is the name you chose. The final argument is the source file. Success is usually silent. Look for `catalog` in Explorer.
- `./` tells the shell to look in the current directory. `catalog` is the executable. Starting it prints the same line as before. Typing the name alone can fail because shells normally search a configured list of directories, called PATH.
- On Windows PowerShell choose `go build -o catalog.exe main.go` and launch `.\catalog.exe`. The extension identifies the Windows executable and the backslash separates path components.

**Experiment — Did the binary change?** A binary here means the executable. Change only the title to `Green Comet` and save. Run `./catalog`, then `go run main.go`. Guess both outputs first.

**Reveal** The saved binary still prints Moonlight Express. The run command builds the edited program and prints Green Comet. Rebuild with the same build command and launch again to see Green Comet from both. Restore the original title and save. A saved executable targets a particular platform. It can run on a compatible machine without the Go compiler for this example.

### Break one thing at a time

Start each row with the original working file. Save, run the indicated command, read the message and restore the original before the next row. Keep VS Code from silently fixing the example by checking the saved text. Exact diagnostic wording may vary.

| Change and command | Prediction to reveal | Repair and verification |
| --- | --- | --- |
| Rename the file to `catalog.go` in Explorer. Run `go run catalog.go`. | It still prints the same title. Only the file argument changed. | Rename it back. Run `go run main.go`. |
| Delete the first line. Run `go run main.go`. | The parser expected `package` and found `import`. It reports where it noticed something was missing. | Restore `package main` above the import and rerun. |
| Change the first line to `package catalog`. Run `go run main.go`. | A package called catalog can be valid Go, but the run command requires a main package. | Restore the package name and rerun. |
| Change only `func main()` to `func start()`. Run `go run main.go`. | The build can't find the entry function. The linker may give no file or line. | Change the function name back and rerun. |
| On line 6 replace `:=` with `=`. Run `go run main.go`. | Go cannot find a declaration for title. See the diagnostic below. | Restore `:=`, save and rerun until the original line prints. |

**Read the diagnostic** In the last experiment you may see `./main.go:6:2: undefined: title`. The first part identifies the file. The numbers identify line 6 and column 2 with the original tab indentation. The final words explain what's wrong. A later complaint on line 7 can have the same cause. Fix the first relevant message and check again. In VS Code use **Go → Go to Line/Column** and enter `6:2`. A build failure happens before your program starts. A panic happens while it runs, covered in 2.3.

### Three files beginners ask about

- **Is main.go special?** It's a convention for finding the entry point. The package and function determine whether Go can start the program.
- **Where did go.mod come from?** A module groups packages that share a module path and dependency information. Its root contains `go.mod`. Think of the project metadata and dependency role of Python's pyproject.toml. A module does not create a Python-style virtual environment. Our lab supplies the file. Running one named file with only standard-library imports works even without one. Working with a whole package uses the lab's module in these exercises.
- **Should I run go mod init?** No. In a fresh, independent project, `go mod init example.com/titles` asks Go's module tools (`mod`) to initialize (`init`) a new `go.mod` here. The last argument is a sample module path, the prefix for imports inside that project. Expect a new file and a creation message. Running it again where a module already exists reports that the file exists. Don't create a nested module for this exercise. More in 3.1.
- **Do I need movie_test.go?** No. The Go test tool uses files ending in `_test.go` to check behavior. Normal builds exclude them. A test can catch a regression, which means a change broke something that used to work. You'll run a provided check today and write tests in 3.2.

### Visit the repository

Optional, read-only. In a separate VS Code window open the local content-syndication checkout. Use **Quick Open** (Command+P on macOS) to find root `main.go` and then `cmd/catalogvalidate/main.go`. Search each for `package main` and `func main()`. Why don't the two entry points clash?

**Reveal** They live in different directories and build as separate programs. You can recognize where each starts without yet understanding everything it calls. Don't start the service or copy its code.

**Recap** Explain the difference between a filename, executable package and entry function. Predict which command runs the latest source and which launches the last saved build. If either is unclear, revisit the matching experiment. Offer **Mark as read** and **Try the exercise** independently.

## Practice

### Print a catalog card

Start a new VS Code terminal at the lab root. Keep the earlier example in its own directory. In Explorer, copy the entire `exercises/01-first-program` folder into `_work`. You should have `_work/01-first-program/movie.go` and `movie_test.go`. If you already have a copy, continue there or choose a new name and adjust the path below. Edit only your copy of `movie.go`. This keeps your attempts separate from the starter and the solution.

```sh
cd _work/01-first-program
go run movie.go
```

Enter the copied folder and run the named file. The starter prints one line, `Welcome to Sky Catalog`. First, change that greeting to something else, save, rerun and restore it. Now produce exactly these three lines using the formatting package and a variable for the movie title.

```text
Welcome to Sky Catalog
Movie: The Silent Mountain
Status: Available
```

### See a test fail before you fix it

In the same folder run this command before adding the two missing lines.

```sh
go test -tags challenge .
```

- `test` compiles the package with its tests and runs them. `-tags` selects optional files marked with the following label. `challenge` is our lab's label for the supplied check. This lets you opt into a check the untouched starter is expected to fail. The final dot selects the current package.
- The test calls your program and compares the printed lines with an expected example. Look for `FAIL`, the example name, the actual output under `got:` and the expected output under `want:`. This is a test failure. Your program ran, but its behavior didn’t match the check. If you see “no test files”, check the tag and the copied filename. If you see “build failed”, fix the first compiler message before comparing output.
- The checker looks at printed output. It can't tell whether you used a title variable. Check that yourself. No need to edit the test or understand its syntax yet.

**Hint 1** Count the output lines. Each call to `fmt.Println` ends a line. Keep the greeting and add two calls inside the braces.

**Hint 2** Declare `title` with `:=`. Pass `"Movie:"` and the variable as separate arguments. The final line can be a single quoted string.

**Reveal solution — movie.go**

```go
package main

import "fmt"

func main() {
	title := "The Silent Mountain"
	fmt.Println("Welcome to Sky Catalog")
	fmt.Println("Movie:", title)
	fmt.Println("Status: Available")
}
```

The name `title` explains what the value means. Using a separate argument lets Println supply the space. If you also add a space inside `"Movie: "`, you'll see two spaces. A clear name and three ordinary print calls are enough for this task.

### Verify your edit

Stay in `_work/01-first-program`. Save your work and run these commands separately.

```sh
gofmt -w movie.go
go test -tags challenge .
go build -o movie-card movie.go
./movie-card
```

- `gofmt` is Go's source formatter. `-w` writes the formatting back to the named file. It normally prints nothing. Inspect the file in VS Code. Formatting doesn't repair incorrect output.
- Repeat the same check. Expect `ok` and the package path. If the result says `(cached)`, Go reused a successful result. Compare the lines, capitalization and spaces on failure.
- Build the named file into `movie-card` and launch it from the current directory. Expect the three lines above. On Windows use `movie-card.exe` as the output name and `.\movie-card.exe` to launch it.

**Self-check** Can you point to the declaration of title, the package and the function Go starts? Did the test fail before the change and pass afterwards? Did the binary print all three lines? Offer the independent practice confirmation. Continue to Quick check even if the exercise is unfinished.

## Quick check

Show one single-choice group per question. One point each. The **key and feedback** column is for grading only. Show the explanation for the selected choice after submission. Link each question to the indicated section. For code choices, preserve punctuation and letter case.

| # and revisit | Prompt and choices | Key and feedback |
| --- | --- | --- |
| 1 · Read the program | You rename main.go to film.go and run `go run film.go`. Everything inside is unchanged. A. Missing main.go. B. Same output. C. Must rename the function to film. | **B**. A — Go accepts the named source file. B — The executable package and entry point are unchanged. C — A function named film would lose the entry point if it replaced main. |
| 2 · Break one thing | A file has `package listings` and `func main()`. Why does `go run` on this file reject it? A. Wrong package for an executable. B. Folder must be called main. C. Missing test file. | **A**. A — The package declaration must name main for a program. B — Folder names need not match the executable package. C — Tests are optional and excluded from normal runs. |
| 3 · Break one thing | The package is main. Its only function is `func start()`. Which single change makes it runnable? A. Rename the file main.go. B. Add a module. C. Rename start to main. | **C**. A — Filenames do not define functions. B — Module metadata cannot create an entry point. C — Go can now find the required zero-argument entry function. |
| 4 · Read the program | Complete the first declaration inside main. No variable exists yet. A. `title = "Orbit"` B. `title := "Orbit"` C. `"title" := "Orbit"` | **B**. A — Assignment needs a declared name. B — The short declaration creates a string variable and initializes it. C — A quoted string is a value, not a variable name. |
| 5 · Run | After `title := "Orbit"`, what does `fmt.Println("Film:", "title")` print? A. `Film: title` B. `Film: Orbit` C. `Film:title`. Assume the variable is used elsewhere too. | **A**. A — The quotes make title literal text and Println separates arguments. B — Remove the quotes around title to read its value. C — Println adds a space between arguments. |
| 6 · Keep an executable | You build catalog with title A, edit and save title B, run `go run main.go` and then `./catalog`. Which titles appear in order? A. A then B. B. B then B. C. B then A. | **C**. A — The run command sees the new source first. B — Running the source doesn't overwrite the saved executable. C — The run uses B and the previously built file still contains A. |
| 7 · Keep an executable | You want a reusable program called listing. Which command creates it? A. `go build -o listing main.go` B. `go run main.go` C. `./listing` | **A**. A — The output flag names the executable. B — Run uses a temporary program. C — This launches an existing executable. |
| 8 · Break one thing | You see `./movie.go:7:2: undefined: title`. Where should you begin? A. Edit line 2 of the test. B. Inspect line 7 of movie.go and the variable declaration above it. C. Rebuild the old binary without edits. | **B**. A — The 2 is a column, and the message names movie.go. B — Check scope and spelling at the reported use. C — Identical broken source will fail again. |
| 9 · Three files | You are working inside a lab module with go.mod at its root. You add a second exercise package. What should you normally do? A. Initialize another module for every file. B. Copy go.mod beside each package. C. Use the existing module. | **C**. A — Modules group packages, not individual files. B — Another go.mod introduces a new module boundary. C — One module can contain multiple packages. |
| 10 · See a test fail | The program runs. The check shows one line under got and three under want. What next? A. Add the missing output and rerun the same test. B. Rename the test so it stops running. C. Install Go again. | **A**. A — The check identified missing behavior. B — Hiding the test leaves the bug. C — Go already built and ran the check. |

After grading, show “You answered N of 10 correctly.” Offer targeted revisit links for missed topics and Retry. At 10/10, ask the learner to explain the old-binary experiment without looking. Offer the 1.2 preview. Keep all progress indicators independent.

## Implementation appendix · keep out of learner copy

Add root `go.mod` with module path `example.com/syndicationlab` and Go 1.20. No external dependencies. Leave the existing nested docs module intact. Keep the original missing-title exercise available for later reuse. Do not create or modify learner files under `_work/`. The underscore makes normal recursive package discovery skip personal work. Explicitly running a check from the copied exercise still works.

Starter at `exercises/01-first-program/movie.go`:

```go
package main

import "fmt"

func main() {
	fmt.Println("Welcome to Sky Catalog")
}
```

Use the revealed solution verbatim as `solutions/01-first-program/movie.go`. Supply the same output check in both folders as `movie_test.go`. Include the following build constraint and blank line **only** on the starter test. The solution check runs by default.

```go
//go:build challenge

package main

func Example() {
	main()
	// Output:
	// Welcome to Sky Catalog
	// Movie: The Silent Mountain
	// Status: Available
}
```

### Acceptance checks

1. Verify Learn in a temporary folder. Compare each output, including renamed file, literal string, missing package, wrong package, missing entry point, undefined variable and saved binary after editing. Restore the working copy between cases.
2. Format Go files with gofmt. Run `go test ./...` from the root and separately from `docs/`. Verify that the root includes the solution test. A starter with no default tests is intentional.
3. In a disposable copy of the root module, reproduce the learner's folder layout under `_work/`. Run the exact tagged test and require the expected output mismatch. Replace only movie.go with the reference solution. Repeat the tagged test and compare the built executable's three output lines. Never run a failing learner check against their own edits.
4. Verify all interactions from the site plan. Check grading against B, A, C, B, A, C, A, B, C, A. Every wrong option must give its own explanation. Confirm reading and practice remain unchanged after grading.
5. Review against [Go's compilation guide](https://go.dev/doc/tutorial/compile-install), [testing introduction](https://go.dev/doc/tutorial/add-a-test) and [Go specification](https://go.dev/ref/spec). Keep the examples original.
