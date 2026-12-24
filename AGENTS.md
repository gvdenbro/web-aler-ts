# web-aler-ts

Vocabulary: `GLOSSARY.md`.

- Live browser inspection: `npx playwright cli open <url> --headed`, then `snapshot` / `find` / `click`; the CLI skill lives (gitignored) in `.pi/skills/playwright-cli/` — if missing, copy it from `node_modules/playwright-core/lib/tools/skills/playwright-cli`.
- Pages scrapes run in CI with `--project=firefox` (viewport 1920). Record artifacts with `--project=firefox`; local Chromium (1280) renders a different layout.
- `tests/pages.spec.ts` deletes every `scrapes/pages/*.yaml` and `*.png` in `beforeAll`. A scoped run (`-g <title>`) wipes the other artifacts — back them up and restore them after.
