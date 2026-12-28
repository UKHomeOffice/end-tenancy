import { expect, Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietReportSentPage extends basePage {
  readonly confirmationPanelTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.confirmationPanelTitle = page.locator('[class="govuk-panel__title"]');
  }
}
