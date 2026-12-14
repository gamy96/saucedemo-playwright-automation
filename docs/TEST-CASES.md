# Test Cases

All cases are automated unless noted. Base precondition for modules after AUTH: the user is signed in as `standard_user` (public demo account, password from `SAUCE_PASSWORD`).

## Authentication
| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| AUTH-01 | Successful login | On login page | Enter credentials, click Login | standard_user | Inventory page "Products" shown | P1 |
| AUTH-02 | Invalid username | On login page | Enter bad username + valid password, Login | not_a_user | "Username and password do not match any user in this service" error; stays on login | P1 |
| AUTH-03 | Invalid password | On login page | Valid username + wrong password | standard_user / wrong_password | Same mismatch error | P1 |
| AUTH-04 | Wrong username and password | On login page | Enter both wrong | not_a_user / wrong_password | Same mismatch error | P2 |
| AUTH-05 | Empty username | On login page | Leave username empty, Login | – | "Username is required" | P2 |
| AUTH-06 | Empty password | On login page | Leave password empty, Login | standard_user | "Password is required" | P2 |
| AUTH-07 | Both fields empty | On login page | Click Login | – | "Username is required" | P2 |
| AUTH-08 | Locked-out user | On login page | Login | locked_out_user | "Sorry, this user has been locked out." | P1 |
| AUTH-09 | Dismiss error | Error displayed | Click error close icon | – | Error hidden | P3 |
| AUTH-10 | Each non-locked account can log in | On login page | Login per account | standard, problem, performance_glitch, error, visual | Inventory shown | P2 |
| AUTH-11 | Protected page without login | Not logged in | Open /inventory.html directly | – | Login form shown with "only access … when you are logged in" error; protected content not shown (URL not asserted: browsers differ) | P1 |
| AUTH-12 | Session survives refresh | Logged in | Reload page | standard_user | Still on inventory | P2 |
| AUTH-13 | Password masked | On login page | Inspect password field | – | Input type is password | P3 |
| AUTH-14 | Logout | Logged in | Menu → Logout | – | Login page shown | P1 |
| AUTH-15 | Form empty after logout | Logged in | Logout | – | Username and password empty | P3 |
| AUTH-16 | Protected pages after logout | Logged out | Open /inventory.html, /cart.html, /checkout-step-one.html | – | Login form shown with error; protected content not shown | P1 |

## Inventory and product details
| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| INV-01 | Page title | Logged in | Observe | – | Title "Products" | P2 |
| INV-02 | Products displayed | Logged in | Count and read names | 6 catalogue items | 6 products with expected names | P1 |
| INV-03 | Name, description, price visible | Logged in | Inspect each item | – | Non-empty name/description; price format $N.NN | P2 |
| INV-04 | Prices correct | Logged in | Read prices | catalogue | Prices match expected values | P2 |
| INV-05 | Images load | Logged in | Check image natural width | – | All 6 images load | P3 |
| INV-06 | Add/remove product | Logged in | Add, then remove a product | Backpack | Badge 1 then no badge | P1 |
| INV-07 | Badge count | Logged in | Add 3, remove 1 | Backpack, Bike Light, Onesie | Badge 1→2→3→2 | P1 |
| PDP-01 | Details match listing (per product) | Logged in | Open each product | 6 products | Name, description, price match listing | P2 |
| PDP-02 | Back to products | On details | Click Back to products | Backpack | Inventory shown | P3 |
| PDP-03 | Add/remove on details | On details | Add then remove | Fleece Jacket | Badge 1 then none | P2 |
| PDP-04 | Details image loads | On details | Check image | Bike Light | Image loads | P3 |

## Sorting
| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| SORT-01 | Default order | Logged in | Read names | – | Name A→Z selected and applied | P2 |
| SORT-02 | Name A→Z | Logged in | Select option | – | Names ascending | P2 |
| SORT-03 | Name Z→A | Logged in | Select option | – | Names descending | P2 |
| SORT-04 | Price low→high | Logged in | Select option | – | Prices ascending | P2 |
| SORT-05 | Price high→low | Logged in | Select option | – | Prices descending | P2 |
| SORT-06 | Prices stay with products | Logged in | Sort by each option | – | Each name keeps its price | P2 |

## Cart
| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| CART-01 | Empty cart | Logged in, fresh session | Open cart | – | No items, no badge | P2 |
| CART-02 | One product | Logged in | Add, open cart | Backpack | Name and price correct | P1 |
| CART-03 | Multiple products | Logged in | Add 3, open cart | Backpack, Bike Light, Red T-Shirt | Names, prices, badge correct | P1 |
| CART-04 | Remove one | Items in cart | Remove one | Backpack | Remaining item only, badge 1 | P2 |
| CART-05 | Remove all | Items in cart | Remove all | – | Empty cart, no badge | P2 |
| CART-06 | Continue shopping | Item in cart | Click Continue Shopping | Bike Light | Inventory; badge 1; button shows Remove | P2 |
| CART-07 | Go to checkout | Item in cart | Click Checkout | Backpack | Checkout step one | P1 |
| CART-08 | Consistency across navigation | Logged in | Add 2, visit details, cart, inventory | – | Cart/badge unchanged | P2 |
| CART-09 | Persists on refresh | Item in cart | Reload cart | Backpack | Item still present | P3 |

## Checkout
| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| CHK-01 | Missing first name | On checkout step one | Submit | blank first name | "First Name is required" | P2 |
| CHK-02 | Missing last name | same | Submit | blank last name | "Last Name is required" | P2 |
| CHK-03 | Missing postal code | same | Submit | blank postal code | "Postal Code is required" | P2 |
| CHK-04 | All fields missing | same | Submit | – | "First Name is required" | P3 |
| CHK-05 | Dismiss error | Error shown | Close error | – | Error hidden | P3 |
| CHK-06 | Cancel step one | On step one | Cancel | – | Cart with item intact | P2 |
| CHK-07 | Valid info | On step one | Submit valid data | Gamy Tester 12345 | Overview page | P1 |
| CHK-08 | Cancel on overview | On overview | Cancel | – | Inventory | P2 |
| E2E-01 | Full purchase, one product | Logged in | Add → cart → info → overview → finish → back home | Backpack | Subtotal/tax/total consistent; "Thank you for your order!"; cart empty; inventory shown | P1 |
| E2E-02 | Full purchase, multiple products | Logged in | Same flow | Backpack, Bike Light, Fleece Jacket | Same as above | P1 |
| E2E-03 | Tax consistency | Logged in | Compare displayed tax rate for two baskets | Fleece Jacket; + Backpack | Effective rate consistent within rounding | P3 |

## Navigation
| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| NAV-01 | Side menu | Logged in | Open and close menu | – | 4 links visible, then hidden | P2 |
| NAV-02 | All Items | On cart | Menu → All Items | – | Inventory | P3 |
| NAV-03 | About link | Menu open | Inspect href | – | Points to saucelabs.com (not followed) | P3 |
| NAV-04 | Reset App State | 2 items in cart | Menu → Reset App State | – | Badge cleared | P2 |
| NAV-05 | Cart icon | Logged in | Click cart | – | Cart page | P2 |
| NAV-06 | Browser back | On details | Back | Backpack | Inventory | P3 |
| NAV-07 | Refresh | Item in cart | Reload | Bike Light | Still logged in; badge 1 | P2 |
| NAV-08 | Logout from cart | On cart | Menu → Logout | – | Login page | P3 |

## Account behaviour and HTTP checks
| ID | Scenario | Preconditions | Steps | Test data | Expected result | Priority |
|---|---|---|---|---|---|---|
| USR-01 | Locked-out user | Login page | Login | locked_out_user | Lock-out message | P2 |
| USR-02 | Performance glitch user | Login page | Login | performance_glitch_user | Inventory with 6 items (slow allowed) | P3 |
| USR-03 | Problem user login | Login page | Login | problem_user | Inventory with 6 items | P3 |
| USR-04 | Problem user deep dive | – | **Not automated yet – requires investigation** (`test.fixme`) | problem_user | To be defined after manual exploration | P3 |
| USR-05 | Visual user login | Login page | Login | visual_user | Inventory shown | P3 |
| API-01 | Site availability | – | GET / | – | HTTP 200, HTML | P3 |
| API-02 | Unknown path | – | GET unknown path | – | Status below 500 | P3 |
