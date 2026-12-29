# QA portfolio | Playwright regression tests

[![Playwright Tests](https://github.com/GracjanSt/website---playwright-testing/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/GracjanSt/website---playwright-testing/actions/workflows/playwright.yml)

35 browser tests written in TypeScript for my [live QA portfolio](https://gracjanst.github.io/website-portfolio/). They run against the deployed site on GitHub Pages, so you need internet access but no local web server.

[Website source](https://github.com/GracjanSt/website-portfolio) · [Contact form tests](./tests/contact.spec.ts) · [Try the QA challenge](https://gracjanst.github.io/website-portfolio/#qa-lab)

## Two scenarios worth reviewing

**Can a second submission send a duplicate message?** The [contact tests](./tests/contact.spec.ts) hold the first response open, check that the button is disabled, then dispatch another submit event directly on the form. The test releases the response and checks that only one POST was intercepted. This checks the client-side guard, not server-side deduplication.

**Does the challenge reward investigation rather than hints?** The [playground tests](./tests/playground.spec.ts) verify that revealing hints alone earns no credit. They reproduce and report three deliberate defects: an incorrect total, an order accepted without an email address and a broken remove action. The tests expect these defects because they are part of the exercise.

## When the tests run

The [Playwright workflow](./.github/workflows/playwright.yml) checks the live site in Chromium, Firefox and WebKit. Each run covers 35 scenarios per engine (105 executions before retries).

| Change | What happens |
| --- | --- |
| A push to `main` or a pull request targeting `main` in this repository | GitHub Actions runs the proposed tests against the published site. |
| A push to `main` in the [portfolio repository](https://github.com/GracjanSt/website-portfolio) | The [deployment trigger](https://github.com/GracjanSt/website-portfolio/blob/main/.github/workflows/trigger-playwright.yml) waits for GitHub Pages to publish that commit, then starts this workflow on `main`. |
| A manual check | Open [Playwright Tests](https://github.com/GracjanSt/website---playwright-testing/actions/workflows/playwright.yml) and select **Run workflow**. |

The deployment trigger confirms that the run was requested, not that the tests passed. Check the result here. Both manual and post-deployment runs appear as `workflow_dispatch`.

## Run locally

From the repository root, with Node.js (CI uses version 24) and npm installed:

```sh
npm ci
npx playwright install chromium
npm test
```

For Chromium, Firefox and WebKit, install all three engines first:

```sh
npx playwright install
npm run test:all
```

The mobile checks use a 390 px viewport, not a physical device.

## Coverage

| Suite | Tests | What it checks |
| --- | ---: | --- |
| [Contact](./tests/contact.spec.ts) | 7 | Required fields, invalid email, whitespace, draft recovery, confirmation, focus and duplicate submission |
| [Home](./tests/home.spec.ts) | 6 | Main content, calls to action, GitHub link and Tester's view |
| [Navigation](./tests/navigation.spec.ts) | 6 | Subpage destinations, active links and return to the home page |
| [Mobile](./tests/mobile.spec.ts) | 3 | Menu controls, Escape, focus restoration and navigation |
| [QA playground](./tests/playground.spec.ts) | 3 | Challenge controls, hints, reset and completion |
| [Projects](./tests/projects.spec.ts) | 3 | Each demo opens in a new tab with the expected URL and heading |
| [404 and redirects](./tests/not-found.spec.ts) | 7 | Missing pages, the Easter egg and five legacy URLs with query strings and fragments |

## Test design

- **No real messages.** [ContactPage](./pages/ContactPage.ts) intercepts Formspree requests before navigation. Tests abort requests to simulate network failure or return a mocked success response. They do not verify email delivery.
- **Shared locators where they help.** The contact page object holds the fields and button reused across seven tests. Assertions stay in the specs so each scenario shows its expected outcome.
- **Independent tests.** Each test gets a fresh browser context. Tests use Playwright assertions and browser events rather than fixed delays. For example, project tests start listening for a popup before clicking the link.

## Investigate a failure

**In GitHub Actions:** Open the [workflow run](https://github.com/GracjanSt/website---playwright-testing/actions/workflows/playwright.yml) and check which step failed. CI runs the TypeScript check before the browser tests. If a report was generated, download `playwright-report` under **Artifacts** and extract it. Reports are retained for 14 days. CI uses one worker and retries failed tests up to twice.

**Locally:**

Open the latest HTML report with `npm run report`. To record a trace on the first attempt, rerun the affected suite with tracing enabled:

```sh
npx playwright test tests/contact.spec.ts --project=chromium --trace on
npm run report
```

Open the test in the report and inspect the trace for the failing action, DOM state and network activity. The [default configuration](./playwright.config.ts) records traces on the first retry; local runs have no retries by default.

| Command | Purpose |
| --- | --- |
| `npm run test:headed` | Watch the Chromium run in a browser window |
| `npm run test:ui` | Select and debug tests in Playwright UI |
| `npm run typecheck` | Check TypeScript without running the browsers |
