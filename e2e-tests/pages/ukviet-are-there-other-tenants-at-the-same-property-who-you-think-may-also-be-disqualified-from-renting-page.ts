import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage extends basePage {
  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Are there other tenants at the same property who you think may also be disqualified from renting? – Ending a tenancy due to immigration status – GOV.UK'
      : 'Are there other tenants at the same property who you think may also be disqualified from renting? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async isTenantDetailAdded(tenantStatus: string): Promise<boolean> {
    return this.page.getByRole('heading', { level: 2, name: tenantStatus }).isVisible();
  }

  async completeAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage(answer: 'Yes' | 'No'): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectCheckboxOrRadioOptionWithText(answer);
    await this.clickContinueButton();
  }
}
