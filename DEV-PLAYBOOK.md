# Dev Playbook

A reusable process for any project, small or large, frontend or backend.
Keep this open while you work. Update it after every project (step 7).

---

## The loop: U-D-D-O-B-V-R

> **"Understand, Decompose, Data, Order, Build, Verify, Reflect"**
> Mnemonic: **"Un-Do Dogs Obey But Very Rarely"**

| # | Step | Ask yourself | Agile name |
|---|------|--------------|------------|
| 1 | **Understand** | What does "done" look like *for this project*? What goes in, what comes out? | Backlog / user stories |
| 2 | **Decompose** | Can I split this until each piece is obvious? | Backlog |
| 3 | **Data** | Where does data live, and how does it reach the page? Who changes it, and who only displays it? | Backlog |
| 4 | **Order** | What do other pieces depend on? Then: what's riskiest? | Sprint planning |
| 5 | **Build** | Thin slices: small change, check it runs, commit, repeat | Sprint |
| 6 | **Verify** | Does it match step 1's definition of done? (Not just "feels finished") | Review |
| 7 | **Reflect** | What took longer than expected, and why? Update this playbook. | Retro |

---

## Every block: start and end routine

**Start (about 3 min):** answer steps 1–4 for *this* project, in a sentence each.
- Step 1 is about the project, not the process. Example: "Card shows all 4 items from data.json plus the average."

**End (about 1 min):** step 7: broad lessons → this playbook; project-only lessons → the project README's *What I learned*.

---

## Step 1: Understand

- Write "done" as something you can check: what the user sees or what the API returns.
- Split it into "done today" vs. "done for the whole project" (for example, content first, styling later).
- **Check the design against the data/requirements.** If they disagree (numbers that don't add up, a value that differs), choose on purpose and write down why.

## Step 2: Decompose (UI version)

Two questions per piece of the design:
1. **Is it a clearly separate block?** → component
2. **Does it repeat?** → component, rendered in a loop with `.map()`

Draw the tree before writing code:
```
App → ResultCard → Result
                 → Summary → SummaryItem (x4)
```

## Step 3: Data

**First question: where does the data live, and how does it reach the page?**

| Where it comes from | Signs | What you do |
|---|---|---|
| **Static / local** | File in your project (`src/data.json`), you `import` it, same every page load | Just import it. No fetch, no fetch tests. |
| **Backend / network** | `fetch(...)` or `axios` to a URL (`/api/...`), a server or database creates it, it changes without code changes | Fetch it; handle loading and error states; test with mocked responses. |

- **JSON is just a data format, not "backend."** `package.json` and `tsconfig.json` are JSON too. The *source* (import vs. network) decides if it's backend data, not the format.
- Data flows **down** (parent → child via props). Children only display what they're given.
- **`children` vs. props:** a *frame* component (card, layout, modal shell) takes `children` and doesn't care what's inside. A *data* component takes the data as props and renders it itself.
- Keep **logic** (calculations, transformations) out of display components → put it in `utils/`.
  Backend equivalent: keep business logic out of route handlers.
- Define the data shape as a **type** first. That's your data contract.
  Example: `type SummaryItem = { category: string; score: number; icon: string }`
- **The starter data's shape isn't fixed.** If a feature needs something the data doesn't have, add a field to your type. Example: undoing a vote means knowing the user's current vote, so `score` alone isn't enough → add `userVote: "up" | "down" | null`.
  1. **Type:** add the field.
  2. **Factory:** add a default (e.g. `null`), so existing tests keep working.
  3. **Real data:** starter JSON won't have the field, so add it to the file or fill in the default when you load it.
  - Only add what you **can't work out** from existing data. Totals and counts are derived, not new fields.
  - If the data comes from an API you don't control, you can't change what it sends: add the field on your side after fetching.
  - Backend equivalent: a migration that adds a column with a default value.

**Logic placement: where does a calculation go?**
Two separate questions: *where it lives* (file) and *where it runs* (which component calls it).
- **Lives:** calculations (data in → value out, no JSX) → `utils/` as a pure function, with tests. Display-only formatting (e.g. adding "/ 100") can stay in the component.
- **Runs:** call it in the **lowest component that's above everything needing the result** and can see all the inputs. Pass the result down as props. Children just display.
  1. Who needs the result?
  2. Who has all the inputs?
  3. Lowest component that covers both → it calls the function.
- Example: `Result` needs the average, which needs all 4 scores → `App` imports data, calls `getAverage`, passes the number to `Result`.
- Backend equivalent: logic in a service/util function, the route handler calls it, the response just returns the result.

**State: what changes while the page is open?**
- Nothing changes → no `useState` (fully static page).
- Something changes (clicks, typing, toggles) → `useState` for that piece only.
- Put the state in the **lowest shared parent** of every component that reads or changes it ("lifting state up"), the same rule as logic placement.
- **Store the minimum. Work out everything else (sorting, counts, totals) when rendering. Only cache it (`useMemo`) if it's measurably slow.**
  Ask: "Is this stored, or worked out from something stored?" Derived values in state can go out of sync, and every update has to remember to recompute them.
  Example: a list is stored in any order and sorted when it renders.
- **Check real costs before making performance claims.** Re-deriving a few items on each render costs nothing; pick the option that's simpler and harder to get wrong.

**Never change state in place: `.sort()` vs `.toSorted()`**
| Method | Returns | Changes the original? |
|---|---|---|
| `.sort()` | the **same** array, rearranged | **Yes** (mutates) |
| `.toSorted()` (ES2023) | a **new** sorted array | No |
| `[...arr].sort()` | a new array (copy, then sort the copy) | No (older way, works everywhere) |
- In JS, `.sort()` does **not** return void (unlike Python's `list.sort()` → `None` or Java's `Collections.sort()` → `void`). It returns the array, but it's the same one, mutated.
- React state must never be mutated: changing it in place can skip re-renders and causes bugs that are hard to find. Utils that take data should **return a new array/object**, so the return type is the data type (e.g. `Item[]`), not `void`.
  - **Why:** React decides whether to re-render by comparing old and new state **by reference** (is it the same object?), not by contents. Mutate the array and return it, and React sees the same object, decides nothing changed, and the screen never updates.
- **Sorting numbers needs a compare function.** With none, `.sort()` / `.toSorted()` compare **as text**: `[12, 7, 2]` → `[12, 2, 7]`. The compare function gets `(a, b)` and returns **negative → `a` first, positive → `b` first, 0 → keep order**. Ascending vs. descending is just which way round you subtract. (Same idea as comparators in Java, C#, Go.)
  - Idioms: `(a, b) => a - b` ascending, `(a, b) => b - a` descending. For objects, compare a field: `(a, b) => b.pages - a.pages`.
- Same pairs: `.reverse()` / `.toReversed()`, `.splice()` / `.toSpliced()`. Safe already: `.map()`, `.filter()`, `.slice()`, `.concat()`, spread `[...a]` / `{...o}`.
- **Adding an item without mutating:** `[...arr, item]` adds to the end, `[item, ...arr]` adds to the front. `.push()` / `.unshift()` mutate the original.
- Test it: after calling the function, check the **original** input is unchanged. A test that only checks the result's contents **can't catch mutation**: a push-then-return-the-same-array version still returns the right items. Safest check: copy the input before the call (`const before = [...input]`), then `expect(input).toEqual(before)`. A length check only works for adding/removing: an in-place `.sort()` or `.reverse()` keeps the length. Also useful: `expect(result).not.toBe(input)` (`toBe` = same object, `toEqual` = same contents).
- **Removing an item:** `.filter((x) => x.id !== id)` keeps everything except the match, in a new array. If nothing matches, you get the same items back, so "delete something that isn't there" is a harmless no-op.
- **Missing item in a small state helper: return quietly, don't throw.** Deletes should be safe to repeat (*idempotent*: double-clicks, stale ids). A throw inside a state update breaks the render. Validate where data **enters** (forms, API responses), not in every helper. Throw when a missing item means the data is corrupt. (Backends often do return an error/404, so the client knows.)

**Does this method want a value or a function?**
- **Hover in VS Code:** if the parameter's type contains `=>`, it's a function type. `filter(predicate: (value: T, index: number, array: T[]) => unknown)` wants a function that gets each item.
- **MDN Syntax section:** a parameter named `callbackFn`, `predicate` or `compareFn` is a function; `element`, `value`, `start` is data.
- **Rule of thumb:** does the method need **your logic for each item**?

| Your per-item logic → pass a **function** | Just data → pass **values** |
|---|---|
| `map`, `filter`, `find`, `some`, `every`, `sort` / `toSorted`, `forEach`, `reduce` | `push`, `includes`, `indexOf`, `slice`, `concat`, `join` |

An arrow (`(c) => c.id !== id`) is just the shortest way to write that function; a named function works too. Same idea in tests: `expect(() => fn()).toThrow()` gets a **function** so Vitest can call it and catch the error.

## Step 4: Order

**Rule:** dependencies first, then **riskiest first**.

**How to tell which part is hardest/riskiest.** Mark each piece ✔/✘:
1. Have I built something like this before?
2. Can I list the steps?
3. Do many other parts depend on it?
4. Is it easy to check that it's correct?

Most ✘ = do it first. Time-box it (~1 hr). If stuck, park it (a **spike**) and come back.

- Usually the riskiest piece is **data + logic** (types, calculations), not styling. Styling comes later.

**Build direction:**
- *Top-down*: stub the whole page with placeholders, then fill in. Good when the layout is uncertain.
- *Bottom-up*: build the smallest pieces first. Good when pieces are reused a lot.
- **Default hybrid:** plan top-down → stub top-down → build the hard parts first.

## Step 5: Build

- **The page must run at every step.** Never write 5 things and then run for the first time.
- Build order ≠ run order. Runtime is always: `index.html → main.tsx → App → children`.
- **One Git commit per working slice**, with a clear message (for example, "Add getAverage with tests"). It gives you a clean history to show interviewers.
- **A comment that contradicts its code is worse than no comment.** When code changes, update or delete the comments around it. Don't paste copies of types or code into comments; they go stale (use hover / F12 to see the real thing).
- **Read errors top-down and fix the first one.** Later errors are often knock-on effects: a wrong return type makes every caller show errors too (e.g. `void` → "map does not exist" → "implicitly any").

## Step 6: Verify (Testing)

| Test type | What | Where it lives |
|---|---|---|
| **Unit** | One function on its own (e.g. `getAverage`) | Next to the code: `getAverage.test.ts` |
| **Component** | One component renders correctly | Next to the code: `SummaryItem.test.tsx` |
| **Integration** | Pieces working together (e.g. `App` shows all items + correct average) | Next to `App`, or `tests/integration/` |
| **E2E** | Real browser, whole app | Top-level `e2e/` |

**Before or after code?**
- **Test first (TDD)** → logic with clear inputs and outputs, business rules, bug fixes (write a test that reproduces the bug first)
- **Test after** → UI/layout you're still exploring
- Always: **test behavior, not implementation details** (what the user sees, not class names)
- Don't unit-test colors/spacing. Check those by eye.

**TDD order: the test calls the function *before* it exists**
1. **Red:** write the test **with the import and the call** (`expect(sortBooks(input)).toEqual(expected)`). It fails because the function doesn't exist yet. That's expected.
2. *(Optional)* **Stub:** export a function that returns something wrong (e.g. `[]`). Now it fails on the **assertion**, which proves the test checks the right thing.
3. **Green:** write the real logic until it passes. Then **refactor** with the test as a safety net.
- The test is the **spec**: writing the call first makes you decide the name, the inputs and the output (new array, or change the one passed in?) before building it.
- "Build it, then import and test it" is test-after, not TDD. A test you've never seen fail might not be testing anything.

**What a test is (any test, any language)**
A test file checks **one thing it imports** (a function, a component, a module). For each situation, ask: *"If this does what it's supposed to do, what should the result be?"*, then check that it is.

Every test has the same 3 parts: **Arrange → Act → Assert**
1. **Arrange:** set up the input / starting situation. Small, made-up, obvious values. Only the details that matter for *this* test (a factory/helper fills in the rest).
2. **Act:** do the one thing you're testing (call the function, click the button). **Once.**
3. **Assert:** compare what happened to what *should* have happened.

Rules that apply everywhere:
- **The test doesn't do the work.** No re-implementing the logic inside the test (no loops/sorting/calculating the answer). The test just sets up, calls, and checks.
- **Test the promise, not the insides.** Check *what* comes out for a given input, not *how* it's done. Then you can rewrite the inside and the test still holds.
- **The expected result comes from the requirements** (README, design, ticket, bug report), decided by you **before** running anything. Never run the code and copy its output in as "expected": that only proves it does what it already does, bugs included.
- **One `it` = one scenario.** `describe` groups the tests for one thing; name each `it` so a failure explains itself without reading the code.
- Example: items in the wrong order → call the sort function → expect the order the requirements describe.
- **Arrange/Act/Assert are not imports.** They're just the 3 parts of the code inside an `it` (a variable, a call, an `expect`). Optional `// Arrange` `// Act` `// Assert` comments while learning.

**Anatomy of a test file (top to bottom)**
```ts
import type { Book } from "../types";              // 1. types (import type)
import { describe, it, expect } from "vitest";      // 2. test tools
import { sortBooks } from "./sortBooks";            // 3. the thing under test (braces + name)

function makeBook(overrides: Partial<Book> = {}): Book {  // 4. helpers / factory
  return { id: 1, title: "Test", pages: 100, ...overrides };
}

describe("sortBooks", () => {                        // 5. describe = group, needs a function
  it("sorts by pages, most first", () => {           // 6. it = one scenario, named as a promise
    // Arrange: wrong order on purpose
    const books = [makeBook({ id: 1, pages: 50 }), makeBook({ id: 2, pages: 300 })];
    // Act: call once
    const result = sortBooks(books);
    // Assert: expected value worked out from the requirement
    expect(result.map((book) => book.id)).toEqual([2, 1]);
  });
});
```
- **Test data lives inside each `it`** (its own Arrange), so every test reads on its own.
- **Assert on ids**, not the field you sorted by, so ties can be told apart later.
- **Run one file:** `npx vitest run path/to/file.test.ts` (plain `npm test` also runs every other test file).
- **First run should be red** (function missing or stubbed). That's the TDD start.
- Common first-test mistakes: `import './x.ts'` (runs the file, imports **no names**); `describe("x", )` with no function (Vitest: "no tests"); `...overrides` spread twice; defaults missing fields (TS: "not assignable"); a pasted copy of the type in a comment (goes stale, use hover / F12).
- **Tests that can't fail** (they pass even when the code is broken):
  - `expect(x)` with **no matcher** checks nothing. `.toEqual(...)`, `.toHaveLength(...)` etc. do the checking.
  - Calling the function **without storing the result**, then asserting on the input. E.g. `fn([])` then `expect(input).toEqual([])` passes whatever `fn` does.
  - Check: temporarily break the function (e.g. `return []`) and make sure the tests go **red**.
- **Forgotten import, weird type errors:** if a type name matches a browser built-in (`Comment`, `Image`, `Event`, `Request`), a missing import doesn't say "not found". TS silently uses the built-in, and you get confusing errors like "`Comment[]` is not assignable to `Comment[]`" or "Property 'id' does not exist". Check the imports first.
- **Shared test helpers** (factories) go in a plain file like `factories.ts`, **not** `*.test.ts`. Vitest runs every `*.test.ts` and fails a file with no tests ("No test suite found").

**Test data vs. mocks (different things!)**
| Term | What it is | Example |
|---|---|---|
| **Test data / fixtures** | Plain sample values you pass **in** | An array of fake books for `sortBooks` |
| **Factory** | A function that builds test data with defaults | `makeBook({ pages: 50 })` |
| **Mock** | A fake **function or module** that records how it was called (and can return what you tell it) | `const onDelete = vi.fn()` → click Delete → `expect(onDelete).toHaveBeenCalled()` |
- Pure functions (in → out) only need **test data**. Reach for **mocks** when the thing you test *calls something else*: a prop callback, `fetch`, `localStorage`, timers.
- Don't call sample data "mock data". In a team, "mock" means a fake function/module.

**How to write a factory**
Test data = the array you pass in. Factory = a **function that makes one item** with sensible defaults; you call it once per item.
1. **Complete default object:** one full, valid item with boring placeholder values (satisfies the type).
2. **Overrides parameter:** `overrides: Partial<Type> = {}`. `Partial` makes every field optional; `= {}` lets you call it with nothing.
3. **Return defaults with overrides spread last:** with `...`, **later properties win**, so order matters.
```ts
type Book = { title: string; author: string; pages: number };

function makeBook(overrides: Partial<Book> = {}): Book {
  return { title: "Default title", author: "Default author", pages: 100, ...overrides };
}

makeBook();               // all defaults
makeBook({ pages: 300 }); // defaults, but pages is 300
```
- Arrange step becomes one short line per item: `[makeBook({ pages: 50 }), makeBook({ pages: 300 })]`. Only the field that matters is visible.
- Nested fields (e.g. `user`) need a full default too.
- Give items **different ids** (pass them in) so assertions can tell them apart.
- When the type gains a required field, add its default **here, once**, instead of in every test file.
- Naming: `makeX` / `createX` / `buildX`, any is fine, just be consistent.

**Where does shared test code (a factory) live? YAGNI ("YAG-nee"): "You Aren't Gonna Need It"**
- **Default: keep it local** (top of the test file, above `describe`) until a **second** file actually needs it, then move it to its own file (e.g. `src/test/factories.ts`). Moving it later is a 2-minute refactor.
- **Exception: you *know* it's coming** (it's in the plan, next few PRs): YAGNI is about *guessed* needs, so sharing now is fine. **But keep it minimal**: only what this test needs. Each later PR adds what *it* needs.
- **Why minimal:** you know you'll need *a* helper, not its *shape*. A shared helper designed from one use is often the wrong shape. *"Duplication is far cheaper than the wrong abstraction"* (Sandi Metz).
- **Never import from a `.test.ts` file** into another test. It drags in that file's tests and ties them together. Shared test code gets its own non-test file.
- Same rule beyond tests: build for what you know, not what you guess, and generalise when the second real use shows you the shape.
- **What most mid/senior devs actually do (even when the need is known):** keep it local in this PR, extract in the next PR that needs it.
  1. **The PR stays about one thing** (a shared test-utils file is an extra topic in `feat: add sortBooks`).
  2. **The move happens when you know the shape:** design the shared version from two real examples, not one.
  3. **It costs almost nothing:** cut, paste, one import.
  Sharing up front would also pass review. **Default habit: local now, extract on the second real use.** It works even when plans change.

**Edge cases: ask "what if?"**
- Empty data? (What does `getAverage([])` return?)
- Bad or missing values?
- Odd numbers? (Do you round? To what?)
- These make great TDD tests.

**Where tests go (decide in this order):**
1. Follow the existing codebase.
2. Follow the language's convention (JS/Go: next to the code · Java/Python: separate folder · Rust: both).
3. Still choosing? Unit tests next to the code, broad tests in a separate folder.

**React + Vite test stack:** Vitest, @testing-library/react, @testing-library/jest-dom, jsdom.

**Definition of done checklist:**
- [ ] Runs with no console errors
- [ ] Tests pass
- [ ] Matches step 1's definition of done (and the design on mobile + desktop, for UI)
- [ ] Committed and pushed to GitHub

---

## Picking packages: "4 questions"

> Does it **change**? **Fetch**? **Navigate**? Is the data **shared**?
> Each yes adds one layer. Each no means you skip it.

| Need | Start with | Upgrade to |
|---|---|---|
| Static page | React + TS + CSS | Nothing else |
| Interactivity (change) | `useState` | react-hook-form + zod (big forms) |
| Multiple pages (navigate) | React Router | |
| API data (fetch) | `fetch` | Axios, then **TanStack Query** |
| Shared state | Context | Zustand / Redux Toolkit |
| Quality | ESLint + Prettier, Vitest | Playwright (E2E) |

Don't import packages you aren't using.

## Folder structure (React)

Flat, not nested. Folders shouldn't copy the component tree:
```
src/
  App.tsx
  components/
    SummaryItem/  SummaryItem.tsx  SummaryItem.css  SummaryItem.test.tsx
  utils/          getAverage.ts    getAverage.test.ts
  types.ts
```

**When to split a file (or make a folder)?**
Rule: **split when things change for different reasons, not when one thing contains another.**
1. **Used separately?** Different parts of the app use them on their own → split. Always used together → keep together.
2. **Change for different reasons?** E.g. a `User` type gains login/profile fields that have nothing to do with the feature it lives in → move it out then, not before.
3. **Hard to read?** A file with a few small types is fine. Split when it's clearly hard to scan (roughly a couple hundred lines).
- **A type inside a type is not a reason to split.** (`Post` has a `user: User`? Same file is fine.)
- "Smallest thing first" is about the **order you write** things, not how many files: write the inner type at the top of the same file, then the one that uses it.
- Typical progression: small app → one `types.ts`; medium app → `types/post.ts`, `types/user.ts`; some teams keep each type next to the code that uses it.
- Name the file after what's actually in it (`types.ts` vs. `postTypes.ts`), and be able to say why.

**Naming types (TypeScript)**
- **Type names are singular**: a type describes *one* item. The plural goes on the field or variable that holds many: `replies: Reply[]`, not `replies: Replies[]`.
- **PascalCase** for types (`User`, `Reply`); camelCase for fields and variables (`createdAt`, `currentUser`).
- **Watch for clashes with built-in browser types** (`Comment`, `Image`, `Event`, `Node`, `Request`, ...). Inside your file yours wins; in a file that forgets to import it, TypeScript silently uses the browser's.
  - Most common fix: keep the plain name and rely on imports/auto-import.
  - Or add a suffix that says what it is: `CommentData` (frontend data), `CommentItem` (item in a list), `CommentModel` (MVC/backend), `CommentDTO` (data from an API, mostly backend).
- **Avoid `IComment` / `TComment` prefixes.** They're older C#/Java habits; the TS community discourages them because they describe the *kind* of type, not what it represents.
- **Export what other files need.** A type that isn't exported only exists in its own file, so "declared but never used" can mean "forgot `export`".
- Rename early: renaming before anything imports it costs nothing; later it means touching every import.

**Imports: what and from where**
`import type { Book } from "../types";`
- **Braces = which names** you want. Import only what you use (`noUnusedLocals` / ESLint flag the rest).
- **Path = where it lives.** Always needed; relative to the *current* file: `./` same folder, `../` one folder up. From `src/utils/x.test.ts`, `src/types.ts` is `../types`.
- **Leave off `.ts`** (most common style); packages use their name, no path: `from "vitest"`.
- **`import type`** for things that are only types. Required when tsconfig has `verbatimModuleSyntax`; types don't exist at runtime, so the import is removed from the built JS.
- Tip: write the `from "..."` part first, then the editor can autocomplete the names in the braces.

---

## Git: staging, renames, pushing

**Git tracks two things: your files on disk, and what it has recorded.** It doesn't watch your editor. A commit only includes what's **staged** (`git add`).

**Renaming or deleting in the editor = two changes to Git:**
- Rename `old.ts` → `new.ts` in VS Code: Git sees "`old.ts` deleted" + "`new.ts` added".
- Stage **both**: `git add new.ts` **and** `git add old.ts`. `git add` on a missing file stages its **deletion**; it doesn't bring it back.
- Miss the old one and the commit keeps `old.ts` in the repo even though it's gone from your disk.
- Shortcut: `git mv old.ts new.ts` renames and stages both in one step. (Or `git add .` in the folder, after checking `git status`.)

**Read `git status --short` before every commit:**
```
D  src/old.ts    ← letter on the LEFT  = staged (goes in the commit)
 D src/old.ts    ← letter on the RIGHT = changed, NOT staged
A  src/new.ts    ← added and staged
R  old → new     ← Git spotted a rename (only if the contents are similar)
```

**Commit messages:** `type: description` in the imperative (`feat: add User type`, not "Added..."). Test: "If applied, this commit will ___". With squash-merge, the **PR title** is what ends up on `main`.

**Pushing (team habits):**
- First push of a branch: `git push -u origin branch-name` (links it to GitHub); after that just `git push`.
- Commit small, push often (backup + teammates can see progress). Pushing ≠ opening a PR: open the PR when the branch is finished (or a **draft PR** to show work in progress).
- Don't rewrite commits you've already pushed. If you really must: `git push --force-with-lease`, never plain `--force`.

**Branch names:** `type/short-description-in-kebab-case`, using the commit types: `feat/delete-comment`, `test/rename-x`, `refactor/group-utils`. Lowercase, hyphens between words (no spaces allowed).

**Paths in git commands are relative to your terminal's folder**, not the repo root. In `src/utils/`, it's `git add file.ts`, not `git add src/utils/file.ts`. Unsure? `git status` prints paths relative to where you are.

**Clean tree before `gh pr create` / `gh pr merge`:** uncommitted changes are **not** in the PR. `gh` warns "1 uncommitted change": stop and commit. If you merged without it:
1. `git stash` (shelve the change), `git switch main`, `git pull`
2. `git switch -c test/follow-up`, `git stash pop` (bring it back), commit, new PR.

---

## Frontend vs backend

- Frontend: **easy to start and get feedback on** (you see it instantly).
- Backend: **failures are hard to see and cost more** (data, security, load).
- Both get hard at the top end. Core backend skill: **make the invisible visible** (tests, logs, clear data contracts).
- Steps 1–7 above are identical for both. Only what goes in each step changes.

**Java/C# habits that break in TypeScript**
| Java / C# habit | TypeScript |
|---|---|
| `Item[] list = ...` (type first) | `const list: Item[] = ...` (type **after** the name) |
| `new Item[n]` (fixed size) | `[]`: arrays grow on their own, no size up front |
| `new Item[]`, or `new Item()` when `Item` is a `type` / `interface` | Not possible: `type` and `interface` are **erased** when the code runs, so there's nothing to construct; they only check shapes. (A `class` does exist at runtime, so `new SomeClass()` works.) |
| `int i = 0` | `let i = 0` (one `number` type, no `int`) |

---

## Working with AI

- Ask for **hints and reviews**, not full solutions. The practice has to be yours.
- Put a `CLAUDE.md` in each project root so Claude Code knows how to help, e.g.:
  "I'm learning. Give hints and code reviews, not full solutions. Follow DEV-PLAYBOOK.md."
- Claude Code and the Claude chat app don't share conversation history. Shared context lives in **files** (this playbook, CLAUDE.md, your code).
- Review every line AI suggests before you keep it. You must be able to explain it in an interview.

---

## How to actually learn this

You don't memorize this, you **use** it. Each project:
1. Before starting, skim this page (2 min) and answer steps 1–4.
2. Use the loop on the project.
3. In step 7, sort what you learned:
   - **Would it help on a different project?** → add it to the matching section above (or one line in the Lessons log below if it fits nowhere).
   - **Only about this project?** → the project's `README.md` → *What I learned*.

### Lessons log
Broad lessons that don't fit a section above. One line each, no project names.
- Use the playbook's test before adding anything: "Would this help me on a completely different project?"