# SauceDemo Playwright Automation

End-to-end UI test automation for **SauceDemo (Swag Labs)** built with **Playwright + TypeScript**, using the Page Object Model.

> **Status:** latest local run on Windows 11 – 242 passed, 0 failed, 3 skipped (`USR-04` placeholder), 1 flaky on retry (AUTH-12, WebKit). See `docs/TEST-EXECUTION-REPORT.md` for the run history.

## 1. Project overview
A portfolio-ready framework covering authentication, inventory, sorting, cart, checkout and navigation, with cross-browser execution, failure artifacts and GitHub Actions CI.

## 2. Application under test
https://www.saucedemo.com/ – a public demo e-commerce site by Sauce Labs.

## 3. Objectives
Maintainable tests, positive/negative/edge cases, full purchase flow, data consistency checks, cross-browser runs, CI reporting, and documented test assets.

## 4. Technologies
Playwright Test, TypeScript (strict), Node.js 18+ (CI: 20), dotenv, GitHub Actions.

## 5. Architecture
Specs → fixtures → page objects → Playwright. Details in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## 6. Folder structure
```
saucedemo-playwright-automation/
├── .github/workflows/playwright.yml
├── config/environment.ts
├── fixtures/test-fixtures.ts
├── pages/            BasePage, LoginPage, InventoryPage, ProductDetailsPage, CartPage,
│                     CheckoutPage, CheckoutOverviewPage, CheckoutCompletePage, NavigationComponent
├── tests/
│   ├── auth/         login.spec.ts, logout.spec.ts
│   ├── inventory/    inventory.spec.ts, product-details.spec.ts, product-sorting.spec.ts
│   ├── cart/         cart.spec.ts
│   ├── checkout/     checkout-validation.spec.ts, checkout-e2e.spec.ts
│   ├── navigation/   navigation.spec.ts
│   ├── users/        user-behaviours.spec.ts
│   └── api/          availability.spec.ts
├── test-data/        users.ts, products.ts, customers.ts, messages.ts
├── utils/            assertions.ts, test-helpers.ts
├── docs/             TEST-PLAN, TEST-CASES, TEST-STRATEGY, BUG-REPORTS, TEST-EXECUTION-REPORT, ARCHITECTURE
├── .env.example  .gitignore  package.json  package-lock.json  playwright.config.ts  tsconfig.json
```
(`tests/users`, `tests/api` and `test-data/customers.ts`/`messages.ts` were added to the requested structure.)

## 7. Features tested
Login (valid/invalid/empty/locked-out, error dismissal), logout and protected pages, inventory, product details, all four sort orders (actual order verified), cart, checkout validation, full purchase flow with totals, side menu, reset app state, refresh/back behaviour, account-specific behaviour.

## 8. Test coverage
82 tests per browser (246 across Chromium, Firefox, WebKit). Case list: [docs/TEST-CASES.md](docs/TEST-CASES.md). Test titles start with the case ID (e.g. `CART-03`).

## 9. Test accounts and credential handling
SauceDemo publishes these usernames on its login page; all share one public password:
`standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`.
The password is read from `SAUCE_PASSWORD` (default is the public demo value). No real credentials, tokens or auth state are stored; `.env` is git-ignored.

## 10. Installation (Windows 11, PowerShell)
Install Node.js LTS from https://nodejs.org, then in the project folder:
```powershell
npm install        # or: npm ci
npx playwright install
```

## 11. Environment configuration
```powershell
copy .env.example .env
```
| Variable | Default | Purpose |
|---|---|---|
| BASE_URL | https://www.saucedemo.com | Site under test |
| SAUCE_PASSWORD | secret_sauce | Shared public demo password |
| HEADED | false | `true` shows the browser window |

## 12. Run all tests
```powershell
npm test
```

## 13. Run individual suites
```powershell
npm run test:auth
npm run test:inventory
npm run test:cart
npm run test:checkout
npm run test:navigation
npm run test:users
npm run test:api
npx playwright test tests/cart/cart.spec.ts          # one file
npx playwright test -g "CART-03"                     # by title
```

## 14. Run specific browsers
```powershell
npm run test:chromium
npm run test:firefox
npm run test:webkit
```
Other modes: `npm run test:headed`, `npm run test:ui`, `npm run test:debug`.

## 15. Open the HTML report
```powershell
npm run report
```

## 16. Debug failed tests
- Failures keep a screenshot, video and trace in `test-results/`.
- Open a trace: `npx playwright show-trace test-results\<test-folder>\trace.zip`.
- Step through a test: `npm run test:debug` or `npx playwright test -g "AUTH-01" --debug`.
- Use `npm run test:ui` for the interactive UI mode.

## 17. GitHub Actions
`.github/workflows/playwright.yml` runs on push (main/master) and pull requests: `npm ci`, typecheck, install browser, run tests for each of Chromium/Firefox/WebKit, then upload the HTML report (and failure artifacts on failure). CI uses 2 retries and 2 workers.

## 18. Known limitations
- One known flaky test (AUTH-12 on WebKit) on slow connections; see `docs/BUG-REPORTS.md` INV-004.
- No public API is exposed; only HTTP availability is checked.
- `problem_user` / `error_user` behaviour is not characterised yet (`USR-04` is `test.fixme`).
- Depends on a third-party public demo site.

## 19. Future improvements
Accessibility checks (axe), visual comparison for `visual_user`, mobile viewport projects, sharded CI, trend reporting.

## 20. Publish to GitHub (username: gamy96)
1. Create an empty repository named `saucedemo-playwright-automation` at https://github.com/new (no README/.gitignore).
2. In the project folder:
```powershell
git init
git add .
git commit -m "Add SauceDemo Playwright automation project"
git branch -M main
git remote add origin https://github.com/gamy96/saucedemo-playwright-automation.git
git push -u origin main
```
3. Open the **Actions** tab to see the workflow run. Do this after your first successful local run.

## Troubleshooting: `page.goto: Timeout exceeded`
On slow connections SauceDemo may take long to fire its `load` event. The project already uses `domcontentloaded`, a 60 s navigation timeout and 2 workers. If it still times out, run one browser with fewer workers: `npx playwright test --project=chromium --workers=1`.
