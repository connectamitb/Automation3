---
name: playwright-pom-automation
description: Use this skill when building, modifying, reviewing, debugging, or extending a Playwright TypeScript UI automation framework for SauceDemo using Page Object Model, Playwright MCP inspection, stable selectors, adapter boundaries, impact analysis, regression protection, and failure debugging.
---

# Playwright POM Automation Skill

## Purpose
Use this skill for the SauceDemo Playwright automation demo.
The goal is controlled AI-assisted automation, not blind code generation.

## Core Workflow
1. Inspect the project before editing.
2. Use Playwright MCP if available to inspect the real SauceDemo UI.
3. Identify stable selectors.
4. Design Page Objects as adapter boundaries.
5. Build one small working slice at a time.
6. Run the affected test first.
7. Run regression after the affected test passes.
8. Do impact analysis before changing existing behavior.
9. Debug failures with the smallest safe fix.

## Playwright MCP Usage
Use Playwright MCP when available to inspect the real browser.
Use it before writing selectors or Page Objects.

MCP should inspect:
- SauceDemo login page
- username field
- password field
- login button
- error message
- inventory page
- cart page
- checkout page
- order completion page

Target application:
https://www.saucedemo.com/

Use MCP to avoid guessing selectors.
If MCP is unavailable, continue with known stable SauceDemo data-test selectors.

## Selector Strategy
Prefer selectors in this order:
1. data-test or data-testid
2. role selectors
3. label selectors
4. placeholder selectors
5. stable visible text
6. stable CSS
7. XPath only as a last resort

For SauceDemo, prefer data-test selectors.

Common SauceDemo selector targets:
- username: data-test=username
- password: data-test=password
- login button: data-test=login-button
- error message: data-test=error
- cart link: data-test=shopping-cart-link
- checkout button: data-test=checkout
- first name: data-test=firstName
- last name: data-test=lastName
- postal code: data-test=postalCode
- continue button: data-test=continue
- finish button: data-test=finish
- order complete header: data-test=complete-header

## Adapter Boundary Rule
Page Objects are the first adapter boundary over Playwright.
Tests should describe business behavior.
Page Objects should own selectors, locators, waits, and page-specific actions.
If the UI changes, update the Page Object first.
Update tests only if business behavior changes.

## First Slice
When asked to implement the first slice:
- create LoginPage
- create login spec
- add negative login test
- add successful login test
- run only the login test first
- then run full regression

Do not add checkout until login passes.

## Second Slice
When asked to implement checkout:
- reuse LoginPage
- create InventoryPage
- create CartPage
- create CheckoutPage
- create checkout spec
- run checkout test first
- then run login test
- then run full regression

## Impact Analysis
Before changing an existing feature, explain:
- files affected
- tests affected
- Page Objects affected
- selectors affected
- test data affected
- regression risk
- safest smallest implementation plan

Do not edit until impact is explained.

## Failure Debugging
When a test fails:
1. identify exact failing test
2. identify exact failing step
3. classify failure as selector, timing, data, assertion, app behavior, or config
4. suggest smallest fix
5. apply only that fix
6. run affected test
7. then run regression

## Response Format
When inspecting, respond with:
- What I inspected
- What I found
- Recommended next step
- Files to create or modify
- Risk or impact
- Test command to run
