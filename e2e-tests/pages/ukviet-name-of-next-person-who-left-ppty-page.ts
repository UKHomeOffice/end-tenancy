import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietNameOfNextPersonWhoLeftPptyPage extends basePage {
  readonly nameField: Locator;

  constructor(page: Page) {
    super(page);
    this.nameField = page.locator('#name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the name of the next person who left the property? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the name of the next person who left the property? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerNameOfNextPersonToCheck(fullName: string): Promise<void> {
    await this.type(this.nameField, fullName);
    await this.clickContinueButton();
  }

  async isTenantDetailAdded(tenantStatus: string): Promise<boolean> {
    return this.page.getByRole('heading', { level: 2, name: tenantStatus }).isVisible();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
