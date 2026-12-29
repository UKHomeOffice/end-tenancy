import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage extends basePage {
  readonly nameField: Locator;

  constructor(page: Page) {
    super(page);
    this.nameField = page.locator('#name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the name of the next person you think is disqualified from renting? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the name of the next person you think is disqualified from renting? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async completeWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage(fullName: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.type(this.nameField, fullName);
    await this.clickContinueButton();
  }
}
