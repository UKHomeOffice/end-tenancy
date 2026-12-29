'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const categories = ['expected', 'unexpected', 'flaky', 'skipped'];

function parseExitCode(value) {
  const text = String(value);
  return /^(0|[1-9]\d{0,2})$/.test(text) && Number(text) <= 255 ? Number(text) : null;
}

function collectOutcomes(suites, outcomes = []) {
  if (!Array.isArray(suites)) {
    throw new Error('test suites are missing or invalid');
  }
  for (const suite of suites) {
    if (!suite || typeof suite !== 'object' ||
        (suite.specs !== undefined && !Array.isArray(suite.specs))) {
      throw new Error('test suites are invalid');
    }
    for (const spec of suite.specs || []) {
      if (!spec || !Array.isArray(spec.tests)) {
        throw new Error('test entries are missing or invalid');
      }
      for (const test of spec.tests) {
        if (!test || !categories.includes(test.status)) {
          throw new Error('test outcomes are missing or invalid');
        }
        outcomes.push(test.status);
      }
    }
    collectOutcomes(suite.suites === undefined ? [] : suite.suites, outcomes);
  }
  return outcomes;
}

function buildSummary(report, exitCode, buildNumber, readError) {
  const playwrightExitCode = parseExitCode(exitCode);
  const issues = [];
  if (playwrightExitCode === null) issues.push('Playwright exit status is missing or invalid');
  if (!buildNumber) issues.push('Drone build number is missing');
  if (readError) issues.push('Playwright results are missing or invalid');

  let counts = null;
  let discovered = null;
  try {
    if (!report || typeof report !== 'object' || Array.isArray(report) ||
        !report.stats || !Array.isArray(report.errors)) {
      throw new Error('Playwright statistics or run errors are missing or invalid');
    }
    const outcomes = collectOutcomes(report.suites);
    if (!outcomes.length) throw new Error('no test outcomes were reported');
    const actualCounts = Object.fromEntries(categories.map(key => [key, outcomes.filter(value => value === key).length]));
    for (const key of categories) {
      if (!Number.isSafeInteger(report.stats[key]) || report.stats[key] !== actualCounts[key]) {
        throw new Error('Playwright statistics do not match test outcomes');
      }
    }
    if (playwrightExitCode === 0 && (actualCounts.unexpected > 0 || report.errors.length)) {
      throw new Error('Playwright exited successfully despite failures or run errors');
    }
    counts = actualCounts;
    discovered = outcomes.length;
    if (report.errors.length) issues.push('Playwright reported run errors; see build logs');
  } catch (error) {
    issues.push(error.message);
  }
  const valid = issues.length === 0;
  return {
    valid,
    testStatus: valid && playwrightExitCode === 0 ? 'Passed' : 'Failed',
    buildNumber: buildNumber || null,
    playwrightExitCode,
    counts,
    percentages: counts && Object.fromEntries(categories.map(key =>
      [key, Number((counts[key] / discovered * 100).toFixed(1))])),
    discovered,
    reported: discovered,
    issues
  };
}

function writeSummary(input, output, exitCode, buildNumber) {
  let report;
  let readError;
  try {
    report = JSON.parse(fs.readFileSync(input, 'utf8'));
  } catch (error) {
    readError = error;
  }
  const summary = buildSummary(report, exitCode, buildNumber, readError);
  fs.writeFileSync(output, `${JSON.stringify(summary, null, 2)}\n`);
  if (!summary.valid) {
    console.error(`Invalid Playwright results: ${summary.issues.join('; ')}`);
  }
  return summary;
}

const slackCategories = [
  ['expected', 'Passed'],
  ['unexpected', 'Failed'],
  ['flaky', 'Flaky'],
  ['skipped', 'Skipped']
];
const passedGif = 'https://slack-imgs.com/?c=1&o1=ro&url=https%3A%2F%2Fmedia.giphy.com%2Fmedia%2FxT5LMMETA7GN69gE7u%2Fgiphy.gif';
const failedGif = 'https://slack-imgs.com/?c=1&o1=ro&url=https%3A%2F%2Fmedia.giphy.com%2Fmedia%2FgXF3P4m5CMPTy%2Fgiphy.gif';

function buildPayload({ summary, status, reportUrl, buildNumber, buildLink, branch, environment, buildStatus }) {
  const match = typeof status === 'string' && status.match(/^([^:\r\n]+):(0|[1-9]\d{0,2})\r?\n?$/);
  const exitCode = match ? parseExitCode(match[2]) : null;
  const counts = summary && summary.counts;
  const valid = Boolean(buildNumber && match && match[1] === buildNumber && exitCode !== null &&
    summary && summary.valid === true && summary.buildNumber === buildNumber &&
    summary.playwrightExitCode === exitCode &&
    summary.testStatus === (exitCode === 0 ? 'Passed' : 'Failed') &&
    counts && Number.isSafeInteger(summary.discovered) && summary.discovered > 0 &&
    summary.reported === summary.discovered &&
    slackCategories.every(([key]) => Number.isSafeInteger(counts[key]) && counts[key] >= 0) &&
    slackCategories.reduce((total, [key]) => total + counts[key], 0) === summary.discovered &&
    (exitCode !== 0 || counts.unexpected === 0));
  const testStatus = valid && exitCode === 0 ? 'Passed' : 'Failed';
  const results = valid
    ? slackCategories.map(([key, label]) =>
      `${label}: ${(counts[key] / summary.discovered * 100).toFixed(1)}% No Of Tests: ${counts[key]}`)
      .concat(`Total Results Reported: ${summary.reported} of ${summary.discovered}`)
    : slackCategories.map(([, label]) => `${label}: N/A No Of Tests: N/A`)
      .concat('Total Results Reported: unknown',
        'Results: INVALID (Playwright results or current-build status are missing or invalid; see build logs)');
  const preview = [
    '****************** Start of UKVIET Test Report ******************',
    'Nightly Playwright Tests',
    `Status: ${testStatus}`
  ].join('\n');
  const normalizedEnvironment = environment
    ? (/^https?:\/\//i.test(environment) ? environment : `https://${environment}`)
    : 'unavailable';
  const reportLink = reportUrl
    ? `<${reportUrl}|View Test Report> (downloads the single-file Allure HTML report)`
    : 'Test report unavailable; see build logs';
  const report = [
    'Service Name: UKVIET',
    'Service Abbreviation: UKVIET',
    `Status: ${buildStatus || 'unknown'}`,
    `Branch: ${branch || 'unknown'}`,
    `Environment: ${normalizedEnvironment}`,
    `Build: <${buildLink}|#${buildNumber}>`,
    `Test Status: ${testStatus}`,
    '',
    'Test Results:',
    ...results,
    '',
    reportLink,
    '',
    '****************** End of UKVIET Test Report ******************'
  ].join('\n');
  return {
    text: preview,
    mrkdwn: false,
    attachments: [{
      color: testStatus === 'Passed' ? 'good' : 'danger',
      fallback: preview,
      text: report,
      mrkdwn_in: ['text'],
      image_url: testStatus === 'Passed' ? passedGif : failedGif
    }]
  };
}

function readOptional(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return '';
    throw error;
  }
}

function slackPayload(statusPath, summaryPath, urlPath, env) {
  let summary;
  try {
    summary = JSON.parse(readOptional(summaryPath));
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  return buildPayload({
    summary,
    status: readOptional(statusPath),
    reportUrl: readOptional(urlPath).trim(),
    buildNumber: env.DRONE_BUILD_NUMBER,
    buildLink: env.DRONE_BUILD_LINK || '',
    branch: env.DRONE_BRANCH,
    environment: env.NIGHTLY_E2E_BASE_URL,
    buildStatus: env.DRONE_BUILD_STATUS
  });
}

function runYarn(args, options) {
  let output;
  try {
    if (options.outputPath) output = fs.openSync(options.outputPath, 'w');
    const result = spawnSync('yarn', args, {
      cwd: options.cwd,
      env: options.env,
      stdio: output === undefined ? 'inherit' : ['ignore', output, output]
    });
    if (result.error) console.error(`Unable to run yarn ${args[0]}: ${result.error.message}`);
    if (result.signal) console.error(`yarn ${args[0]} terminated by ${result.signal}`);
    return result.status;
  } finally {
    if (output !== undefined) fs.closeSync(output);
  }
}

function runNightly({ env = process.env, cwd = process.cwd(), runCommand = runYarn } = {}) {
  const buildNumber = env.DRONE_BUILD_NUMBER;
  if (!buildNumber) throw new Error('Missing DRONE_BUILD_NUMBER');
  const directory = env.NIGHTLY_ARTIFACT_DIR || '/root/.dockersock';
  const statusPath = path.join(directory, `nightly-playwright-status-${buildNumber}.txt`);
  const resultsPath = path.join(directory, `nightly-playwright-results-${buildNumber}.json`);
  const summaryPath = path.join(directory, `nightly-playwright-summary-${buildNumber}.json`);
  const outputPath = path.join(directory, `nightly-playwright-output-${buildNumber}.txt`);
  for (const file of [statusPath, resultsPath, summaryPath, outputPath]) fs.rmSync(file, { force: true });
  fs.writeFileSync(statusPath, `${buildNumber}:unavailable\n`);

  function invoke(args, options) {
    try {
      return runCommand(args, options);
    } catch (error) {
      console.error(`Unable to run yarn ${args[0]}: ${error.message}`);
      return null;
    }
  }

  let testExit = null;
  let setupFailed = false;
  if (!env.NIGHTLY_E2E_BASE_URL) {
    console.error('Missing NIGHTLY_E2E_BASE_URL');
    setupFailed = true;
  } else {
    const baseURL = /^https?:\/\//.test(env.NIGHTLY_E2E_BASE_URL)
      ? env.NIGHTLY_E2E_BASE_URL : `https://${env.NIGHTLY_E2E_BASE_URL}`;
    if (invoke(['bddgen'], { cwd, env }) !== 0) {
      setupFailed = true;
    } else {
      testExit = invoke(['playwright', 'test', '--reporter=line,json,allure-playwright'], {
        cwd,
        env: { ...env, CI: 'true', PLAYWRIGHT_BASE_URL: baseURL, PLAYWRIGHT_JSON_OUTPUT_NAME: resultsPath },
        outputPath
      });
      if (testExit !== null) {
        try {
          fs.writeFileSync(statusPath, `${buildNumber}:${testExit}\n`);
        } catch (error) {
          console.error(`Unable to save Playwright status: ${error.message}`);
          setupFailed = true;
        }
      } else {
        setupFailed = true;
      }
      try {
        const output = readOptional(outputPath);
        if (output) console.log(output.split('\n').slice(-61).join('\n'));
      } catch (error) {
        console.error(`Unable to read Playwright output: ${error.message}`);
        setupFailed = true;
      }
    }
  }

  let summaryValid = false;
  try {
    summaryValid = writeSummary(resultsPath, summaryPath, testExit, buildNumber).valid;
  } catch (error) {
    console.error(`Unable to save Playwright summary: ${error.message}`);
  }
  let reportExit = 1;
  const resultsDirectory = path.join(cwd, 'allure-results');
  try {
    if (fs.existsSync(resultsDirectory) &&
        fs.readdirSync(resultsDirectory).some(file => file.endsWith('-result.json'))) {
      reportExit = invoke(['allure:generate'], { cwd, env });
    } else {
      console.error('No Allure results were produced; report cannot be generated.');
    }
  } catch (error) {
    console.error(`Unable to inspect Allure results: ${error.message}`);
  }
  if (reportExit !== 0) console.error('Allure report generation failed.');
  if (testExit !== null && testExit !== 0) return testExit;
  return setupFailed || !summaryValid || reportExit !== 0 ? 1 : 0;
}

async function publishReport({ env = process.env, cwd = process.cwd(), fetchImpl = fetch } = {}) {
  for (const name of ['GITHUB_APP_TOKEN', 'DRONE_REPO', 'DRONE_BUILD_NUMBER', 'DRONE_COMMIT_SHA', 'REPORT_URL_FILE']) {
    if (!env[name]) throw new Error(`Missing ${name}`);
  }
  const reportFile = path.join(cwd, 'allure-report', 'index.html');
  const size = fs.statSync(reportFile).size;
  if (!size) throw new Error('Missing single-file Allure report');
  fs.rmSync(env.REPORT_URL_FILE, { force: true });
  const api = `https://api.github.com/repos/${env.DRONE_REPO}`;

  async function request(url, method, expected, options = {}) {
    const response = await fetchImpl(url, {
      method,
      redirect: 'error',
      ...options,
      headers: {
        Authorization: `Bearer ${env.GITHUB_APP_TOKEN}`,
        Accept: 'application/vnd.github+json',
        ...options.headers
      }
    });
    if (!expected.includes(response.status)) throw new Error(`GitHub ${method} failed (HTTP ${response.status})`);
    const data = await response.json();
    return { status: response.status, data };
  }

  let release = await request(`${api}/releases/tags/nightly-allure-report`, 'GET', [200, 404]);
  if (release.status === 404) {
    release = await request(`${api}/releases`, 'POST', [201], {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tag_name: 'nightly-allure-report',
        name: 'Nightly Allure Report',
        target_commitish: env.DRONE_COMMIT_SHA,
        prerelease: true,
        draft: false
      })
    });
  }
  if (!Number.isSafeInteger(release.data.id) || release.data.id <= 0) {
    throw new Error('GitHub release response missing a valid id');
  }
  const asset = `allure-report-nightly-build-${env.DRONE_BUILD_NUMBER}.html`;
  const upload = await request(
    `https://uploads.github.com/repos/${env.DRONE_REPO}/releases/${release.data.id}/assets?name=${encodeURIComponent(asset)}`,
    'POST', [201], {
      headers: { 'Content-Type': 'text/html', 'Content-Length': String(size) },
      body: fs.createReadStream(reportFile),
      duplex: 'half'
    }
  );
  const downloadURL = upload.data.browser_download_url;
  if (typeof downloadURL !== 'string' || !downloadURL.startsWith('https://')) {
    throw new Error('GitHub upload response missing a valid download URL');
  }
  fs.writeFileSync(env.REPORT_URL_FILE, `${downloadURL}\n`);
  console.log(`Published nightly report: ${downloadURL}`);
}

async function main(args) {
  const [command, ...rest] = args;
  if (command === 'run' && !rest.length) return runNightly();
  if (command === 'publish' && !rest.length) {
    await publishReport();
    return 0;
  }
  if (command === 'slack' && rest.length === 3) {
    process.stdout.write(JSON.stringify(slackPayload(...rest, process.env)));
    return 0;
  }
  if (args.length === 4 && args.every(Boolean)) {
    return writeSummary(...args).valid ? 0 : 1;
  }
  throw new Error('Usage: node bin/summarise_playwright_report.js run|publish|slack <paths> ' +
    'or <results.json> <summary.json> <exit-code> <build-number>');
}

if (require.main === module) {
  main(process.argv.slice(2)).then(code => { process.exitCode = code; }).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { buildSummary, buildPayload, parseExitCode, runNightly, publishReport };
