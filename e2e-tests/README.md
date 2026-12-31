# UKVIET end-to-end tests

The Playwright BDD suite uses the feature files, step definitions, fixtures and
page objects in this directory. Node 24, Yarn and Chromium are required.

```sh
yarn install
yarn playwright install chromium
yarn test:e2e
```

Set `PLAYWRIGHT_BASE_URL` to test an existing deployment. Otherwise Playwright
starts the local development server on `PLAYWRIGHT_PORT` (default 8080).
Set `SAS_HOF_EMAIL` to an appropriate test recipient. The journey and
accessibility tests submit reports, so use only an approved test environment.

For an Allure report, run `yarn allure:generate`, then open
`allure-report/index.html` or run `yarn allure:open`. Java is required.
`yarn test:e2e:report` generates and opens the Allure report.

Pull request builds generate the same single-file Allure report after the
regression tests, including failed runs when results exist. The report is
published as a GitHub release asset and linked in a PR comment. Download the
HTML file and open it in a browser.

## Nightly Drone job

Configure the Drone cron named `nightly_e2e_playwright` on the intended branch.
Its schedule is managed in Drone, not this repository. Configure these Drone
secrets for this repository:

- `NIGHTLY_E2E_BASE_URL`: the approved UKVIET test environment URL.
- `SAS_HOF_EMAIL`: the test email recipient.
- `slack_sas_hof_e2e_tests_webhook`: the destination Slack webhook.
- `hof_ukho_gh_app_id`, `hof_ukho_gh_app_pk`, and
  `hof_ukho_gh_app_install_id`: the existing GitHub App credentials, with
  permission to create releases and upload assets in this repository.

The job runs the `UkvietRegression` BDD scenarios using `yarn test:e2e:ci`;
accessibility scenarios are not included. It saves a Playwright JSON results
summary and a build-bound exit status, and generates a single-file Allure report even when
tests fail if Allure results exist. It publishes the HTML as a nightly GitHub
release asset and notifies Slack on success and failure. GitHub release assets
must be downloaded and opened in a browser; access depends on repository
permissions. Assets are retained per build. The Slack test status is based on
the current Playwright run, not the overall Drone status. Missing or invalid
results are reported as invalid rather than as an empty successful run.
Publishing or notification failures fail the build without masking a
Playwright failure. If setup or report generation fails, inspect the Drone
logs; no report link is shown when publishing did not succeed.

`bin/summarise_playwright_report.js` provides the `run`, `publish` and `slack`
commands used by the nightly pipeline.

