# Go Syndication Lab

Learn enough Go to investigate a Sky catalog bug, test a fix and explain it in review. The examples use fictional data. The private service is optional for the standalone exercises.

[Course map](CURRICULUM.md) · [Teaching guide](TEACHING.md) · [Site plan](plans/site-foundation.md) · [Lesson 1.1 plan](plans/lessons/01-first-program.md)

## Preview the current site

Open this repository in VS Code. Choose **Terminal → New Terminal**. These instructions use macOS or Linux. Start at the repository root, the folder containing this README and `preview.py`.

```sh
pwd
python3 --version
go version
python3 preview.py
```

- `pwd` prints the current folder. If necessary, use `cd ~/Desktop/go-syndication-lab` for the default checkout. `cd` changes directories and `~` means your home directory.
- `python3 --version` asks Python 3 to print its version. The preview uses only the standard library.
- `go version` prints the installed [Go toolchain](https://go.dev/doc/install) version. Use Go 1.20 or newer for the current examples. Reading the site requires only a browser.
- `python3 preview.py` runs the local server script. Keep that terminal open and visit [the local course](http://127.0.0.1:8000/go-syndication-lab/). Stop it with **Control+C**. The script serves the contents of `docs/` at the project path. There is no build step.

## Work through Lesson 1.1

Open the local preview and follow **Learn → Practice → Quick check**. Use VS Code and a terminal for the Go commands. The browser saves your reading status, practice confirmation, latest and best assessment scores, and a section bookmark on this device.

| Path | Contents |
| --- | --- |
| `docs/` | Published HTML, CSS, JavaScript and illustration. The nested Go module keeps the older example and missing-title exercise for Lesson 1.4. |
| `go.mod` | Root Go module for the local Lesson 1.1 starter and reference solution. It uses only the standard library. |
| `exercises/01-first-program/` | Starter program and a test that runs when you opt into the `challenge` tag. |
| `solutions/01-first-program/` | Reference program and the same output test, enabled by default. |
| `_work/` | Your Git-ignored practice copies. Ordinary recursive Go package discovery skips directories that begin with an underscore. |

Copy the entire starter folder into `_work/` in Explorer before editing. From that copy, `go run movie.go` compiles and runs the named file. `go test -tags challenge .` enables the supplied output check for the current package. Expect an output mismatch on a fresh starter and `ok` after the repair. Use a fresh copy to reproduce the failure if you've already started editing.

## Verify the lab

From the lab root, run these checks in a separate terminal.

```sh
gofmt -l exercises/01-first-program solutions/01-first-program
go test ./...
cd docs
go test ./...
```

- `gofmt -l` lists Go files that need formatting. Expect silence. Use `gofmt -w` on edited Go files to write the formatting back.
- The first `go test ./...` builds the root module packages and runs their default tests. The starter reports `[no test files]` because the challenge tag is optional. The reference solution reports `ok`.
- `cd docs` moves into the nested module. The second `go test ./...` checks that module. Its example has no tests, and the preserved solution reports `ok`. The `./...` pattern covers the current directory and packages below it within the module.

Open the project-path preview in a browser and check the tabs, assessment, progress, bookmarks and planned previews. The site is served as static files. Run Go in the terminal.

## Publish for free on GitHub Pages

GitHub Free supports Pages for public repositories. A repository admin or maintainer can configure it. See [GitHub's publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

1. Verify the preview above. Check the CSS, illustration, lesson navigation, Practice and quiz at the repository path. Use relative asset links such as `style.css`. A leading slash points to the domain root.
2. Review **all** files and staged changes for private data. The repository is public, including files outside the published folder. After explicit approval, commit and push the reviewed site to the GitHub repository's `main` branch. Confirm that `docs/index.html` and `docs/.nojekyll` are present on GitHub. The empty marker keeps Jekyll processing off.
3. With deployment approved, open the repository on GitHub. Go to **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, then **main** and **/docs**. Click **Save**. No paid hosting, custom workflow or application server is needed.
4. Check the Pages deployment in **Actions**. Once it succeeds, use **Visit site** under **Settings → Pages**. For a project repository named `go-syndication-lab`, the default address is `https://<owner>.github.io/go-syndication-lab/`. Substitute the repository owner. Omit `docs` from the URL.
5. Reload the published URL and repeat the preview checks. For a 404, check the deployment status, selected branch, folder and exact filename case. For missing styles, inspect asset URLs for a missing project prefix.

**Future pushes to the publishing branch can publish changes automatically.** Treat changes to the publishing source as deployments. The site runs entirely in the browser. Run Go locally. Progress stored in a browser stays on that device and origin, so preview progress won't transfer to GitHub Pages.
