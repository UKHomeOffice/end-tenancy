import { Page, Locator } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietHomePageWhatDoYouWantToDoPage extends basePage {
  readonly acceptButton: Locator;
  readonly hideButton: Locator;

  constructor(page: Page) {
    super(page);
    this.acceptButton = this.page.getByRole('button', { name: 'Accept additional cookies' });
    this.hideButton = this.page.getByRole('button', { name: 'Hide this message' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: What do you want to do? – Ending a tenancy due to immigration status – GOV.UK'
      : 'What do you want to do? – Ending a tenancy due to immigration status – GOV.UK';
  }

  async openUkvietHomePage(): Promise<void> {
    await this.page.goto('/');
    await this.acceptCookies(); 
  }

  async acceptCookies(): Promise<void> {
    if (await this.acceptButton.isVisible().catch(() => false)) {
      await this.acceptButton.click();
    }

    if (await this.hideButton.isVisible().catch(() => false)) {
      await this.hideButton.click();
    }
  }

  async selectAJourney(journey: string): Promise<void> {
    await this.selectCheckboxOrRadioOptionWithText(journey);
    await this.clickContinueButton();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
