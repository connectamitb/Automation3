# Manual Setup README

Use this file only if the setup script fails.

## Manual setup steps

1. Open project folder:
cd C:\Users\conne\Music\Automation3

2. Initialize Playwright if package.json does not exist:
npm init playwright@latest

3. Choose:
- TypeScript
- tests folder
- No GitHub Actions
- Install browsers Yes

4. Verify scaffold:
npx playwright test

5. Required AI files:
- AGENTS.md
- CLAUDE.md
- .claude/skills/playwright-pom-automation/SKILL.md
- .agents/skills/playwright-pom-automation/SKILL.md

Stop here. Do not create login or checkout tests during setup.
