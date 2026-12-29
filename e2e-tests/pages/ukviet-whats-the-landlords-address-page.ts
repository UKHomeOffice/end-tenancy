import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatsTheLandlordsAddressPage extends basePage {
  readonly usePreviousAddressCheckbox: Locator;

  constructor(page: Page) {
    super(page);
    this.usePreviousAddressCheckbox = page.locator('#use-previous-address');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the landlord\'s address? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the landlord\'s address? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async completeWhatsTheLandlordsAddressPage(addressLine1: string, addressLine2: string, town: string, postcode: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.fillAddress('landlord-', addressLine1, addressLine2, town, postcode);
    await this.clickContinueButton();
  }

  async completeWhatsTheLandlordsAddressPageUsingRentalPropertyAddressProvided(): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.usePreviousAddressCheckbox.check();
    await this.clickContinueButton();
  }
}
