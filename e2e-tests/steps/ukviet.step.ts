import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import { convertDateWithOrdinalSuffix } from '../pages/base-page';

export const { Given, When, Then } = createBdd(test);

type UkvietJourney =
  | typeof c.REQUEST_NOTICE
  | typeof c.CHECK_PERSON_IS_DISQUALIFIED
  | typeof c.REPORT_DISQUALIFIED_PERSON;

let selectedJourney: UkvietJourney | undefined;

Given('I visit the Ukviet ending of tenancy page', async ({ pages }) => {
  await pages.ukvietHomePageWhatDoYouWantToDoPage.openUkvietHomePage();
});

When('I fill out my answers for the Ukviet questionnaire {string}', async ({ pages }, description: string) => {
  switch (description) {
    case 'Request a notice - Multiple tenants - Landlord':
      selectedJourney = c.REQUEST_NOTICE;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REQUEST_NOTICE));
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhenDidTenancyStartPage.answerWhenDidTenancyStart('11/11/2014');
      await pages.ukvietNameOfPersonDisqualifiedFromRentingPage.answerEnterNameOfPersonDisqualified(c.FULL_NAME);
      pages.ukvietProvideMoreInfoOnTenantPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietProvideMoreInfoOnTenantPage.answerProvideRentalInfo(c.DOB_1978, c.NATIONALITY);
      expect(await pages.ukvietOtherDisqualifiedTenantsPage.isTenantDetailAdded('Tenants')).toBe(true);
      await pages.ukvietOtherDisqualifiedTenantsPage.answerYesOrNo('Yes');
      await pages.ukvietNameOfNextPersonDisqualifiedPage.answerNextPersonDisqualified(c.FULL_NAME);
      pages.ukvietProvideMoreInfoOnTenantPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietProvideMoreInfoOnTenantPage.answerProvideRentalInfo(c.DOB_1978, c.NATIONALITY);
      await pages.ukvietOtherDisqualifiedTenantsPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Landlord');
      await pages.ukvietLandlordDetailsPage.answerLandlordDetails(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatIsYourAddressPage.answerEnterYourAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      break;
    case 'Request a notice - Single tenant - Agent':
      selectedJourney = c.REQUEST_NOTICE;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REQUEST_NOTICE));
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhenDidTenancyStartPage.answerWhenDidTenancyStart('12/11/2014');
      await pages.ukvietNameOfPersonDisqualifiedFromRentingPage.answerEnterNameOfPersonDisqualified(c.FULL_NAME);
      pages.ukvietProvideMoreInfoOnTenantPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietProvideMoreInfoOnTenantPage.answerProvideRentalInfo(c.DOB_1978, c.NATIONALITY);
      expect(await pages.ukvietOtherDisqualifiedTenantsPage.isTenantDetailAdded('Tenants')).toBe(true);
      await pages.ukvietOtherDisqualifiedTenantsPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.answerAgentDetails(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.answerAgentContactAddress(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatIsTheLandlordNamePage.answerEnterNameOfLandlord(c.LANDLORD_NAME);
      await pages.ukvietWhatIsTheLandlordAddressPage.answerLandlordAddress(c.C_ADDRESS_LINE_1, c.C_ADDRESS_LINE_2, c.C_TOWN_OR_CITY, c.C_POSTCODE);
      break;
    case 'Request a notice - Single tenant - Landlord':
      selectedJourney = c.REQUEST_NOTICE;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REQUEST_NOTICE));
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhenDidTenancyStartPage.answerWhenDidTenancyStart('13/11/2014');
      await pages.ukvietNameOfPersonDisqualifiedFromRentingPage.answerEnterNameOfPersonDisqualified(c.FULL_NAME);
      pages.ukvietProvideMoreInfoOnTenantPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietProvideMoreInfoOnTenantPage.answerProvideRentalInfo(c.DOB_1978, c.NATIONALITY);
      expect(await pages.ukvietOtherDisqualifiedTenantsPage.isTenantDetailAdded('Tenants')).toBe(true);
      await pages.ukvietOtherDisqualifiedTenantsPage.answerYesOrNo('Yes');
      await pages.ukvietNameOfNextPersonDisqualifiedPage.answerNextPersonDisqualified(c.FULL_NAME);
      pages.ukvietProvideMoreInfoOnTenantPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietProvideMoreInfoOnTenantPage.answerProvideRentalInfo(c.DOB_1978, c.NATIONALITY);
      await pages.ukvietOtherDisqualifiedTenantsPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.answerAgentDetails(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.answerAgentContactAddress(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatIsTheLandlordNamePage.answerEnterNameOfLandlord(c.LANDLORD_NAME);
      await pages.ukvietWhatIsTheLandlordAddressPage.answerUseRentalPptyAddressProvided();
      break;
    case 'Disqualified person left property - Multiple tenants - Checking Agent':
      selectedJourney = c.CHECK_PERSON_IS_DISQUALIFIED;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.CHECK_PERSON_IS_DISQUALIFIED));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('07/04/2014');
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietFullNameOfPersonToCheckPage.answerNameOfPersonToCheck(c.B_FULL_NAME);
      expect(await pages.ukvietCheckAnyoneElseDisqualifiedPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietCheckAnyoneElseDisqualifiedPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Landlord');
      await pages.ukvietLandlordDetailsPage.answerLandlordDetails(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatIsYourAddressPage.answerUsePptyAddressProvided();
      break;
    case 'Report disqualified person left property - Multiple tenants - Agent':
      selectedJourney = c.CHECK_PERSON_IS_DISQUALIFIED;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.CHECK_PERSON_IS_DISQUALIFIED));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('04/04/2014');
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietFullNameOfPersonToCheckPage.answerNameOfPersonToCheck(c.B_FULL_NAME);
      expect(await pages.ukvietCheckAnyoneElseDisqualifiedPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietCheckAnyoneElseDisqualifiedPage.answerYesOrNo('Yes');
      expect(await pages.ukvietFullNameOfNextPersonToCheckPage.isTenantDetailAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietFullNameOfNextPersonToCheckPage.answerNameOfNextPersonToCheck(c.C_FULL_NAME);
      await pages.ukvietCheckAnyoneElseDisqualifiedPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Landlord');
      await pages.ukvietLandlordDetailsPage.answerLandlordDetails(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatIsYourAddressPage.answerEnterYourAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      break;
    case 'Request a notice - Multiple tenants - Agent':
      selectedJourney = c.CHECK_PERSON_IS_DISQUALIFIED;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.CHECK_PERSON_IS_DISQUALIFIED));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('05/04/2014');
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietFullNameOfPersonToCheckPage.answerNameOfPersonToCheck(c.B_FULL_NAME);
      expect(await pages.ukvietCheckAnyoneElseDisqualifiedPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietCheckAnyoneElseDisqualifiedPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.answerAgentDetails(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.answerAgentContactAddress(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatIsTheLandlordNamePage.answerEnterNameOfLandlord(c.LANDLORD_NAME);
      await pages.ukvietWhatIsTheLandlordAddressPage.answerLandlordAddress(c.C_ADDRESS_LINE_1, c.C_ADDRESS_LINE_2, c.C_TOWN_OR_CITY, c.C_POSTCODE);
      break;
    case 'Disqualified person left property - Multiple tenants - Checking Landlord':
      selectedJourney = c.CHECK_PERSON_IS_DISQUALIFIED;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.CHECK_PERSON_IS_DISQUALIFIED));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('06/04/2014');
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietFullNameOfPersonToCheckPage.answerNameOfPersonToCheck(c.B_FULL_NAME);
      expect(await pages.ukvietCheckAnyoneElseDisqualifiedPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietCheckAnyoneElseDisqualifiedPage.answerYesOrNo('Yes');
      expect(await pages.ukvietFullNameOfNextPersonToCheckPage.isTenantDetailAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietFullNameOfNextPersonToCheckPage.answerNameOfNextPersonToCheck(c.C_FULL_NAME);
      await pages.ukvietCheckAnyoneElseDisqualifiedPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.answerAgentDetails(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.answerAgentContactAddress(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatIsTheLandlordNamePage.answerEnterNameOfLandlord(c.LANDLORD_NAME);
      await pages.ukvietWhatIsTheLandlordAddressPage.answerUseRentalPptyAddressProvided();
      break;
    case 'Disqualified person left property - Single tenant - Checking Agent':
      selectedJourney = c.CHECK_PERSON_IS_DISQUALIFIED;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.CHECK_PERSON_IS_DISQUALIFIED));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('07/04/2014');
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.assertPageTitleForRequestOrCheck();
      await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietFullNameOfPersonToCheckPage.answerNameOfPersonToCheck(c.B_FULL_NAME);
      expect(await pages.ukvietCheckAnyoneElseDisqualifiedPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietCheckAnyoneElseDisqualifiedPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Landlord');
      await pages.ukvietLandlordDetailsPage.answerLandlordDetails(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatIsYourAddressPage.answerUsePptyAddressProvided();
      break;
    case 'Report disqualified person left property - Multiple tenants - Agent (additional report case)':
      selectedJourney = c.REPORT_DISQUALIFIED_PERSON;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REPORT_DISQUALIFIED_PERSON));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('04/04/2014');
      await pages.ukvietAddressOfPptyPersonHasLeftPage.assertPageTitleForReport();
      await pages.ukvietAddressOfPptyPersonHasLeftPage.answerRenteralAddress(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietNameOfPersonWhoLeftPptyPage.answerEnterNameOfPersonWhoLeft(c.D_FULL_NAME);
      pages.ukvietWhenDidThePersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidThePersonLeavePage.answerWhenDidThePersonLeave('12/12/2024');
      expect(await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.answerYesOrNo('Yes');
      expect(await pages.ukvietNameOfNextPersonWhoLeftPptyPage.isTenantDetailAdded('Tenants who have left')).toBe(true);
      await pages.ukvietNameOfNextPersonWhoLeftPptyPage.answerNameOfNextPersonToCheck(c.C_FULL_NAME);
      pages.ukvietWhenDidThePersonLeavePage.personToLeave(c.C_FULL_NAME);
      await pages.ukvietWhenDidThePersonLeavePage.answerWhenDidThePersonLeave(c.TENANTS_MOVE_OUT_DATE);
      await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Landlord');
      await pages.ukvietLandlordDetailsPage.answerLandlordDetails(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatIsYourAddressPage.answerEnterYourAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      break;
    case 'Report disqualified person left property - Single tenant - Landlord':
      selectedJourney = c.REPORT_DISQUALIFIED_PERSON;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REPORT_DISQUALIFIED_PERSON));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('05/04/2014');
      await pages.ukvietAddressOfPptyPersonHasLeftPage.assertPageTitleForReport();
      await pages.ukvietAddressOfPptyPersonHasLeftPage.answerRenteralAddress(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietNameOfPersonWhoLeftPptyPage.answerEnterNameOfPersonWhoLeft(c.D_FULL_NAME);
      pages.ukvietWhenDidThePersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidThePersonLeavePage.answerWhenDidThePersonLeave('13/12/2024');
      expect(await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.answerAgentDetails(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.answerAgentContactAddress(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatIsTheLandlordNamePage.answerEnterNameOfLandlord(c.LANDLORD_NAME);
      await pages.ukvietWhatIsTheLandlordAddressPage.answerLandlordAddress(c.C_ADDRESS_LINE_1, c.C_ADDRESS_LINE_2, c.C_TOWN_OR_CITY, c.C_POSTCODE);
      break;
    case 'Report disqualified person left property - Multiple tenants - Landlord':
      selectedJourney = c.REPORT_DISQUALIFIED_PERSON;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REPORT_DISQUALIFIED_PERSON));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('06/04/2014');
      await pages.ukvietAddressOfPptyPersonHasLeftPage.assertPageTitleForReport();
      await pages.ukvietAddressOfPptyPersonHasLeftPage.answerRenteralAddress(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietNameOfPersonWhoLeftPptyPage.answerEnterNameOfPersonWhoLeft(c.D_FULL_NAME);
      pages.ukvietWhenDidThePersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidThePersonLeavePage.answerWhenDidThePersonLeave('14/12/2024');
      expect(await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.answerYesOrNo('Yes');
      expect(await pages.ukvietNameOfNextPersonWhoLeftPptyPage.isTenantDetailAdded('Tenants who have left')).toBe(true);
      await pages.ukvietNameOfNextPersonWhoLeftPptyPage.answerNameOfNextPersonToCheck(c.C_FULL_NAME);
      pages.ukvietWhenDidThePersonLeavePage.personToLeave(c.C_FULL_NAME);
      await pages.ukvietWhenDidThePersonLeavePage.answerWhenDidThePersonLeave(c.TENANTS_MOVE_OUT_DATE);
      await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.answerAgentDetails(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.answerAgentContactAddress(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatIsTheLandlordNamePage.answerEnterNameOfLandlord(c.LANDLORD_NAME);
      await pages.ukvietWhatIsTheLandlordAddressPage.answerUseRentalPptyAddressProvided();
      break;
    case 'Report disqualified person left property - Single tenant - Agent':
      selectedJourney = c.REPORT_DISQUALIFIED_PERSON;
      await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REPORT_DISQUALIFIED_PERSON));
      await pages.ukvietNoticeDateToDisqualifiedPersonPage.answerIssueDateForDisqualifiedPerson('07/04/2014');
      await pages.ukvietAddressOfPptyPersonHasLeftPage.assertPageTitleForReport();
      await pages.ukvietAddressOfPptyPersonHasLeftPage.answerRenteralAddress(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietNameOfPersonWhoLeftPptyPage.answerEnterNameOfPersonWhoLeft(c.D_FULL_NAME);
      pages.ukvietWhenDidThePersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidThePersonLeavePage.answerWhenDidThePersonLeave('15/12/2024');
      expect(await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietAnyoneElseDisqualifiedWhoHasLeftPage.answerYesOrNo('No');
      await pages.ukvietWhoAreYouPage.answerWhoAreYou('Landlord');
      await pages.ukvietLandlordDetailsPage.answerLandlordDetails(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatIsYourAddressPage.answerUsePptyAddressProvided();
      break;
    default:
      throw new Error(`Invalid Ukviet scenario: ${description}`);
  }
});

Then('I check my answers for Ukviet - {string}', async ({ pages }, description: string) => {
  const journey = getSelectedJourney();
  void description;
  await pages.ukvietCheckYourAnswersPage.assertSectionsForJourney(journey);
});

Then('I am able to submit the Ukviet questionnaire', async ({ pages }) => {
  const journey = getSelectedJourney();

  if (journey === c.REQUEST_NOTICE) {
    await pages.ukvietCheckYourAnswersPage.answerContinueToDeclaration();
    await pages.ukvietDeclarationPage.submitForm();
    await pages.ukvietConfirmationPage.assertAlertText('Your request has been sent');
    return;
  }

  await pages.ukvietCheckYourAnswersPage.answerConfirmReportSubmission();

  if (journey === c.CHECK_PERSON_IS_DISQUALIFIED) {
    await pages.ukvietConfirmationPage.assertAlertText(
      'Your request to check if a person is still disqualified from renting has been sent.'
    );
    return;
  }

  await pages.ukvietConfirmationPage.assertAlertText(
    'Thank you for letting us know that a disqualified person has left your property.'
  );
});

Then('I am able to navigate back to home page', async ({ pages }) => {
  const journey = getSelectedJourney();

  switch (journey) {
    case c.REQUEST_NOTICE:
      await pages.ukvietDeclarationPage.requestNoticeNavigateToHomePage();
      break;
    case c.CHECK_PERSON_IS_DISQUALIFIED:
      await pages.ukvietDeclarationPage.checkDisqPersonNavigateToHomePage();
      break;
    case c.REPORT_DISQUALIFIED_PERSON:
      await pages.ukvietDeclarationPage.reportSomeoneElseNavigateToHomePage();
      break;
    default:
      throw new Error(`Unsupported journey: ${journey}`);
  }

});

Given('I change the tenancy start date to {string} and continue', async ({ pages }, expectedStartDate: string) => {
  await pages.ukvietCheckYourAnswersPage.answerChangeTenancyStartDate();
  await pages.ukvietWhenDidTenancyStartPage.answerWhenDidTenancyStart(expectedStartDate);
});

Given(
  'I check the tenancy start date is updated to {string} on the Check your answers page',
  async ({ pages }, expectedStartDate: string) => {
    const actual = await pages.ukvietCheckYourAnswersPage.getUpdatedTenancyStartDate();
    expect(actual).toEqual(convertDateWithOrdinalSuffix(expectedStartDate));
  }
);

Then('I see error message displayed for ukvi', async ({ pages }, expectedErrorMessage: string) => {
  const expectedMessages = expectedErrorMessage
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean);
  const actual = await pages.basePage.getErrorSummaryListText();

  expect(actual).toEqual(expectedMessages);
});

Then('I see {string} error message displayed for ukvi', async ({ pages }, expectedErrorMessage: string) => {
  const actual = await pages.basePage.getErrorSummaryListText();
  expect(actual[0]).toEqual(expectedErrorMessage);
});

Then('I see {string} error header message displayed for ukvi', async ({ pages }, expectedErrorMessage: string) => {
  const actual = await pages.basePage.getErrorSummaryHeaderText();
  expect(actual).toEqual(expectedErrorMessage);
});

When('I select a Ukviet journey to start my application and click continue', async ({ pages }) => {
  await pages.ukvietHomePageWhatDoYouWantToDoPage.selectAJourney(getJourneyOptionLabel(c.REQUEST_NOTICE));
});

When('I enter address details and click continue', async ({ pages }) => {
  await pages.ukvietWhatIsTheAddressOfRentalPptyPage.answerRenterAddress(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
});

When('I enter tenancy start date {string} and click continue', async ({ pages }, date: string) => {
  await pages.ukvietWhenDidTenancyStartPage.answerWhenDidTenancyStart(date);
});

When("I enter the person's name and click continue", async ({ pages }) => {
  await pages.ukvietNameOfPersonDisqualifiedFromRentingPage.answerEnterNameOfPersonDisqualified(c.FULL_NAME);
});

When('I enter landlord address details and click continue', async ({ pages }) => {
  await pages.ukvietLandlordDetailsPage.answerLandlordDetails(c.LANDLORD_NAME, c.COMPANY_NAME, c.LANDLORD_EMAIL, c.TELEPHONE);
});

When('I select who you are {string} and click continue', async ({ pages }, whoAreYou: string) => {
  await pages.ukvietWhoAreYouPage.answerWhoAreYou(whoAreYou === c.AGENT ? 'Agent acting on behalf of a landlord' : c.LANDLORD);
});

When('I select {string} to other tenants disqualified from renting the property and click continue',
  async ({ pages }, answer: 'Yes' | 'No') => {
    await pages.ukvietOtherDisqualifiedTenantsPage.answerYesOrNo(answer);
  }
);

When("I answer What's your address and click continue", async ({ pages }) => {
  await pages.ukvietWhatIsYourAddressPage.answerUsePptyAddressProvided();
});

When('I select continue', async ({ pages }) => {
  await pages.basePage.clickContinueButton();
});

When('I am on the Check your answers page', async ({ pages }) => {
  const isVisible = await pages.ukvietCheckYourAnswersPage.isCheckYourAnsHeaderTextDisplayed();
  expect(isVisible).toBe(true);
});

function getSelectedJourney(): UkvietJourney {
  if (!selectedJourney) {
    throw new Error('No Ukviet scenario has been set. Fill out the Ukviet questionnaire first.');
  }
  return selectedJourney;
}

function getJourneyOptionLabel(journey: UkvietJourney): string {
  switch (journey) {
    case c.REQUEST_NOTICE:
      return 'Request a Notice of Letting to a Disqualified Person from the Home Office';
    case c.CHECK_PERSON_IS_DISQUALIFIED:
      return 'Check if a person living in your property is still disqualified from renting';
    case c.REPORT_DISQUALIFIED_PERSON:
      return 'Report that a disqualified person has left your property';
    default:
      throw new Error(`Unknown journey: ${journey}`);
  }
}

