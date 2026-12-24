import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatIsTheAddressOfRentalPptyPage extends basePage {
  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the address of the rental property? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the address of the rental property? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerRenterAddress(addressLine1: string, addressLine2: string, town: string, postcode: string): Promise<void> {
    await this.fillAddress('', addressLine1, addressLine2, town, postcode);
    await this.clickContinueButton();
  }

  async assertPageTitleForRequestOrCheck(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }

  async assertPageTitleForReport(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
