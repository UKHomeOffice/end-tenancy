import { Page } from '@playwright/test';
import { ukvietWhatIsTheAddressOfRentalPptyPage } from './ukviet-what-is-the-address-of-rental-ppty-page';

export class ukvietAddressOfPptyPersonHasLeftPage extends ukvietWhatIsTheAddressOfRentalPptyPage {
  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What’s the address of the property the person has left? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What’s the address of the property the person has left? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerRenteralAddress(addressLine1: string, addressLine2: string, town: string, postcode: string): Promise<void> {
    await this.answerRenterAddress(addressLine1, addressLine2, town, postcode);
  }
}
