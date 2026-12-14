# Test Strategy

## Testing levels
- **UI end-to-end (primary):** browser-driven tests through the real UI.
- **HTTP-level checks:** availability only. SauceDemo is a static front end that exposes no documented public API, so no API behaviour tests were invented (`tests/api/availability.spec.ts`).
- Unit and integration levels do not apply: the application source is not available.

## Test types
Functional, negative, boundary/edge (empty fields), regression, smoke (login + inventory), cross-browser, and data-consistency checks (cart ↔ checkout ↔ totals).

## Browser strategy
Chromium, Firefox and WebKit run in every CI build via a matrix. Local runs can target one browser (`npm run test:chromium`).

## Automation strategy
- Page Object Model with a shared `BasePage` and a `NavigationComponent`.
- Playwright fixtures create page objects and a `loggedInInventory` fixture (UI login).
- Locators in preference order: `getByTestId` (mapped to SauceDemo's `data-test`), `getByRole`, `getByPlaceholder`. No XPath, no fixed sleeps.
- Web-first assertions with auto-waiting; `expect.poll` where values settle asynchronously.
- Parameterised tests for validation, sorting and per-product checks.
- Test IDs in titles (e.g. `AUTH-01`) map to `TEST-CASES.md`.

## Risk-based priorities
| Priority | Areas |
|---|---|
| P1 | Login, add to cart, checkout end-to-end, totals |
| P2 | Sorting, cart management, checkout validation, logout/protected pages |
| P3 | Product details, navigation menu, account-specific behaviour, HTTP checks |

## API testing scope and limitations
No supported public API was identified for the required scenarios, so none are tested beyond HTTP availability.
