import { Page, Locator } from '@playwright/test';
import { basePage } from './base-page';


export class ukvietAgentDetailsPage extends basePage {
  readonly fullNameField: Locator;
  readonly companyNameField: Locator;
  readonly emailField: Locator;
  readonly phoneNoField: Locator;
  constructor(page: Page) {
    super(page);
    this.fullNameField = page.locator('#agent-name');
    this.companyNameField = page.locator('#agent-company');
    this.emailField = page.locator('#agent-email-address');
    this.phoneNoField = page.locator('#agent-phone-number');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Agent details – Ending a tenancy due to immigration status – GOV.UK'
      : 'Agent details – Ending a tenancy due to immigration status – GOV.UK';
  }

  async completeAgentDetailsPage(fullName: string, companyName: string, email: string, phoneNo: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.type(this.fullNameField, fullName);
    await this.type(this.companyNameField, companyName);
    await this.type(this.emailField, email);
    await this.type(this.phoneNoField, phoneNo);
    await this.clickContinueButton();
  }
}