import { expect, Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietConfirmationPage extends basePage {
  readonly confirmationPanelTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmationPanelTitle = page.locator('[class="govuk-panel__title"]');
  }

  async assertAlertText(text: string): Promise<void> {
    await expect(this.confirmationPanelTitle).toHaveText(text);
  }
}
