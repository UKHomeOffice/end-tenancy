import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietAnyoneElseDisqualifiedWhoHasLeftPage extends basePage {
  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Is there anyone else listed on the same Notice of Letting to a Disqualified Person who has left the property? – Ending a tenancy due to immigration status – GOV.UK'
      : 'Is there anyone else listed on the same Notice of Letting to a Disqualified Person who has left the property? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async isTenantToCheckAdded(tenantStatus: string): Promise<boolean> {
    return this.page.getByRole('heading', { level: 2, name: tenantStatus }).isVisible();
  }

  async answerYesOrNo(answer: 'Yes' | 'No'): Promise<void> {
    await this.selectCheckboxOrRadioOptionWithText(answer);
    await this.clickContinueButton();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
