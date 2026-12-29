import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage extends basePage {
  readonly nameField: Locator;

  constructor(page: Page) {
    super(page);
    this.nameField = page.locator('#name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the name of the person who left the property? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the name of the person who left the property? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async completeWhatsTheNameOfThePersonWhoLeftThePropertyPage(fullName: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.type(this.nameField, fullName);
    await this.clickContinueButton();
  }
}
