import { Locator, Page } from '@playwright/test';
import { basePage } from './base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export class ukvietCheckYourAnswersPage extends basePage {
  readonly checkYourAnswersHeading: Locator;
  readonly declarationCheckbox: Locator;
  readonly continueToDeclarationInput: Locator;
  readonly continueToDeclarationButton: Locator;
  readonly tenancyStartChangeLink: Locator;
  readonly updatedTenancyStartDate: Locator;

  constructor(page: Page) {
    super(page);
    this.checkYourAnswersHeading = page.getByRole('heading', { level: 1, name: 'Check your answers' });
    this.declarationCheckbox = page.locator('#declaration');
    this.continueToDeclarationInput = page.locator("input[value='Continue to declaration']");
    this.continueToDeclarationButton = page.getByRole('button', { name: 'Continue to declaration' });
    this.tenancyStartChangeLink = page.locator('[id="tenancy-start-change-"]');
    this.updatedTenancyStartDate = page
      .locator('dt')
      .filter({ hasText: 'Tenancy start' })
      .locator('xpath=following-sibling::dd[1]')
      .first();
  }

  async expectedPageTitle(): Promise<string> {
    const title = await this.page.title();

    return title.startsWith('Error')
      ? 'Error: Check your answers – Ending a tenancy due to immigration status – GOV.UK'
      : 'Check your answers – Ending a tenancy due to immigration status – GOV.UK';
  }

  async getSectionName(header: string): Promise<string | null> {
    const section = this.page.getByRole('heading', { level: 2, name: header });

    if (!(await section.isVisible().catch(() => false))) {
      return null;
    }

    return (await section.textContent())?.trim() ?? null;
  }

  async completeCheckYourAnswersPageConfirmReportSubmission(): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());

    await this.declarationCheckbox.check();
    await this.clickSubmitOrConfirmSubmissionButton();
  }

  async completeCheckYourAnswersPageContinueToDeclaration(): Promise<void> {
		await this.assertPageTitle(await this.expectedPageTitle());
    
    if (await this.continueToDeclarationInput.count()) {
      await this.continueToDeclarationInput.click();
      return;
    }

    await this.continueToDeclarationButton.click();
  }

  async completeCheckYourAnswersPageChangeTenancyStartDate(): Promise<void> {
    await this.tenancyStartChangeLink.click();
  }

  async getUpdatedTenancyStartDate(): Promise<string> {
    const value = await this.updatedTenancyStartDate.textContent();

    return (value ?? '').trim();
  }

  async isCheckYourAnsHeaderTextDisplayed(): Promise<boolean> {
    return this.checkYourAnswersHeading.isVisible();
  }

  async assertSectionsForJourney(journey: string): Promise<void> {
    const required: string[] = [c.KEY_DETAILS, c.LANDLORD_DETAILS];

    if (journey.includes(c.REQUEST_NOTICE)) {
      required.splice(1, 0, c.NOTICE_REQUESTED_FOR_DETAILS);
    }

    if (journey.includes(c.CHECK_PERSON_IS_DISQUALIFIED)) {
      required.push(c.TENANTS_YOU_ARE_CHECKING);
    }

    if (journey.includes(c.REPORT_DISQUALIFIED_PERSON)) {
      required.push(c.TENANTS_WHO_HAVE_LEFT);
    }

    for (const section of required) {
      const actual = await this.getSectionName(section);
      if (actual !== section) {
        throw new Error(`Section mismatch. Expected "${section}" but found "${actual}"`);
      }
    }
  }
}
