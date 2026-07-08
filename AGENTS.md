# Repository Guidelines

## Project Purpose
This repository is for practicing a 30-minute AI-assisted QA automation interview.
Keep changes focused on practical test automation work, not framework redesign.

## Current State
This is a newly scaffolded Playwright TypeScript project.
SauceDemo-specific page objects and tests may not exist yet.
Do not assume files exist before inspecting the repository.

## Project Structure
- tests/ should hold scenario-focused Playwright specs.
- pages/ or page-objects/ should contain Page Object Model classes and selectors.
- test-data/ should store reusable fixtures and input data.
- Keep selectors inside page classes, not in test files.

## Commands
- npx playwright test runs the current Playwright suite.
- npx playwright show-report opens the latest HTML report.
- Do not run a specific spec file unless that file exists.

## Agent Rules
- Inspect the project before modifying files.
- Do not blindly rewrite generated Playwright config.
- Do not assume files exist.
- Use Page Object Model for UI automation.
- Page Objects are the adapter boundary between tests and UI selectors.
- Tests should describe business behavior, not selector details.
- Prefer stable SauceDemo data-test selectors.
- Build in small working slices.
- Run affected tests after changes.
- Run regression after affected tests pass.
- Before changing existing behavior, perform impact analysis.
- If a test fails, debug the smallest failing area first.
- Use the playwright-pom-automation skill for detailed workflow.
