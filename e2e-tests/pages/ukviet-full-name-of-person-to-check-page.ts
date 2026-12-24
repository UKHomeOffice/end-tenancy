import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietFullNameOfPersonToCheckPage extends basePage {
  readonly nameField: Locator;

  constructor(page: Page) {
    super(page);
    this.nameField = page.locator('#name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the full name of the person that you’d like to check? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the full name of the person that you’d like to check? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerNameOfPersonToCheck(fullName: string): Promise<void> {
    await this.type(this.nameField, fullName);
    await this.clickContinueButton();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
