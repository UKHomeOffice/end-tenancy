import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

const { When, Then } = createBdd(test);

Then('the {string} UKVIET page should have no accessibility violations', async ({ pages }, heading: string) => {
  await expect(pages.basePage.headerText).toHaveText(heading);
  await pages.basePage.assertAccessibility();
});

When('I choose the UKVIET option {string}', async ({ pages }, option: string) => {
  await pages.basePage.selectCheckboxOrRadioOptionWithText(option);
  await pages.basePage.clickContinueButton();
});

When('I enter the UKVIET notice issue date {string}', async ({ pages }, date: string) => {
  await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeNoticeIssueDatePage(date);
});

When('I enter UKVIET property address {string}, {string}, {string}, {string}', async ({ pages }, building: string, street: string, town: string, postcode: string) => {
  await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeRentalPropertyAddressPage(building, street, town, postcode);
});

When('I enter UKVIET {string} person name {string}', async ({ pages }, kind: string, name: string) => {
  switch (kind) {
    case 'request':
      await pages.ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage.completeDisqualifiedPersonNamePage(name);
      break;
    case 'next request':
      await pages.ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage.completeNextDisqualifiedPersonNamePage(name);
      break;
    case 'check':
      await pages.ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage.completePersonToCheckNamePage(name);
      break;
    case 'next check':
      await pages.ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage.completeNextPersonToCheckNamePage(name);
      break;
    case 'report':
      await pages.ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage.completePersonWhoLeftNamePage(name);
      break;
    case 'next report':
      await pages.ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage.completeNextPersonWhoLeftNamePage(name);
      break;
    default:
      throw new Error(`Unsupported UKVIET person type: ${kind}`);
  }
});

When('I provide UKVIET information for {string} with date of birth {string} and nationality {string}', async ({ pages }, name: string, dateOfBirth: string, nationality: string) => {
  pages.ukvietCanYouProvideMoreInformationOnPersonPage.personDisqualified(name);
  await pages.ukvietCanYouProvideMoreInformationOnPersonPage.completePersonDetailsPage(dateOfBirth, nationality);
});

When('I enter the UKVIET departure date {string}', async ({ pages }, date: string) => {
  await pages.ukvietWhenDidPersonLeavePage.completeDepartureDatePage(date);
});

When('I complete UKVIET agent details with name {string}, company {string}, email {string} and phone {string}', async ({ pages }, name: string, company: string, email: string, phone: string) => {
  email = c.SAS_HOF_EMAIL;
  await pages.ukvietAgentDetailsPage.completeAgentDetailsPage(name, company, email, phone);
});

When('I complete the UKVIET agent address with {string}, {string}, {string}, {string}', async ({ pages }, building: string, street: string, town: string, postcode: string) => {
  await pages.ukvietAgentsContactAddressPage.completeAgentContactAddressPage(building, street, town, postcode);
});

When('I enter the UKVIET landlord name {string}', async ({ pages }, name: string) => {
  await pages.ukvietWhatsTheLandlordsNamePage.completeLandlordNamePage(name);
});

When('I complete the UKVIET landlord address with {string}, {string}, {string}, {string}', async ({ pages }, building: string, street: string, town: string, postcode: string) => {
  await pages.ukvietWhatsTheLandlordsAddressPage.completeLandlordAddressPage(building, street, town, postcode);
});

When('I complete UKVIET landlord details with name {string}, company {string}, email {string} and phone {string}', async ({ pages }, name: string, company: string, email: string, phone: string) => {
  email = c.SAS_HOF_EMAIL;
  await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(name, company, email, phone);
});

When('I use the rental property address for my UKVIET address', async ({ pages }) => {
  await pages.ukvietWhatsYourAddressPage.completeYourAddressFromPropertyPage();
});

When('I continue to the UKVIET declaration', async ({ pages }) => {
  await pages.ukvietCheckYourAnswersPage.completeContinueToDeclarationPage();
});


When('I submit the UKVIET notice request using the mock service', async ({ pages }) => {
  await pages.ukvietDeclarationPage.submitForm();
});

When('I submit the UKVIET check or report using the mock service', async ({ pages }) => {
  await pages.ukvietCheckYourAnswersPage.completeConfirmReportSubmissionPage();
});