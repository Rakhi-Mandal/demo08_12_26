const { defineConfig } = require('@playwright/test');

// The specs heal themselves in place (fixtures/walker_fixture.js). A failing check
// must fail in seconds so the healer can step in, and a test needs room for a heal
// (screenshot + model call), hence the short expect timeout and the long test timeout.
// Set HEAL_ENABLED=false to run the specs as plain Playwright.
module.exports = defineConfig({
  testDir: '.',
  testMatch: '**/*.spec.js',
  // healed/ is the old layout's copies of the specs; ignored if a project still has it.
  testIgnore: ['**/healed/**', '**/fixtures/**', '**/node_modules/**'],
  timeout: 600000,
  expect: {
    timeout: 10000,
  },
  reporter: [
    ['line'],
    ['json', { outputFile: 'test-results/report.json' }],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
    ['./fixtures/allure_html_reporter.js', { resultsDir: 'allure-results', outputFolder: 'allure-report' }],
  ],
  use: {
    actionTimeout: 60000,
    navigationTimeout: 60000,
    headless: process.env.HEADLESS !== 'false',
    screenshot: 'only-on-failure',
    trace: 'on',
    launchOptions: {
      slowMo: 1000,
    },
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', channel: 'chrome' } },
    { name: 'msedge', use: { browserName: 'chromium', channel: 'msedge' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
});
