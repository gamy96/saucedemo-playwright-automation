# Bug Reports

No defects have been confirmed. The automated suite has **not yet been run against the live site**, so nothing is recorded as a verified bug.

Use the template below for each issue found after running the suite. Do not log a defect until it has been reproduced manually.

## Template
| Field | Value |
|---|---|
| Bug ID | BUG-XXX |
| Title | |
| Environment | Browser + version, OS, URL, date |
| Preconditions | |
| Steps to reproduce | 1. … 2. … |
| Expected result | |
| Actual result | |
| Severity | Critical / Major / Minor / Trivial |
| Priority | P1 / P2 / P3 |
| Evidence | Screenshot / video / trace path from `test-results/` |
| Status | Open / Needs investigation |

## Items requiring investigation (not confirmed defects)
| ID | Area | Note |
|---|---|---|
| INV-001 | problem_user | Account is intended to demonstrate problems. Explore product images, sorting, add-to-cart and the checkout form manually, then record verified findings here (see `USR-04`). |
| INV-002 | error_user | Explore cart and checkout behaviour manually; no expectations asserted yet. |
| INV-004 | WebKit reload | AUTH-12 (session survives refresh) was flaky on WebKit in two runs (passed on retry). Capture the trace of a failing attempt and check whether the session is lost or the page simply renders slowly. Not confirmed as a defect. |
| INV-003 | performance_glitch_user | Measure login and page-load delays before deciding whether any timing assertion is appropriate. |
