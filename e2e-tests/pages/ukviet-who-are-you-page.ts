import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhoAreYouPage extends basePage {
  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Who are you? – Ending a tenancy due to immigration status – GOV.UK'
      : 'Who are you? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async answerWhoAreYou(answer: string): Promise<void> {
    await this.selectCheckboxOrRadioOptionWithText(answer);
    await this.clickContinueButton();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
