# Test Execution Report

> **Status: executed locally by the project owner (4 runs; see the run history below).** The latest run is summarised first. Browser-level numbers below are derived from the user-supplied run output; re-run `npm test` and `npm run report` to refresh them.

## Latest result (run 4)
| Metric | Value |
|---|---|
| Total tests | 246 (82 per browser × 3 browsers) |
| Passed | 242 |
| Failed | 0 |
| Skipped | 3 (`USR-04` placeholder, `test.fixme`, once per browser) |
| Flaky (passed on retry) | 1 – AUTH-12 session survives a page refresh (WebKit) |
| Duration | 24.3 min (2 workers, slow connection to the demo site) |
| Defects discovered | None in the application |

The remaining AUTH-12 (WebKit) flake is a title-not-found-after-reload timeout; inspect `trace.zip` from a failing attempt to see whether the page is blank or shows the login form before treating it as an application issue (tracked as INV-004 in `BUG-REPORTS.md`).

## Per-browser breakdown (run 4)
Per-browser pass/fail counts were not exported separately from the run output; the only non-passing items were the three skipped `USR-04` placeholders (one per browser) and the single WebKit flaky test (AUTH-12). Fill exact per-browser figures from `npm run report` if needed.

| Browser | Skipped | Flaky | Failed |
|---|---|---|---|
| Chromium | 1 | 0 | 0 |
| Firefox | 1 | 0 | 0 |
| WebKit | 1 | 1 | 0 |

## Defects discovered
None in the application. See `BUG-REPORTS.md` for items that still need investigation (not confirmed defects).

## Known limitations
- Selectors and expected texts were corrected over four live runs; behaviour on the public demo site may change without notice.
- No public API exists for the application; only HTTP availability is checked.
- Account-specific behaviour for `problem_user` and `error_user` is not yet characterised.

## Validation performed while packaging
| Check | Result |
|---|---|
| `npm install` | Succeeded |
| `npm run typecheck` | Passed (0 errors) |
| `npx playwright test --list` | Lists 246 tests (82 × 3 browsers) |
| Browser test run | **Not run** – the packaging environment could not reach saucedemo.com or download Playwright browsers |

## First local run (user-reported, Windows 11)
Result: 132 passed, 111 failed, 3 skipped (246 tests, 25.8 min). Visible failures were `page.goto` timeouts waiting for the `load` event on saucedemo.com, spread across all three browsers (slow connection plus parallel load), not assertion failures. Mitigation applied: `domcontentloaded` navigation, 60 s navigation timeout, 2 local workers, third-party requests blocked. Re-run and record new numbers here.

## Second local run (user-reported, Windows 11, 2 workers)
Result: **233 passed, 10 failed, 3 skipped** (246 tests, 32.1 min). No application defects were identified; all 10 failures were test-code or environment issues:

| Test(s) | Cause | Fix |
|---|---|---|
| PDP-03 (all browsers) | Details page uses `data-test="add-to-cart"` / `"remove"`, not slug-based ids | Page object corrected |
| PDP-01 Fleece Jacket (WebKit) | Assertion ran while the inventory list was still in the DOM | `expectLoaded()` now waits for the Back to products button |
| AUTH-15 (Firefox) | Menu click before page hydration | `openMenu()` retries until the menu is open |
| AUTH-16 `/cart.html`, `/inventory.html` (Firefox, WebKit) | Redirect to login slower than the 5 s assertion window | URL assertion window 15 s, expect timeout 10 s |
| CART-09, SORT-06 hilo (Chromium) | `reload`/`goto` timeouts on a slow connection | `domcontentloaded` reloads, 1 local retry |

The 3 skipped are the `USR-04` `test.fixme` placeholder (once per browser). A third run is needed to confirm the fixes.

## Third local run (user-reported, Windows 11, 2 workers, 1 retry)
Result: **233 passed, 4 flaky, 6 failed, 3 skipped** (35.6 min). Still no application defects identified. Findings and fixes:

| Test(s) | Cause | Fix |
|---|---|---|
| AUTH-11, AUTH-16 (WebKit) | WebKit keeps the URL at `/inventory.html` while showing the login screen; tests asserted the URL | Tests now assert the visible outcome (login form + error, no inventory) |
| AUTH-16 `/cart.html` (WebKit, flaky) | Menu retry could click the burger twice and close the menu | Retry only while the menu is closed |
| CART-09 (WebKit), AUTH-12 (WebKit, flaky), NAV-07 (Firefox) | Slow render after reload; Firefox `NS_BINDING_ABORTED` | Retrying `reloadPage()` helper, 30 s assertions after reload |
| AUTH-10, AUTH-11 (Chromium) | `goto` timeouts on a slow connection | `commit` navigation for protected-page checks, 90 s test timeout |

A fourth run is needed to confirm. Run times of 35 min indicate a slow connection to the demo site; prefer `--workers=1` and one browser at a time if it persists.
