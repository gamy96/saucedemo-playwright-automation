# Architecture

```
tests/*.spec.ts  ->  fixtures/test-fixtures.ts  ->  pages/*  ->  Playwright Page
        |                                              |
        +-> test-data/*, utils/*, config/environment.ts
```

| Layer | Responsibility |
|---|---|
| `config/environment.ts` | Reads `.env` (BASE_URL, SAUCE_PASSWORD, HEADED) with safe defaults |
| `playwright.config.ts` | Projects, reporters, timeouts, artifacts, CI vs local behaviour |
| `pages/` | One class per page; locators and user actions only, no test assertions beyond `expectLoaded()` and cart-count helper |
| `fixtures/test-fixtures.ts` | Builds page objects per test; `loggedInInventory` signs in via the UI |
| `test-data/` | Users, products, customer data, expected messages |
| `utils/` | Money parsing, reusable assertions |
| `tests/` | Specs grouped by feature; assertions live here |

## Design decisions
- `testIdAttribute` is set to `data-test` because that is what SauceDemo uses.
- Independence: every test has its own browser context; no shared auth state is stored or committed.
- Totals are verified relative to displayed values, not a hard-coded tax rate.
- The password is a public demo value, still read from the environment so it can be changed without code edits.
