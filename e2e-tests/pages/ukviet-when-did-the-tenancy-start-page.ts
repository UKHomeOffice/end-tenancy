import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhenDidTheTenancyStartPage extends basePage {
  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: When did the tenancy start? – Ending a tenancy due to immigration status – GOV.UK'
      : 'When did the tenancy start? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async completeWhenDidTheTenancyStartPage(date: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.enterDateForField('tenancy-start', date);
    await this.clickContinueButton();
  }
}
