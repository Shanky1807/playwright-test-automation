# playwright-test-automation
A framework for Playwright test automation

## Run tests

Install dependencies and the Chromium browser, then run the suite:

```powershell
npm ci
npx playwright install chromium
npm test
```

The authenticated client and API tests are skipped unless `TEST_USER_EMAIL` and
`TEST_USER_PASSWORD` are set in the environment. In PowerShell, set them before
running `npm test`:

```powershell
$env:TEST_USER_EMAIL = "your-test-account-email"
$env:TEST_USER_PASSWORD = "your-test-account-password"
npm test
```

For GitHub Actions, add these as repository secrets with the same names. Do not
commit account credentials or generated test reports.
