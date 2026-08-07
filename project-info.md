# Project Info

**Primary AI Tool(s) Used:** Cursor AI  
**Application Under Test:** Practice Software Testing Toolshop — Checkout & Application Flow  
**Assessment Start Date:** 3rd August 2026  
**Submission Date:** 5th August 2026

---

## Project Summary

End-to-end QA coverage for the ToolShop e-commerce application covering user registration/login, cart management, Cash on Delivery checkout with double-confirm invoice generation (UI), and the full API lifecycle from register through invoice creation. Automation is built with Playwright using the Prism Page Object Model pattern, with 10 automated tests (3 UI + 7 API) and 8 manual test cases, all traceable to AC1 and AC2 from the assessment document.

---

## Tools Used

| Category | Tool |
|----------|------|
| AI assistant | Cursor AI (Auto / Composer 2.5 for planning & docs; Sonnet for automation code) |
| UI automation | Playwright (JavaScript), Chromium |
| API automation | Playwright `request` fixture |
| Framework pattern | Prism POM — `Pages/` (UI) + `api/` (REST clients) + `ApiManager` / `PomManager` |
| Test data | `@faker-js/faker`, JSON files, helper builders |
| Reporting | Playwright HTML reporter |
| Version control | Git + GitHub |

| System Under Test | URL |
|-------------------|-----|
| UI | https://practicesoftwaretesting.com/ |
| API | https://api.practicesoftwaretesting.com/ |
| API documentation | https://api.practicesoftwaretesting.com/api/documentation |

---

## 1. How Context Was Provided to AI

Context was shared in **focused, single-task Cursor chats** (Caveman approach — one objective per session) rather than one long thread. This reduced token usage and made prompt history easier to capture in `ai-prompts/`.

**Context shared with AI:**

- QA assessment document with AC1 (registration/login) and AC2 (cart/checkout/invoice)
- Application URLs (UI + API + Swagger)
- Critical flow note: **press Confirm twice** to generate invoice
- Existing code structure (`Pages/`, `PomManager.js`) when extending UI automation
- Playwright error output, API response bodies, and HTTP status codes when debugging
- Assignment invoice payload example (`billing_country: "TG"`, `1234AA`, cash-on-delivery)
- Assessment constraints: 5–8 tests per tier, `@Smoke` / `@Regression` tags, Prism structure

**Context delivery methods:**

| Method | When used |
|--------|-----------|
| Pasting acceptance criteria directly | Requirements and planning phase |
| Sharing file paths / `@` file references | Automation and refactoring |
| Pasting test failure logs and API `422` response bodies | Debugging billing and auth issues |
| Referencing Swagger endpoint names | API test design |
| Summarising prior chat into `ai-prompts/*.md` | End of each phase before starting a fresh chat |

---

## 2. How AI Was Used for Requirements Analysis

**Prompt approach:** Asked Cursor to act as a Senior SDET and analyse AC1/AC2 against the live ToolShop application.

**What AI produced:**

- Breakdown of testable scenarios for registration, login, cart, checkout, and invoice
- Flagging of the double-confirm checkout requirement as a critical flow detail
- API endpoint mapping from Swagger (`POST /users/register`, `POST /users/login`, `POST /carts`, `POST /invoices`, etc.)
- Risk analysis ranking checkout and authentication as highest regression risk

**How output was validated:**

- Manually traced checkout on practicesoftwaretesting.com to confirm double-confirm behaviour
- Verified API endpoints against Swagger and live `curl`/Playwright `request` calls
- Scoped AI's broad scenario list down to 10 automated tests within the assessment limit
- Documented descoped items (profile page, product search) in `FunctionalTestCase.csv` as manual cases

*Full prompt history: `ai-prompts/requirements-and-planning.md`*

---

## 3. How AI Was Used for Test Planning and Strategy

**Strategy decided with AI assistance:**

| Tier | Smoke (happy path, fast) | Regression (full flow + negatives) |
|------|--------------------------|-------------------------------------|
| **UI** | Registration + login (`TC_UI_01`), add to cart (`TC_UI_02`) | Full COD checkout + invoice (`TC_UI_03`) |
| **API** | Register (`TC_API_01`), login/token (`TC_API_02`), create cart (`TC_API_04`) | Invalid login (`TC_API_03`), short password (`TC_API_03b`), cart verify (`TC_API_05`), E2E invoice (`TC_API_06`) |
| **Manual** | 4 core functional cases | 4 extended/negative cases |

**Key planning decisions (human + AI):**

- UI and API tiers test the **same ACs** at different layers — not duplicate effort
- Smoke suite runnable in under 2 minutes for quick feedback
- Regression suite covers the highest-risk flows identified in risk analysis
- Dynamic test data (faker) over static credentials to survive repeated runs on shared demo DB
- Separate `cursor/test-data-faker-alignment` branch for test-data enhancements, keeping `main` stable

---

## 4. How AI Was Used for Manual Test Case Design

AI generated draft rows for `FunctionalTestCase.csv` covering:

- Positive registration, login, cart, and checkout flows
- Negative API login (401) and password policy (422)
- Traceability columns linking manual IDs (`TC_MAN_01`–`TC_MAN_08`) to automation IDs (`TC_UI_*`, `TC_API_*`)

**Validation applied:**

- Removed duplicate scenarios already covered by automation
- Confirmed test steps match actual UI flow (including double confirm)
- Set all manual case statuses to `Passed` after execution verification

*Full prompt history: `ai-prompts/test-design.md`*

---

## 5. How AI Was Used for Automation Design

**UI automation (Prism POM):**

| Component | Purpose |
|-----------|---------|
| `Pages/LoginPage.js` | Login, navigation, error handling |
| `Pages/UserRegestration.js` | Registration form |
| `Pages/Cart.js` | Add products, verify cart |
| `Pages/Checkout.js` | Billing, payment, double-confirm, invoice |
| `Pages/OrderHistory.js` | My Invoices verification |
| `Pages/PomManager.js` | Central access to all page objects |

**API automation (Prism API clients):**

| Component | Purpose |
|-----------|---------|
| `api/AuthApi.js` | Register, login, `authHeaders()` |
| `api/CartApi.js` | Create cart, add item, get cart |
| `api/InvoiceApi.js` | Create invoice |
| `api/productApi.js` | Get products, `getFirstProductId()` |
| `api/ApiManager.js` | Central access to all API clients |

**Test data layer:**

- `tests/test-data/registerData.json` — valid, invalid, short-password variants
- `tests/test-data/checkoutData.json` — assignment billing payload
- `tests/helpers/apiTestData.js` — `buildRegisterPayload()`, `createInvoiceBody()`
- `tests/helpers/uiTestData.js` — `buildUiRegisterData()` with faker
- `tests/helpers/uiAuth.js` — fresh API user for UI cart/checkout tests

**Model selection strategy:**

- **Auto / Composer 2.5** — requirements, CSV, README, `ai-prompts` docs
- **Sonnet** — Page objects, API clients, spec files, debugging complex failures

*Full prompt history: `ai-prompts/automation-and-debugging.md`*

---

## 6. How AI-Generated Output Was Validated and Refined

AI output was **never used without review**. Key refinements made after AI suggestions:

| AI suggestion | Issue found | Fix applied |
|---------------|-------------|-------------|
| `POST /carts/{id}/products` for add item | Wrong endpoint | Corrected to `POST /carts/{cartId}` with `{ product_id, quantity }` |
| Fill all billing fields manually | Caused invoice `422` | Only fill country, postcode, house number; let autofill handle street/city/state |
| `authHeader()` in InvoiceApi | Typo — method doesn't exist | Fixed to `authHeaders()` from `AuthApi` |
| `cartApi` class name (lowercase) | Import mismatch in `ApiManager` | Renamed to `CartApi` |
| `expect(request.status())` in login test | Wrong object | Changed to `expect(response.status())` |
| ES `import` for faker | Project uses CommonJS | Changed to `require('@faker-js/faker/locale/en')` |
| Hardcoded `TEST_USER` credentials | Stale on shared demo DB | Replaced with `uiAuth.js` + faker dynamic users |
| 14+ test scenarios | Exceeds 5–8 limit | Scoped to 10 automated tests with clear smoke/regression split |

Every automated test was run locally and confirmed **Passed** before submission.

---

## 7. How AI Was Used for Test Data Generation

| Data need | AI-assisted solution | File |
|-----------|---------------------|------|
| Valid API registration payload | JSON + faker email | `registerData.json`, `apiTestData.js` |
| Valid UI registration fields | Separate `validUserUi` in JSON | `registerData.json`, `uiTestData.js` |
| Invoice billing body | Assignment doc values in JSON | `checkoutData.json`, `createInvoiceBody()` |
| Negative short password | `"abc"` in JSON | `buildShortPasswordPayload()` → `TC_API_03b` |
| Dynamic email per run | `@faker-js/faker` | `faker.internet.email().toLowerCase()` |

*Full prompt history: `ai-prompts/test-data.md`*

---

## 8. How AI Was Used for Debugging

| Failure | AI debugging approach | Resolution |
|---------|----------------------|------------|
| Invoice API `422` — billing country mismatch | Shared response body with AI; analysed postal-code autofill behaviour | Updated `fillBillingAddress()` to not overwrite autofilled fields |
| `CartApi is not a constructor` | Shared `ApiManager.js` import and export with AI | Fixed class/export naming |
| Login fails — stale credentials | Identified shared demo DB issue with AI | Created `uiAuth.js` for per-run user registration |
| `getCart` 404 | Compared URL in `CartApi.js` with Swagger | Fixed `/cart/` → `/carts/` |
| API register `422` on password | Shared response: "appeared in a data leak" | Switched to `TtnApi${Date.now()}!@#Xz` dynamic password |

Debugging workflow: run test → copy error/log → paste into focused Cursor chat → review AI suggestion → apply fix → re-run → document in `ai-prompts/automation-and-debugging.md`.

---

## 9. What Information Was NOT Shared with AI

The following was intentionally **not** shared with AI tools:

| Not shared | Reason |
|------------|--------|
| Personal passwords or real email accounts | Security — only demo/test data used |
| API keys, tokens, or secrets | No secrets exist for this public demo app; rule applied as practice |
| Internal company credentials or VPN details | Not relevant to this public SUT exercise |
| GitHub personal access tokens | Never pasted into prompts |
| Customer or production data | SUT is a public practice application only |
| Cursor API keys / billing information | Not relevant to test design |
| Unrelated project code or client information | Kept prompts scoped to ToolShop assessment only |

**Principle applied:** share only the minimum context needed for the current task — SUT URLs, AC text, error logs, and relevant file snippets. Never paste full `.env` files or credential stores.

---

## 10. How This Workflow Would Be Reused on a Real Project

| Phase | Action | AI role |
|-------|--------|---------|
| 1. Requirements | Paste ACs / user stories into focused chat | Extract scenarios, flag risks |
| 2. Planning | Define smoke vs regression scope | Suggest tier split, prioritise by risk |
| 3. Manual design | Generate CSV draft | Human reviews and trims coverage |
| 4. Test data | Generate JSON/fixtures with faker | Human validates against API schema |
| 5. Automation | Build POM + API clients per layer | AI codes; human reviews locators and assertions |
| 6. Execution | Run `npm test`, `npm run test:smoke` | — |
| 7. Debug | Paste failure logs into fresh chat | AI suggests fix; human validates |
| 8. Document | Summarise chats into `ai-prompts/` | AI drafts README; human verifies accuracy |
| 9. Submit | Push iterative commits to public repo | — |

This iterative, phase-by-phase approach with documented prompt history is repeatable on any web or API project and scales with team size by sharing `ai-prompts/` as a living knowledge base.

---

## Test Coverage at a Glance

| Layer | Smoke | Regression | Total |
|-------|-------|------------|-------|
| UI | 2 | 1 | 3 |
| API | 3 | 4 | 7 |
| Manual (CSV) | 4 | 4 | 8 |
| **Automation total** | **5** | **5** | **10** |

**Run commands:** `npm test` · `npm run test:smoke` · `npm run test:regression` · `npm run test:ui` · `npm run test:api`

**Reports:** `PrismStructure/execution-reports/playwright-report/`  
**Final run evidence (10/10 passed):** `PrismStructure/execution-reports/final-run-evidence/`  
**Prompt history:** `ai-prompts/` (requirements, test-design, test-data, automation-and-debugging, documentation-and-summary)
