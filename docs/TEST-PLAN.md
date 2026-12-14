# Test Plan – SauceDemo (Swag Labs)

## 1. Scope
**In scope:** login/logout, product inventory, product details, sorting, shopping cart, checkout (validation and end-to-end), side navigation, behaviour of the publicly listed test accounts, and HTTP availability.

**Out of scope:** performance/load testing, accessibility audits, visual regression, security testing, payment processing (SauceDemo has none), mobile device emulation (possible future work).

## 2. Objectives
- Confirm the core purchase flow works from login to order confirmation.
- Provide fast, repeatable regression coverage in three browsers.
- Document verified account-specific behaviour and any defects found.

## 3. Test environment
| Item | Value |
|---|---|
| Application | https://www.saucedemo.com/ (public demo, configurable via `BASE_URL`) |
| Browsers | Chromium, Firefox, WebKit (Playwright-managed builds) |
| Tooling | Playwright Test, TypeScript (strict), Node.js 18+ (CI uses 20) |
| Development OS | Windows 11 + VS Code; CI runs on ubuntu-latest |
| Accounts | Public SauceDemo usernames and shared password (see README) |

## 4. Test approach
Automated UI tests using the Page Object Model, web-first assertions and per-test isolation. Each test signs in through the UI and starts from a clean browser context, so tests are order-independent. Expected values come from observed application behaviour; totals are validated against what the application displays (item total + displayed tax = displayed total), not against an assumed tax rate.

## 5. Entry criteria
- Target site reachable.
- Dependencies installed (`npm ci`) and browsers installed (`npx playwright install`).
- `npm run typecheck` passes.

## 6. Exit criteria
- All P1/P2 tests pass on at least Chromium, with no unexplained flaky tests.
- Every failure is triaged as an application defect, test defect or environment issue.
- Execution report completed from a real run.

## 7. Risks
| Risk | Mitigation |
|---|---|
| Third-party demo site changes or is unavailable | Configurable `BASE_URL`; failures triaged before changes |
| Test accounts intentionally misbehave (`problem_user`, `error_user`) | Only verified behaviour asserted; the rest marked `test.fixme` |
| Slow `performance_glitch_user` | `test.slow()` only for that account |
| Shared public demo environment | No destructive or high-volume operations |

## 8. Deliverables
Source code, `docs/` set, GitHub Actions workflow, HTML report from each run.
