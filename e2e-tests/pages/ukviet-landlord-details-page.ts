import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietLandlordDetailsPage extends basePage {
  readonly fullNameField: Locator;
  readonly companyNameField: Locator;
  readonly emailField: Locator;
  readonly phoneNoField: Locator;

  constructor(page: Page) {
    super(page);
    this.fullNameField = page.locator('#landlord-name');
    this.companyNameField = page.locator('#landlord-company');
    this.emailField = page.locator('#landlord-email-address');
    this.phoneNoField = page.locator('#landlord-phone-number');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Landlord details – Ending a tenancy due to immigration status – GOV.UK'
      : 'Landlord details – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerLandlordDetails(fullName: string, companyName: string, email: string, phoneNo: string): Promise<void> {
    await this.type(this.fullNameField, fullName);
    await this.type(this.companyNameField, companyName);
    await this.type(this.emailField, email);
    await this.type(this.phoneNoField, phoneNo);
    await this.clickContinueButton();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
