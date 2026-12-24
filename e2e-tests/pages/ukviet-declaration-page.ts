import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';

export class ukvietDeclarationPage extends basePage {
  readonly requestSentHeading: Locator;
  readonly checkPersonRequestSentHeading: Locator;
  readonly reportPersonRequestSentHeading: Locator;
  readonly requestAnotherNoticeLink: Locator;
  readonly checkDifferentNoticeLink: Locator;
  readonly reportSomeoneElseLink: Locator;

  constructor(page: Page) {
    super(page);
    this.requestSentHeading = page.getByRole('heading', { level: 1, name: 'Your request has been sent' });
    this.checkPersonRequestSentHeading = page.getByRole('heading', {
      level: 1,
      name: 'Your request to check if a person is still disqualified from renting has been sent.',
    });
    this.reportPersonRequestSentHeading = page.getByRole('heading', {
      level: 1,
      name: 'Thank you for letting us know that a disqualified person has left your property.',
    });
    this.requestAnotherNoticeLink = page.getByRole('link', { name: 'Request another Notice of Letting to a Disqualified Person' });
    this.checkDifferentNoticeLink = page.getByRole('link', {
      name: 'Check if someone named on a different Notice of Letting to a Disqualified Person',
    });
    this.reportSomeoneElseLink = page.getByRole('link', { name: 'Report that someone else' });
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Declaration – Ending a tenancy due to immigration status – GOV.UK'
      : 'Declaration – Ending a tenancy due to immigration status – GOV.UK';
  }

  async submitForm(): Promise<void> {
    await this.clickSubmitOrConfirmSubmissionButton();
  }

  async checkRequestSentTextIsDisplayed(): Promise<boolean> {
    return this.requestSentHeading.isVisible();
  }

  async checkPersonDisRequestSentIsDisplayed(): Promise<boolean> {
    return this.checkPersonRequestSentHeading.isVisible();
  }

  async checkReportPersonDisRequestSentIsDisplayed(): Promise<boolean> {
    return this.reportPersonRequestSentHeading.isVisible();
  }

  async requestNoticeNavigateToHomePage(): Promise<void> {
    await this.requestAnotherNoticeLink.click();
  }

  async checkDisqPersonNavigateToHomePage(): Promise<void> {
    await this.checkDifferentNoticeLink.click();
  }

  async reportSomeoneElseNavigateToHomePage(): Promise<void> {
    await this.reportSomeoneElseLink.click();
  }

  async assertPageTitle(): Promise<void> {
    await super.assertPageTitle(await this.expectedPageTitle());
  }
}
