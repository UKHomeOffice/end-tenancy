import { Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage extends basePage {
  constructor(page: Page) {
    super(page);
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What was the date of issue for the Notice of Letting to a Disqualified Person? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What was the date of issue for the Notice of Letting to a Disqualified Person? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage(date: string): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());
    
    await this.enterDateForField('nldp-date', date);
    await this.clickContinueButton();
  }
}
