# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Design vs. data](#design-vs-data)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Running locally](#running-locally)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

All three are done. The four summary rows and the average score are generated from `data.json`.

### Screenshot

![Desktop view of the results summary component](./screenshot.png)

### Links

- Solution URL: [TODO: add Frontend Mentor solution URL](https://your-solution-url.com)
- Live Site URL: [TODO: add live site URL](https://your-live-site-url.com)

## My process

I planned before coding: what "done" means, the component tree, where the data lives, and which piece is riskiest. Then I built in small slices, one branch and pull request per feature, with `main` protected so every change goes through a PR.

```
App → ResultCard → Result
                 → Summary → SummaryItem (×4)
```

### Built with

- [React](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/) for the dev server and build
- [Vitest](https://vitest.dev/) for unit tests (test-driven development for the average calculation)
- Semantic HTML5 markup (`section`, `ul`/`li`, a visually hidden `h1`)
- CSS custom properties for the color palette
- Flexbox and CSS Grid
- Desktop-first workflow, with one `max-width` media query per component
- Plain CSS, one file per component (BEM-style class names)

### What I learned

**Test first for logic.** I wrote the tests for `getAverage` before the function. The failing test caught a typo in my own test data and the missing rounding before any UI existed.

```ts
export function getAverage(numbers: number[]): number {
  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  return Math.round(sum / numbers.length);
}
```

**Where logic lives vs. where it runs.** The calculation is a pure function in `utils/`. It's called in the lowest component that both has all the data and sits above everything that needs the result. Here that's `App`, which passes the number down to `Result`. Children only display.

```tsx
const scores = data.map((item) => item.score);
const averageScore = getAverage(scores);
```

**`children` vs. props.** `ResultCard` is a frame, so it takes `children` and doesn't know what's inside it. `Summary` owns its list, so it takes the data (`items`) and builds the rows itself with `.map()`.

**Data-driven class names.** Each row gets a modifier class built from its category, so the colors come from CSS instead of from the component:

```tsx
<li className={`summary-item summary-item--${category.toLowerCase()}`}>
```

```css
.summary-item--reaction {
  color: var(--light-red);
  background-color: hsla(0, 100%, 67%, 0.05);
}
```

**Smaller things:** buttons don't inherit the page font unless you set `font: inherit`; files in Vite's `public/` folder are served from the site root; and a visually hidden `h1` keeps a page heading for screen readers without showing it.

### Design vs. data

The design shows Visual = **73**, but the provided `data.json` has **72**. With 73 the average would be 76.5, which rounds to 77, so it wouldn't match the design's 76. I kept `data.json` as the source of truth. The result shows **76** with standard rounding, and the Visual row shows 72.

### Continued development

- Component tests with React Testing Library (e.g. "Summary renders one row per item")
- A GitHub Actions workflow that runs tests and the build on every pull request
- Trying a mobile-first workflow (`min-width` media queries) on the next project
- Prettier with format-on-save, so formatting never needs its own commit

### Useful resources

- [MDN: Array.prototype.reduce()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) - for summing the scores
- [React: Passing props to a component](https://react.dev/learn/passing-props-to-a-component) - props and `children`
- [React: Rendering lists](https://react.dev/learn/rendering-lists) - `.map()` and why keys should be stable
- [Vite: The public directory](https://vite.dev/guide/assets#the-public-directory) - why the icon paths in `data.json` work from `public/assets`
- [Vitest: Getting started](https://vitest.dev/guide/)

### AI Collaboration

I used Claude Code in VS Code as a mentor, not as a code generator by default.

- **How:** I wrote the plan, the components and the CSS myself, and asked for hints and reviews. When I was stuck, I asked for a corrected version and typed it in myself so I'd remember it. I also used it to explain git and GitHub commands step by step, and sometimes to run commits and pull requests.
- **What worked well:** reviews caught real bugs early (wrong import paths, a test that contradicted my rounding rule, missing semicolons that silently broke all my CSS variables), and the explanations of *why* stuck better than the fixes themselves.
- **What didn't:** while checking the mobile layout, its headless-browser screenshots were wrong at first (Chrome on Windows won't make a window narrower than about 500px), which led to a misleading diagnosis. The lesson: verify a layout problem a second way before changing the CSS.

## Running locally

```bash
npm install
npm run dev     # start the dev server
npm test        # run the unit tests
npm run build   # type-check and build for production
```

## Author

- GitHub - [@aditya655](https://github.com/aditya655)
- Frontend Mentor - [TODO: @yourusername](https://www.frontendmentor.io/profile/yourusername)
