# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Big picture

This is a **technical test**: migrate the vanilla-JS ecommerce demo in [example.html](example.html) into the Vue 3 app under [src/](src/).

Current state — the migration has **not started**. [src/](src/) is still the untouched `create-vue` scaffold:

- [src/App.vue](src/App.vue) is the default "You did it!" placeholder.
- [src/stores/counter.js](src/stores/counter.js) is the scaffold example store, not a real store.
- [src/router/index.js](src/router/index.js) has an empty `routes: []`.

So most work means building the real app from scratch, using `example.html` as the spec.

### example.html is both spec and rubric

It's a Traditional Chinese (`zh-TW`, currency `NT$`) single-page store: product grid + slide-out cart sidebar + add/remove/update-quantity + simulated checkout. Products load from a hardcoded array after a fake 1.5s delay.

Its inline comments are numbered `問題 1`–`問題 16` (問題 = "problem"). These are **deliberately planted anti-patterns** — the things the test grades you on fixing, not code to copy. Recurring themes: global mutable state, no error/loading handling, manual `innerHTML` DOM thrash, unthrottled search, no debounce, no user feedback on add-to-cart, over-nested CSS selectors, fixed `1200px` width that breaks responsiveness. The Vue migration should resolve these by construction (reactivity, components, a store, debounced search, etc.).

## Commands

```sh
npm install
npm run dev        # Vite dev server
npm run build      # production build → dist/
npm run preview    # serve the built dist/
npm run lint       # oxlint --fix, THEN eslint --fix (sequential, via npm-run-all2)
npm run format     # oxfmt — formats src/ ONLY
```

- **No test runner is configured** — there is no `npm test`. Don't invent one; if a change needs verifying, run it in `npm run dev` / `npm run build`.
- Not a git repo yet (`git init` if version control is needed).

### Tooling gotchas (non-obvious)

- Formatting is **oxfmt**, not Prettier: **no semicolons, single quotes** (see [.oxfmtrc.json](.oxfmtrc.json)). Match that style in new files or the formatter will rewrite them.
- `npm run format` only touches `src/`. Config files at the root won't be formatted.
- Linting is the **Oxc** stack (oxlint) layered under ESLint's Vue rules; `eslint-config-prettier` disables stylistic ESLint rules so oxfmt owns formatting. Both linters run with `--fix`.
- Import alias: `@` → `src/` (configured in both [vite.config.js](vite.config.js) and [jsconfig.json](jsconfig.json)).
- Node `^22.18.0 || >=24.12.0` required (see `engines`).

## Architecture

Standard `create-vue` SPA wiring: [index.html](index.html) → [src/main.js](src/main.js) mounts `App.vue` and installs **Pinia** (state) and **Vue Router**.

When building the migration, respect what the test rewards (see brief below): **Composition API** (`<script setup>`), proper component separation, **Pinia for cart/product state** (follow the composition-style `defineStore` in [src/stores/counter.js](src/stores/counter.js) as the pattern), and **composables** for reusable logic (e.g. debounced search). Router exists but the reference app is a single view — add routes only if you introduce navigation.

---

## The migration task (original brief — preserve)

> Kept verbatim from the original CLAUDE.md; this is the graded task spec.

E Commerce sederhana — Migrasi aplikasi ecommerce sederhana yang berada pada `example.html` menggunakan vuejs.

Task yang belum dikerjakan dari `example.html`:

1. Create dialog window when user wants to checkout or remove item from shopping cart
2. Create notifications when user adds item to the shopping cart
3. Count total quantity for user's shopping cart
4. Add a search box for user to find products easier
5. Fix quantity couldn't update by multiples

Minimal harus bisa:

- Product list display
- Shopping cart functionality — basic checkout (simulation): tekan tombol checkout dan sukses

Yang dinilai:

- **Struktur kode**: framework (React/Vue), component separation/design, modern features (hooks/composition API), readability, **state management (3 poin)**, custom hooks/composables, CSS organization & styling approach.
- **Problem solving** — CSS/layout (incorrect/incomplete styles) and JS/logic (incomplete/poorly optimized implementation, incorrect data handling, readability/structure).
