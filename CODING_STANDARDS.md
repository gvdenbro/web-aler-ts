# Coding standards

Judgement rules for the review agent. Mechanical style is left to tooling: `mise run check` covers types, workflow lint, and unit tests.

## Page scrapes (`tests/pages.spec.ts`)

A scrape is a **declarative test**: one `testPage(...)` call with a URL and selectors. The URL carries the state to be scraped.

- **Encode state in the URL.** Prefer variant or query parameters (`?size=M`, `?vid=81845470`) over interacting with the page.
- **`prepare` is a one-line readiness wait.** For example `waitForLoadState('networkidle')`. It is not a place to click, retry, or dismiss overlays.
- **Interaction choreography is a smell.** When reaching the snapshotted state needs clicks, retries, or overlay dismissal, find a URL or selector that already renders it — or drop the scrape.
- **Third-party noise goes in the shared route block.** Consent managers and trackers belong in the `beforeEach` route regex, not in per-test helpers.
