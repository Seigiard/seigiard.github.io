# Site checks

- Run `bun run check` before marking a change complete. All checks must pass.
- Regenerate `.astro/` with `bun run astro sync`, `dist/` with `bun run build` and `bun.lock` with Bun. Never edit generated files by hand.
- Fix lint findings. Never disable a rule to pass a check. A human must approve any exception for one rule and one path with a documented reason. Set a review date for security exceptions.
