# Requirements and Risk Assessment

**Application Under Test:** [Practice Software Testing — ToolShop](https://practicesoftwaretesting.com/)  
**API:** https://api.practicesoftwaretesting.com/  
**Assessment:** QA AI Capability Exercise  
**Date:** August 2026

---

## 1. Application Overview

ToolShop is a demo e-commerce web application for practicing software testing. It supports:

- User registration and authentication
- Product browsing and cart management
- Multi-step checkout with billing address and payment selection
- Cash on Delivery (COD) payment
- Invoice generation and viewing under **My Invoices**

The application has a companion REST API documented in Swagger. UI and API share the same backend — making it suitable for layered test coverage (manual, UI automation, API automation).

---

## 2. Acceptance Criteria (Source Requirements)

### AC1 — User Registration & Login

> The user should be able to register with valid details, log in using the registered credentials, and verify their profile information successfully.

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| REQ-01 | User can access the registration form from the homepage | High |
| REQ-02 | User can submit registration with all mandatory fields | High |
| REQ-03 | Successful registration redirects to the login page | High |
| REQ-04 | User can log in with registered email and password | High |
| REQ-05 | Invalid credentials show an error and block login | High |
| REQ-06 | API: user can register via `POST /users/register` | High |
| REQ-07 | API: user can log in via `POST /users/login` and receive a bearer token | High |
| REQ-08 | API: invalid login returns `401 Unauthorized` | Medium |
| REQ-09 | API: weak/short password rejected with `422` | Medium |

### AC2 — End-to-End Purchase Flow

> The user should be able to browse products, add multiple items to the cart (including updating quantity), complete the checkout using Cash on Delivery, and successfully view the generated invoice under My Invoices.  
> **Note:** Press confirm button **twice** to generate invoice.

| Req ID | Requirement | Priority |
|--------|-------------|----------|
| REQ-10 | User can browse and open product detail pages | High |
| REQ-11 | User can add multiple products to the cart | High |
| REQ-12 | Cart displays added products at checkout | High |
| REQ-13 | User can proceed through checkout steps (cart → sign-in → billing → payment) | High |
| REQ-14 | User can complete billing address form | High |
| REQ-15 | User can select Cash on Delivery as payment method | High |
| REQ-16 | User must confirm **twice** — payment step + invoice generation | Critical |
| REQ-17 | Invoice number displayed on order confirmation (`INV-` prefix) | High |
| REQ-18 | Invoice visible under My Invoices in user account | High |
| REQ-19 | API: products retrievable via `GET /products` | High |
| REQ-20 | API: cart created via `POST /carts` | High |
| REQ-21 | API: items added via `POST /carts/{cartId}` | High |
| REQ-22 | API: cart contents verifiable via `GET /carts/{cartId}` | High |
| REQ-23 | API: invoice created via `POST /invoices` with billing payload | Critical |

---

## 3. Requirements Traceability Matrix

| Req ID | Requirement summary | Manual | UI auto | API auto | Status |
|--------|---------------------|--------|---------|----------|--------|
| REQ-01 | Access registration form | TC_MAN_01 | TC_UI_01 | — | Passed |
| REQ-02 | Submit valid registration | TC_MAN_01 | TC_UI_01 | TC_API_01 | Passed |
| REQ-03 | Redirect to login after register | TC_MAN_01 | TC_UI_01 | — | Passed |
| REQ-04 | Login with valid credentials | TC_MAN_02 | TC_UI_01 | TC_API_02 | Passed |
| REQ-05 | Invalid login blocked (UI) | — | — | TC_API_03 | Passed |
| REQ-06 | API register | TC_MAN_06 | — | TC_API_01 | Passed |
| REQ-07 | API login + token | TC_MAN_06 | — | TC_API_02 | Passed |
| REQ-08 | API invalid login 401 | TC_MAN_05 | — | TC_API_03 | Passed |
| REQ-09 | API short password 422 | — | — | TC_API_03b | Passed |
| REQ-10 | Browse products | TC_MAN_03 | TC_UI_02 | TC_API_05 | Passed |
| REQ-11 | Add multiple products to cart | TC_MAN_03 | TC_UI_02 | TC_API_05 | Passed |
| REQ-12 | Cart shows products | TC_MAN_03 | TC_UI_02 | TC_API_05 | Passed |
| REQ-13 | Checkout steps | TC_MAN_04 | TC_UI_03 | — | Passed |
| REQ-14 | Billing address | TC_MAN_04 | TC_UI_03 | — | Passed |
| REQ-15 | Cash on Delivery | TC_MAN_04 | TC_UI_03 | TC_API_06 | Passed |
| REQ-16 | Double confirm for invoice | TC_MAN_04 | TC_UI_03 | — | Passed |
| REQ-17 | Invoice number on confirmation | TC_MAN_04 | TC_UI_03 | TC_API_06 | Passed |
| REQ-18 | Invoice in My Invoices | TC_MAN_04 | TC_UI_03 | — | Passed |
| REQ-19 | API get products | TC_MAN_07 | — | TC_API_05 | Passed |
| REQ-20 | API create cart | TC_MAN_06 | — | TC_API_04 | Passed |
| REQ-21 | API add to cart | TC_MAN_07 | — | TC_API_05 | Passed |
| REQ-22 | API verify cart | TC_MAN_07 | — | TC_API_05 | Passed |
| REQ-23 | API create invoice | TC_MAN_08 | — | TC_API_06 | Passed |

---

## 4. Assumptions and Constraints

| # | Assumption / Constraint |
|---|-------------------------|
| 1 | Application is a **public demo environment** — shared database may reset; test data must be dynamic |
| 2 | Assessment limits automation to **5–8 tests per tier** — not all edge cases automated |
| 3 | Checkout requires **double confirm** — documented in assignment and validated manually |
| 4 | API invoice payload uses assignment example values (`billing_country: "TG"`, `1234AA`) |
| 5 | UI tests run on **Chromium**; API tests use Playwright `request` (no browser) |
| 6 | Seeded demo accounts can become locked — fresh user registration preferred over static credentials |
| 7 | Product IDs change after DB reset — must be fetched at runtime, never hardcoded |

---

## 5. Out of Scope (This Assessment)

| Item | Reason |
|------|--------|
| Profile page field-by-field verification | Login success used as proxy; covered manually |
| Product search and filter UI | Descoped to stay within test count limit |
| Dedicated quantity-update UI test | Implicitly covered in cart flow |
| Payment methods other than Cash on Delivery | Assignment specifies COD only |
| Admin/reporting API endpoints | Out of AC1/AC2 scope |
| Performance, load, and security penetration testing | Non-functional scope excluded |
| Cross-browser UI testing (Firefox, Safari) | Chromium sufficient for assessment |

---

## 6. Risk Assessment

### Risk Rating Key

| Level | Impact | Likelihood | Action |
|-------|--------|------------|--------|
| **Critical** | Blocks core business flow | Medium–High | Must test in regression |
| **High** | Major feature broken | Medium | Test in smoke or regression |
| **Medium** | Degraded experience | Low–Medium | Test if capacity allows |
| **Low** | Minor/cosmetic | Low | Manual or deferred |

---

### 6.1 Critical Risks

| Risk ID | Area | Risk description | Impact | Mitigation | Test coverage |
|---------|------|------------------|--------|------------|---------------|
| R-01 | Checkout | Missing second Confirm click — invoice not generated | Order appears paid but no invoice | `Checkout.js`: `selectPaymentMethod()` + `confirmOrder()`; documented in README | TC_UI_03 |
| R-02 | Checkout / API | Billing address mismatch causes invoice `422` | Checkout completes visually but invoice API rejects | Only fill country/postcode/house number; don't overwrite autofill | TC_UI_03, TC_API_06 |
| R-03 | API Invoice | Wrong `cart_id` or missing bearer token on `POST /invoices` | Invoice creation fails silently or with 401/422 | Dynamic `cart_id` from `POST /carts`; `authHeaders(token)` on all protected calls | TC_API_06 |

---

### 6.2 High Risks

| Risk ID | Area | Risk description | Impact | Mitigation | Test coverage |
|---------|------|------------------|--------|------------|---------------|
| R-04 | Authentication | Stale/locked demo account credentials | UI cart/checkout tests fail on login | `uiAuth.js` — register fresh user via API before UI login | TC_UI_02, TC_UI_03 |
| R-05 | Authentication | Invalid credentials accepted | Security gap | API returns `401` on wrong password | TC_API_03 |
| R-06 | Authentication | Weak password accepted on register | Data integrity / policy bypass | API returns `422` on short password | TC_API_03b |
| R-07 | Authentication | Bearer token missing on protected endpoints | 401 on cart/invoice calls | `authHeaders(token)` in all `CartApi` / `InvoiceApi` methods | TC_API_04–06 |
| R-08 | Cart | Hardcoded product ID after DB reset | Add-to-cart fails with 404 | `getFirstProductId()` fetches from `GET /products` at runtime | TC_API_05, TC_UI_02 |
| R-09 | Cart | Cart contents don't match added items | Wrong order/invoicing | Assert `cart_items` length, `product_id`, `quantity` in API; UI cart table check | TC_API_05, TC_UI_02 |

---

### 6.3 Medium Risks

| Risk ID | Area | Risk description | Impact | Mitigation | Test coverage |
|---------|------|------------------|--------|------------|---------------|
| R-10 | Registration | Duplicate email on repeated test runs | Registration fails with 409/422 | Faker-generated unique emails per run | TC_UI_01, TC_API_01 |
| R-11 | Registration | Password in known breach list | API returns 422 data-leak error | Dynamic strong password `TtnApi${Date.now()}!@#Xz` | TC_API_01 |
| R-12 | Test data | Invalid email format accepted by API | Negative test gives false confidence | Documented: `invalidEmail` in JSON for manual reference only; `shortPassword` used for automated negative | TC_API_03b |
| R-13 | Environment | Shared demo DB reset between runs | Intermittent failures on static data | No hardcoded IDs or credentials; dynamic data strategy | All tests |

---

### 6.4 Low Risks

| Risk ID | Area | Risk description | Impact | Mitigation |
|---------|------|------------------|--------|------------|
| R-14 | Navigation | Broken homepage links | User cannot reach products | Manual spot-check; not automated |
| R-15 | UI layout | Product card rendering | Cosmetic | Visual check during manual runs |
| R-16 | API docs | Swagger out of sync with live API | Wrong endpoint in tests | Validated endpoints against live calls during automation |

---

## 7. Risk-to-Test Strategy

| Test tier | Purpose | When to run | Tests |
|-----------|---------|-------------|-------|
| **Smoke** | Fast confidence on critical happy paths | Every commit / PR | 5 tests (2 UI + 3 API) |
| **Regression** | Full flows + negative cases + highest-risk areas | Nightly / pre-submission | 5 tests (1 UI + 4 API) |
| **Manual** | Scenarios not automated; exploratory | Before release / submission | 8 cases in `FunctionalTestCase.csv` |

### Smoke tests address risks:
`R-04` (fresh registration), `R-08` (dynamic products), `R-07` (token/cart creation)

### Regression tests address risks:
`R-01`, `R-02`, `R-03` (checkout/invoice), `R-05`, `R-06` (auth negatives), `R-09` (cart verify)

---

## 8. State Transition — Order Lifecycle (API)

```
[Guest] → register → [Registered]
[Registered] → login → [Authenticated] (bearer token)
[Authenticated] → POST /carts → [Cart Created]
[Cart Created] → POST /carts/{id} → [Cart Has Items]
[Cart Has Items] → POST /invoices → [Invoice Generated] (INV-XXXX)
```

| Transition | Valid | Invalid | Test |
|------------|-------|---------|------|
| Register | 201 | 422 (weak password) | TC_API_01, TC_API_03b |
| Login | 200 + token | 401 (wrong password) | TC_API_02, TC_API_03 |
| Create cart | 201 + cartId | 401 (no token) | TC_API_04 |
| Add item | 200 | 404 (bad product/cart ID) | TC_API_05 |
| Create invoice | 201 + INV- number | 422 (bad billing/cart) | TC_API_06, TC_UI_03 |

---

## 9. Summary

| Metric | Count |
|--------|-------|
| Requirements identified | 23 |
| Critical risks | 3 |
| High risks | 6 |
| Medium risks | 4 |
| Low risks | 3 |
| Automated tests | 10 (all Passed) |
| Manual test cases | 8 (all Passed) |
| Requirements with test coverage | 23 / 23 |

All critical and high risks identified in this assessment are covered by at least one automated or manual test. The highest-risk area — **checkout with double-confirm and invoice generation** — is covered by both UI (`TC_UI_03`) and API (`TC_API_06`) regression tests.

---

*Related documents:* `FunctionalTestCase.csv` · `project-info.md` · `readme.md` · `ai-prompts/requirements-and-planning.md`
