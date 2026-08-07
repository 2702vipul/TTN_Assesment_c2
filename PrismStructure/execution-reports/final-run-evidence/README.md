# Final Test Run Evidence

**Date:** 4 August 2026  
**Time:** ~20:09:52 – 20:10:29 (~37s)  
**Result:** **10 / 10 passed (100%)**  
**Environment:** Practice Software Testing (public demo) — Chromium UI + Playwright `request` API

---

## Summary

| Layer | Tests | Result |
|-------|-------|--------|
| API | 7 | All passed |
| UI (Chromium) | 3 | All passed |
| **Total** | **10** | **100%** |

---

## Evidence Screenshots

### Overview (Allure)

![Allure overview — 10 passed](./allure-overview-10-passed.png)

### Suites breakdown (Allure)

![Allure suites — api + chromium](./allure-suites-10-passed.png)

---

## Tests Executed

### API (`@Smoke` / `@Regression`)

| ID | Test | Tag |
|----|------|-----|
| TC_API_01 | Register new user with valid payload | @Smoke |
| TC_API_02 | Login and receive bearer token | @Smoke |
| TC_API_03 | Login with invalid password | @Regression |
| TC_API_03b | Register with short password returns 422 | @Regression |
| TC_API_04 | Create empty cart | @Smoke |
| TC_API_05 | Add product and verify cart contents | @Regression |
| TC_API_06 | End-to-end register to invoice | @Regression |

### UI — Chromium

| ID | Test | Tag |
|----|------|-----|
| TC_UI_01 | User Registration and Login | @Smoke |
| TC_UI_02 | Add products to cart | @Smoke |
| TC_UI_03 | End-to-end checkout and invoice | @Regression |

---

## Related artifacts

| Artifact | Path |
|----------|------|
| Playwright HTML report | Regenerate locally: `npm test` then `npm run report` |
| Manual cases | `../../../FunctionalTestCase.csv` |

**Command used:** `npm test`

> Generated reports (`allure-report/`, `playwright-report/`, `screenshots/`) are excluded from the repo to keep the submission size small. Run tests locally to reproduce them.
