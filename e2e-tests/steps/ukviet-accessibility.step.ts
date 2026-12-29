import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

const { When, Then } = createBdd(test);

Then('the {string} UKVIET page should have no accessibility violations', async ({ pages }, heading: string) => {
  await expect(pages.basePage.page.getByRole('heading', { level: 1 })).toHaveText(heading);
  await pages.basePage.assertAccessibility();
});

When('I choose the UKVIET option {string}', async ({ pages }, option: string) => {
  await pages.basePage.selectCheckboxOrRadioOptionWithText(option);
  await pages.basePage.clickContinueButton();
});

When('I enter the UKVIET notice issue date {string}', async ({ pages }, date: string) => {
  await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson(date);
});

When('I enter UKVIET {string} person name {string}', async ({ pages }, kind: string, name: string) => {
  switch (kind) {
    case 'request':
      await pages.ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage.answerEnterNameOfPersonDisqualified(name);
      break;
    case 'next request':
      await pages.ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage.answerNextPersonDisqualified(name);
      break;
    case 'check':
      await pages.ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage.answerNameOfPersonToCheck(name);
      break;
    case 'next check':
      await pages.ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage.answerNameOfNextPersonToCheck(name);
      break;
    case 'report':
      await pages.ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage.answerEnterNameOfPersonWhoLeft(name);
      break;
    case 'next report':
      await pages.ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage.answerNameOfNextPersonToCheck(name);
      break;
    default:
      throw new Error(`Unsupported UKVIET person type: ${kind}`);
  }
});

When('I provide UKVIET information for {string}', async ({ pages }, name: string) => {
  pages.ukvietCanYouProvideMoreInformationOnPersonPage.personDisqualified(name);
  await pages.ukvietCanYouProvideMoreInformationOnPersonPage.answerProvideRentalInfo(c.DOB_1978, c.NATIONALITY);
});

When('I enter the UKVIET departure date {string}', async ({ pages }, date: string) => {
  await pages.ukvietWhenDidPersonLeavePage.answerWhenDidThePersonLeave(date);
});

When('I complete UKVIET agent details', async ({ pages }) => {
  await pages.ukvietAgentDetailsPage.answerAgentDetails(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
});

When('I complete the UKVIET agent address', async ({ pages }) => {
  await pages.ukvietAgentsContactAddressPage.answerAgentContactAddress(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
});

When('I enter the UKVIET landlord name', async ({ pages }) => {
  await pages.ukvietWhatsTheLandlordsNamePage.answerEnterNameOfLandlord(c.LANDLORD_NAME);
});

When('I complete the UKVIET landlord address', async ({ pages }) => {
  await pages.ukvietWhatsTheLandlordsAddressPage.answerLandlordAddress(c.C_ADDRESS_LINE_1, c.C_ADDRESS_LINE_2, c.C_TOWN_OR_CITY, c.C_POSTCODE);
});

When('I continue to the UKVIET declaration', async ({ pages }) => {
  await pages.ukvietCheckYourAnswersPage.answerContinueToDeclaration();
});


When('I submit the UKVIET notice request using the mock service', async ({ pages }) => {
  await pages.ukvietDeclarationPage.submitForm();
});

When('I submit the UKVIET check or report using the mock service', async ({ pages }) => {
  await pages.ukvietCheckYourAnswersPage.answerConfirmReportSubmission();
});