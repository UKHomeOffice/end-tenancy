import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatIsYourAddressPage extends basePage {
  readonly usePreviousAddressCheckbox: Locator;

  constructor(page: Page) {
    super(page);
    this.usePreviousAddressCheckbox = page.locator('#use-previous-address');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s your address? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s your address? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerEnterYourAddress(addressLine1: string, addressLine2: string, town: string, postcode: string): Promise<void> {
    await this.fillAddress('landlord-', addressLine1, addressLine2, town, postcode);
    await this.clickContinueButton();
  }

  async answerUsePptyAddressProvided(): Promise<void> {
    await this.usePreviousAddressCheckbox.check();
    await this.clickContinueButton();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
