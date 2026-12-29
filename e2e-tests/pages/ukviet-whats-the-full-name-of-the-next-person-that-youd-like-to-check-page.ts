import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage extends basePage {
  readonly nameField: Locator;

  constructor(page: Page) {
    super(page);
    this.nameField = page.locator('#name');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the full name of the next person that you’d like to check? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the full name of the next person that you’d like to check? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async completeWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage(fullName: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());
    
    await this.type(this.nameField, fullName);
    await this.clickContinueButton();
  }

  async isTenantDetailAdded(tenantStatus: string): Promise<boolean> {
    return this.page.getByRole('heading', { level: 2, name: tenantStatus }).isVisible();
  }
}
