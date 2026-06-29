# JS Fundamentals

Three small demos I built while reviewing core JavaScript — scope, closures, hoisting, the DOM, events, and promises.

## Demos

### 1. [Counter](./counter)
The simplest one. Uses a closure (`createCounter()`) to keep the count private
instead of just dangling it as a global variable. Has a configurable step size
and a reset button — small, but covers event listeners and basic DOM updates.

### 2. [To-Do List](./todo)
Add, complete, delete, and bulk-clear-completed tasks. Uses event delegation
(one listener on the list, not one per item) since items get added/removed
dynamically. Also a good example of `.map()` / `.filter()` instead of manual
loops for updating state.

### 3. [Quiz](./quiz)
Multiple-choice quiz that fakes a network request to "load" questions —
`fetchQuestions()` returns a real `Promise` (wrapped around `setTimeout`,
same shape as what `fetch()` returns), with a small random chance of failure
so the `catch` path actually gets exercised, not just the happy path. Loading
is handled with `async/await` rather than `.then()` chains, but it's the same
mechanism underneath.

## Concepts covered

- **Scope & hoisting** — `let`/`const` vs `var`, block scope, temporal dead zone
- **Closures** — counter demo's private state
- **DOM manipulation** — creating/updating/removing elements across all three
- **Events** — click, submit, event delegation
- **Arrays/objects** — `.map()`, `.filter()`, spread syntax
- **Async basics** — Promises, `async/await`, error handling with `try/catch`

## Running locally

No build step, no dependencies. Just open any `index.html` in a browser, or
serve the folder with something like:

```bash
npx serve .
```

Then navigate to whichever demo folder you want.
