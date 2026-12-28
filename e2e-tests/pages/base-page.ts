import { expect, Locator, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export class basePage {
  readonly page: Page;
  readonly headerText: Locator;
  readonly continueButton: Locator;
  readonly errorSummaryTitle: Locator;
  readonly errorSummaryList: Locator;
  readonly submitInput: Locator;
  readonly confirmSubmissionInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerText = page.locator('h1');
    this.continueButton = page.locator("input[value='Continue']");
    this.errorSummaryTitle = page.locator('#error-summary-title');
    this.errorSummaryList = page.locator('.govuk-error-summary__list');
    this.submitInput = this.page.locator("input[value='Submit']");
    this.confirmSubmissionInput = this.page.locator("input[value='Confirm submission']");
  }

  async assertPageTitle(title: string): Promise<void> {
    await expect(this.page).toHaveTitle(title);
  }

  async assertAccessibility() {
    const results = await this.scanForAccessibilityIssues();
    // Record violations without stopping the test; it still fails in the final report.That what the expect.soft does.
    // Format violation details as JSON with two-space indentation for readability.
    expect.soft(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }

  async scanForAccessibilityIssues() {
    await this.page.waitForLoadState('load');
    await expect(this.headerText).toBeVisible();

    return new AxeBuilder({ page: this.page })
      // Runs axe in legacy mode: analyses/scans the current page context, without opening a new page
      .setLegacyMode()
      .withTags([
        'wcag2a',
        'wcag2aa',
      ])
      .analyze();
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async type(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
    await this.page.keyboard.press('Tab');
  }

  async clickContinueButton(): Promise<void> {
    await this.click(this.continueButton);
  }

  async clickSubmitOrConfirmSubmissionButton(): Promise<void> {
    var count = await this.submitInput.count();
    if (count) {
      await this.click(this.submitInput);
      return;
    }

    await this.click(this.confirmSubmissionInput);
  }

  async selectCheckboxOrRadioOptionWithText(optionText: string) {
    if (!optionText || optionText.trim() === '') {
      throw new Error('Checkbox or Radio option text value cannot be null or blank.');
    }
    await this.page.getByRole('radio', { name: optionText, exact: true })
      .or(this.page.getByRole('checkbox', { name: optionText, exact: false })).check();
  }

  async enterDateForField(fieldKey: string, date: string): Promise<void> {
    const [day, month, year] = date.split('/');

    await this.type(this.page.locator(`#${fieldKey}-day`), day);
    await this.type(this.page.locator(`#${fieldKey}-month`), month);
    await this.type(this.page.locator(`#${fieldKey}-year`), year);
  }

  async fillAddress(prefix: '' | 'landlord-' | 'agent-', addressLine1: string, addressLine2: string, town: string, postcode: string): Promise<void> {
    await this.type(this.page.locator(`#${prefix}building`), addressLine1);
    await this.type(this.page.locator(`#${prefix}street`), addressLine2);
    await this.type(this.page.locator(`#${prefix}townOrCity`), town);
    await this.type(this.page.locator(`#${prefix}postcode`), postcode);
  }

  async getErrorSummaryHeaderText(): Promise<string> {
    const raw = await this.errorSummaryTitle.textContent();
    return (raw ?? '').trim();
  }

  async getErrorSummaryListText(): Promise<string[]> {
    const raw = await this.errorSummaryList.textContent();

    return (raw ?? '')
      .replaceAll('\t', '')
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(Boolean);
  }

  async selectCountryFromAutocomplete(fieldId: string, value: string): Promise<void> {
    const input = this.page.locator(`#${fieldId}`);

    await this.type(input, value);
    await input.press('ArrowDown');
    await input.press('Enter');
  }
}


export function convertDateWithOrdinalSuffix(date: string): string {
  const [dayRaw, monthRaw, yearRaw] = date.split('/').map(v => Number(v));
  const parsed = new Date(Date.UTC(yearRaw, monthRaw - 1, dayRaw));

  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`Invalid date provided: ${date}`);
  }

  const day = parsed.getUTCDate();
  const monthYear = parsed.toLocaleString('en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return `${day}${getOrdinal(day)} ${monthYear}`;
}

function getOrdinal(day: number): string {
  if (day >= 11 && day <= 13) {
    return 'th';
  }

  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}


