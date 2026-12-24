import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatIsTheLandlordNamePage extends basePage {
  readonly landlordNameField: Locator;

  constructor(page: Page) {
    super(page);
    this.landlordNameField = page.locator('#landlord-name-agent');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the landlord’s name? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the landlord’s name? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerEnterNameOfLandlord(name: string): Promise<void> {
    await this.type(this.landlordNameField, name);
    await this.clickContinueButton();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
