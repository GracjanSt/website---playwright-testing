Simple portfolio regression tests
=================================

Website: https://gracjanst.github.io/website-portfolio/index.html

First-time setup:
  npm ci
  npx playwright install chromium
  npm test

Useful commands:
  npm run test:headed       - run tests in a visible Chromium window
  npm run test:ui           - open the Playwright UI to select and inspect tests
  npm run report           - open the latest HTML report
  npm run typecheck        - check TypeScript types
  npx playwright test tests/contact.spec.ts --project=chromium

Other browsers:
  npx playwright install
  npm run test:all          - Chromium, Firefox and WebKit

Scope: 35 tests per browser
  home.spec.ts             - home page, links and Tester's view
  navigation.spec.ts       - navigation menu, subpages and the active link
  contact.spec.ts          - validation, failure, mocked success and duplicate submission
  mobile.spec.ts           - menu at a width of 390 px, Escape and navigation
  playground.spec.ts       - challenge controls, hints, reset and all three reports
  projects.spec.ts         - three local projects
  not-found.spec.ts        - missing page, Easter egg and five legacy redirects

Page Object Model (POM) basics:
  pages/ContactPage.ts is the only page object. It stores the email field,
  message field and send button reused in all seven contact tests.
  new ContactPage(page) creates a page object for the current browser page.
  await contact.open() blocks real submissions and opens the contact page.
  await contact.emailInput.fill('tester@example.com') fills the email field.
  await contact.sendButton.click() submits the form.
  Error and confirmation locators stay directly in the contact tests.
  All other tests use local const locators instead of a page object, keeping
  selectors, actions and assertions together for easier reading.
  expect(...) stays in the tests: this is where we describe the expected result.
  Most suites use beforeEach to open the website. The 404 tests navigate directly.
  Each test gets a separate page and does not depend on the previous test.

Test names and locators are in English, just like the text on the website.
There are no custom fixtures, inheritance or fixed delays.
CSS IDs are used where they make it easier to locate a message or output.
Examples of different locators in home.spec.ts and mobile.spec.ts:
  getByRole() - an element's role and accessible name, e.g. the Home link.
  getByText() - an element's text; exact: true requires a full match.
  getByLabel() - a label or aria-label, here the Tester's notes panel.
  locator('#site-nav') - a CSS selector targeting an ID.
  locator('h1') and locator('a') - CSS selectors targeting HTML tags.
  locator('a[href="..."]') - a CSS selector targeting a link attribute.
  navigation.getByText(...) searches only within the navigation menu.
This variety is intentional for learning. In everyday use, prefer getByRole()
and labels rather than switching methods just for variety.
useInnerText: true checks the visible heading text, including line breaks.
Projects open in a new tab. page.waitForEvent('popup') starts waiting
before the click, and await newTabPromise retrieves the new tab's page object.

Contact form safety:
  ContactPage.open() blocks requests to Formspree using page.route().
  route.abort() simulates a network failure. No messages are sent.
  The failure test checks the error message, draft preservation and absence
  of a confirmation.
  The success and duplicate submission tests use route.fulfill() instead.
  The duplicate submission test holds the first response until a second
  submit event has been dispatched, then checks that only one POST was made.

Find the bug contains three deliberate defects. The tests reproduce and
report the incorrect total, missing email validation and broken remove action.
Hints alone must not increase the score.

The 404 tests use GitHub Pages' custom error page. Legacy URLs must redirect
to the current subpages without losing the query string or fragment.

Before committing to Git:
  Include tests, pages, configuration, package.json, package-lock.json
  and this file. node_modules and reports are already excluded by .gitignore.
