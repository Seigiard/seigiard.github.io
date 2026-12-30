# Welcome to [Astro](https://astro.build)

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/withastro/astro/tree/latest/examples/basics)

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

![basics](https://user-images.githubusercontent.com/4677417/186188965-73453154-fdec-4d6b-9c34-cb35c248ae5b.png)

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Card.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

Install [mise](https://mise.jdx.dev/), review `mise.toml`, then run
`mise trust` and `mise install`. With mise active in your shell, run
`bun install --frozen-lockfile`. This installs Lefthook in Git checkouts.
For shells without activation, prefix commands with `mise exec --`.

Before commit, Lefthook checks staged formatting, JavaScript, TypeScript and CSS.
Before push, it runs the same checks as GitHub Actions. The OSV dependency
scan needs network access. CI repeats the checks every Monday.

| Command           | Action                                                              |
| ----------------- | ------------------------------------------------------------------- |
| `bun run check`   | Run all checks, tests, the production build and the dependency scan |
| `bun run format`  | Format project files with oxfmt                                     |
| `bun run dev`     | Start the development server at localhost:4321                      |
| `bun run build`   | Build the static site in dist/                                      |
| `bun run preview` | Preview the production build locally                                |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
