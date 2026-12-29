import { Page, Locator } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietCanYouProvideMoreInformationOnPersonPage extends basePage {
  readonly nationalityInput: Locator;

  private personName = '';

  constructor(page: Page) {
    super(page);
    this.nationalityInput = page.locator('#nationality');
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? `Error: Can you provide more information on ${this.personName}? – Ending a tenancy due to immigration status – GOV.UK`
      : `Can you provide more information on ${this.personName}? – Ending a tenancy due to immigration status – GOV.UK`;
  }

  personDisqualified(name: string): void {
    this.personName = name;
  }

  async completeCanYouProvideMoreInformationOnPersonPage(dob: string, nationality: string): Promise<void> {
    await this.assertPageTitle(await this.expectedPageTitle());

    await this.selectCheckboxOrRadioOptionWithText('Date of birth');
    await this.enterDateForField('date-of-birth', dob);
    await this.selectCheckboxOrRadioOptionWithText('Nationality');
    await this.type(this.nationalityInput, nationality);
    await this.clickContinueButton();
  }
}
