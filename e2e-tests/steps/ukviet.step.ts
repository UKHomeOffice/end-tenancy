import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import { convertDateWithOrdinalSuffix } from '../pages/base-page';

export const { Given, When, Then } = createBdd(test);

Given('I visit the Ukviet ending of tenancy page', async ({ pages }) => {
  await pages.ukvietWhatDoYouWantToDoPage.openUkvietHomePage();
});

When('I fill out my answers for the Ukviet questionnaire {string}', async ({ pages }, journeyDescription: string) => {
  switch (journeyDescription) {
    case 'T1: Request a Notice of Letting to a Disqualified Person from the Home Office - Multiple tenants - Landlord':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REQUEST_NOTICE);
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhenDidTheTenancyStartPage.completeWhenDidTheTenancyStartPage('11/11/2014');
      await pages.ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage.completeWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage(c.FULL_NAME);
      pages.ukvietCanYouProvideMoreInformationOnPersonPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietCanYouProvideMoreInformationOnPersonPage.completeCanYouProvideMoreInformationOnPersonPage(c.DOB_1978, c.NATIONALITY);
      expect(await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.isTenantDetailAdded('Tenants')).toBe(true);
      await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.completeAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage('Yes');
      await pages.ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage.completeWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage(c.FULL_NAME);
      pages.ukvietCanYouProvideMoreInformationOnPersonPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietCanYouProvideMoreInformationOnPersonPage.completeCanYouProvideMoreInformationOnPersonPage(c.DOB_1978, c.NATIONALITY);
      await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.completeAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Landlord');
      await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatsYourAddressPage.completeWhatsYourAddressPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      break;
    case 'T2: Request a Notice of Letting to a Disqualified Person from the Home Office - Single tenant - Agent':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REQUEST_NOTICE);
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhenDidTheTenancyStartPage.completeWhenDidTheTenancyStartPage('12/11/2014');
      await pages.ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage.completeWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage(c.FULL_NAME);
      pages.ukvietCanYouProvideMoreInformationOnPersonPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietCanYouProvideMoreInformationOnPersonPage.completeCanYouProvideMoreInformationOnPersonPage(c.DOB_1978, c.NATIONALITY);
      expect(await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.isTenantDetailAdded('Tenants')).toBe(true);
      await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.completeAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.completeAgentDetailsPage(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.completeAgentsContactAddressPage(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatsTheLandlordsNamePage.completeWhatsTheLandlordsNamePage(c.LANDLORD_NAME);
      await pages.ukvietWhatsTheLandlordsAddressPage.completeWhatsTheLandlordsAddressPage(c.C_ADDRESS_LINE_1, c.C_ADDRESS_LINE_2, c.C_TOWN_OR_CITY, c.C_POSTCODE);
      break;
    case 'T3: Request a Notice of Letting to a Disqualified Person from the Home Office - Single tenant - Landlord':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REQUEST_NOTICE);
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhenDidTheTenancyStartPage.completeWhenDidTheTenancyStartPage('13/11/2014');
      await pages.ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage.completeWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage(c.FULL_NAME);
      pages.ukvietCanYouProvideMoreInformationOnPersonPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietCanYouProvideMoreInformationOnPersonPage.completeCanYouProvideMoreInformationOnPersonPage(c.DOB_1978, c.NATIONALITY);
      expect(await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.isTenantDetailAdded('Tenants')).toBe(true);
      await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.completeAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage('Yes');
      await pages.ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage.completeWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage(c.FULL_NAME);
      pages.ukvietCanYouProvideMoreInformationOnPersonPage.personDisqualified(c.FULL_NAME);
      await pages.ukvietCanYouProvideMoreInformationOnPersonPage.completeCanYouProvideMoreInformationOnPersonPage(c.DOB_1978, c.NATIONALITY);
      await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.completeAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.completeAgentDetailsPage(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.completeAgentsContactAddressPage(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatsTheLandlordsNamePage.completeWhatsTheLandlordsNamePage(c.LANDLORD_NAME);
      await pages.ukvietWhatsTheLandlordsAddressPage.completeWhatsTheLandlordsAddressPageUsingRentalPropertyAddressProvided();
      break;
    case 'T4: Check if a person living in your property is still disqualified from renting - Multiple tenants - Checking Agent':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.CHECK_PERSON_IS_DISQUALIFIED);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('07/04/2014');
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage.completeWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage(c.B_FULL_NAME);
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Landlord');
      await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatsYourAddressPage.completeWhatsYourAddressPageUsingPropertyAddressProvided();
      break;
    case 'T5: Check if a person living in your property is still disqualified from renting - Multiple tenants - Agent':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.CHECK_PERSON_IS_DISQUALIFIED);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('04/04/2014');
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage.completeWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage(c.B_FULL_NAME);
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage('Yes');
      await pages.ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage.completeWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage(c.C_FULL_NAME);
      expect(await pages.ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage.isTenantDetailAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Landlord');
      await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatsYourAddressPage.completeWhatsYourAddressPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      break;
    case 'T6: Check if a person living in your property is still disqualified from renting - Multiple tenants - Agent':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.CHECK_PERSON_IS_DISQUALIFIED);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('05/04/2014');
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage.completeWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage(c.B_FULL_NAME);
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.completeAgentDetailsPage(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.completeAgentsContactAddressPage(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatsTheLandlordsNamePage.completeWhatsTheLandlordsNamePage(c.LANDLORD_NAME);
      await pages.ukvietWhatsTheLandlordsAddressPage.completeWhatsTheLandlordsAddressPage(c.C_ADDRESS_LINE_1, c.C_ADDRESS_LINE_2, c.C_TOWN_OR_CITY, c.C_POSTCODE);
      break;
    case 'T7: Check if a person living in your property is still disqualified from renting - Multiple tenants - Checking Landlord':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.CHECK_PERSON_IS_DISQUALIFIED);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('06/04/2014');
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage.completeWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage(c.B_FULL_NAME);
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage('Yes');
      expect(await pages.ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage.isTenantDetailAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage.completeWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage(c.C_FULL_NAME);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.completeAgentDetailsPage(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.completeAgentsContactAddressPage(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatsTheLandlordsNamePage.completeWhatsTheLandlordsNamePage(c.LANDLORD_NAME);
      await pages.ukvietWhatsTheLandlordsAddressPage.completeWhatsTheLandlordsAddressPageUsingRentalPropertyAddressProvided();
      break;
    case 'T8: Check if a person living in your property is still disqualified from renting - Single tenant - Checking Agent':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.CHECK_PERSON_IS_DISQUALIFIED);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('07/04/2014');
      await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      await pages.ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage.completeWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage(c.B_FULL_NAME);
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.isTenantToCheckAdded('Tenants you are checking')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Landlord');
      await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatsYourAddressPage.completeWhatsYourAddressPageUsingPropertyAddressProvided();
      break;
    case 'T9: Report that a disqualified person has left your property - Left property - Multiple tenants - Agent (additional report case)':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REPORT_DISQUALIFIED_PERSON);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('04/04/2014');
      await pages.ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage.completeWhatsTheAddressOfThePropertyThePersonHasLeftPage(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage.completeWhatsTheNameOfThePersonWhoLeftThePropertyPage(c.D_FULL_NAME);
      pages.ukvietWhenDidPersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidPersonLeavePage.completeWhenDidPersonLeavePage('12/12/2024');
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage('Yes');
      expect(await pages.ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage.isTenantDetailAdded('Tenants who have left')).toBe(true);
      await pages.ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage.completeWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage(c.C_FULL_NAME);
      pages.ukvietWhenDidPersonLeavePage.personToLeave(c.C_FULL_NAME);
      await pages.ukvietWhenDidPersonLeavePage.completeWhenDidPersonLeavePage(c.TENANTS_MOVE_OUT_DATE);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Landlord');
      await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatsYourAddressPage.completeWhatsYourAddressPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
      break;
    case 'T10: Report that a disqualified person has left your property - Left property - Single tenant - Landlord':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REPORT_DISQUALIFIED_PERSON);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('05/04/2014');
      await pages.ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage.completeWhatsTheAddressOfThePropertyThePersonHasLeftPage(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage.completeWhatsTheNameOfThePersonWhoLeftThePropertyPage(c.D_FULL_NAME);
      pages.ukvietWhenDidPersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidPersonLeavePage.completeWhenDidPersonLeavePage('13/12/2024');
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.completeAgentDetailsPage(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.completeAgentsContactAddressPage(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatsTheLandlordsNamePage.completeWhatsTheLandlordsNamePage(c.LANDLORD_NAME);
      await pages.ukvietWhatsTheLandlordsAddressPage.completeWhatsTheLandlordsAddressPage(c.C_ADDRESS_LINE_1, c.C_ADDRESS_LINE_2, c.C_TOWN_OR_CITY, c.C_POSTCODE);
      break;
    case 'T11: Report that a disqualified person has left your property - Left property - Multiple tenants - Landlord':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REPORT_DISQUALIFIED_PERSON);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('06/04/2014');
      await pages.ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage.completeWhatsTheAddressOfThePropertyThePersonHasLeftPage(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage.completeWhatsTheNameOfThePersonWhoLeftThePropertyPage(c.D_FULL_NAME);
      pages.ukvietWhenDidPersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidPersonLeavePage.completeWhenDidPersonLeavePage('14/12/2024');
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage('Yes');
      expect(await pages.ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage.isTenantDetailAdded('Tenants who have left')).toBe(true);
      await pages.ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage.completeWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage(c.C_FULL_NAME);
      pages.ukvietWhenDidPersonLeavePage.personToLeave(c.C_FULL_NAME);
      await pages.ukvietWhenDidPersonLeavePage.completeWhenDidPersonLeavePage(c.TENANTS_MOVE_OUT_DATE);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Agent acting on behalf of a landlord');
      await pages.ukvietAgentDetailsPage.completeAgentDetailsPage(c.LANDLORD_AGENT_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietAgentsContactAddressPage.completeAgentsContactAddressPage(c.B_ADDRESS_LINE_1, c.B_ADDRESS_LINE_2, c.B_TOWN_OR_CITY, c.B_POSTCODE);
      await pages.ukvietWhatsTheLandlordsNamePage.completeWhatsTheLandlordsNamePage(c.LANDLORD_NAME);
      await pages.ukvietWhatsTheLandlordsAddressPage.completeWhatsTheLandlordsAddressPageUsingRentalPropertyAddressProvided();
      break;
    case 'T12: Report that a disqualified person has left your property - Left property - Single tenant - Agent':
      await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REPORT_DISQUALIFIED_PERSON);
      await pages.ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage.completeWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage('07/04/2014');
      await pages.ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage.completeWhatsTheAddressOfThePropertyThePersonHasLeftPage(c.D_ADDRESS_LINE_1, c.D_ADDRESS_LINE_2, c.D_TOWN_OR_CITY, c.D_POSTCODE);
      await pages.ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage.completeWhatsTheNameOfThePersonWhoLeftThePropertyPage(c.D_FULL_NAME);
      pages.ukvietWhenDidPersonLeavePage.personToLeave(c.D_FULL_NAME);
      await pages.ukvietWhenDidPersonLeavePage.completeWhenDidPersonLeavePage('15/12/2024');
      expect(await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.isTenantToCheckAdded('Tenants who have left')).toBe(true);
      await pages.ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage.completeIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage('No');
      await pages.ukvietWhoAreYouPage.completeWhoAreYouPage('Landlord');
      await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(c.LANDLORD_NAME, c.COMPANY_NAME, c.SAS_HOF_EMAIL, c.TELEPHONE);
      await pages.ukvietWhatsYourAddressPage.completeWhatsYourAddressPageUsingPropertyAddressProvided();
      break;
    default:
      throw new Error(`Invalid Ukviet scenario: ${journeyDescription}`);
  }
});

Then('I check my answers for Ukviet - {string}', async ({ pages }, journey: string) => {
  await pages.ukvietCheckYourAnswersPage.assertSectionsForJourney(journey);
});

When('I choose to submit the Ukviet questionnaire {string}', async ({ pages }, journey: string) => {
  if (journey.includes(c.REQUEST_NOTICE)) {
    await pages.ukvietCheckYourAnswersPage.completeCheckYourAnswersPageContinueToDeclaration();
    await pages.ukvietDeclarationPage.submitForm();
  } else {
    await pages.ukvietCheckYourAnswersPage.completeCheckYourAnswersPageConfirmReportSubmission();
  }
});

Then('I am navigated to {string} page', async ({ pages }, expectedPageHeaderText: string) => {
  const actualPageHeaderTextLocator = pages.basePage.headerText;
  await expect(actualPageHeaderTextLocator).toHaveText(expectedPageHeaderText);
});

Then('I am able to navigate back to home page for {string}', async ({ pages }, journey: string) => {
  if (journey.includes(c.REQUEST_NOTICE)) {
    await pages.ukvietDeclarationPage.requestNoticeNavigateToHomePage();
  }
  else if (journey.includes(c.CHECK_PERSON_IS_DISQUALIFIED)) {
    await pages.ukvietDeclarationPage.checkDisqPersonNavigateToHomePage();
  }
  else if (journey.includes(c.REPORT_DISQUALIFIED_PERSON)) {
    await pages.ukvietDeclarationPage.reportSomeoneElseNavigateToHomePage();
  } else {
    throw new Error(`Unsupported journey: ${journey}`);
  }
});

Given('I change the tenancy start date to {string} and continue', async ({ pages }, expectedStartDate: string) => {
  await pages.ukvietCheckYourAnswersPage.completeCheckYourAnswersPageChangeTenancyStartDate();
  await pages.ukvietWhenDidTheTenancyStartPage.completeWhenDidTheTenancyStartPage(expectedStartDate);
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
  await pages.ukvietWhatDoYouWantToDoPage.completeWhatDoYouWantToDoPage(c.REQUEST_NOTICE);
});

When('I enter address details and click continue', async ({ pages }) => {
  await pages.ukvietWhatsTheAddressOfTheRentalPropertyPage.completeWhatsTheAddressOfTheRentalPropertyPage(c.ADDRESS_LINE_1, c.ADDRESS_LINE_2, c.TOWN_OR_CITY, c.POSTCODE);
});

When('I enter tenancy start date {string} and click continue', async ({ pages }, date: string) => {
  await pages.ukvietWhenDidTheTenancyStartPage.completeWhenDidTheTenancyStartPage(date);
});

When("I enter the person's name and click continue", async ({ pages }) => {
  await pages.ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage.completeWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage(c.FULL_NAME);
});

When('I enter landlord address details and click continue', async ({ pages }) => {
  await pages.ukvietLandlordDetailsPage.completeLandlordDetailsPage(c.LANDLORD_NAME, c.COMPANY_NAME, c.LANDLORD_EMAIL, c.TELEPHONE);
});

When('I select who you are {string} and click continue', async ({ pages }, whoAreYou: string) => {
  await pages.ukvietWhoAreYouPage.completeWhoAreYouPage(whoAreYou === c.AGENT ? 'Agent acting on behalf of a landlord' : c.LANDLORD);
});

When('I select {string} to other tenants disqualified from renting the property and click continue',
  async ({ pages }, answer: 'Yes' | 'No') => {
    await pages.ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage.completeAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage(answer);
  }
);

When("I answer What's your address and click continue", async ({ pages }) => {
  await pages.ukvietWhatsYourAddressPage.completeWhatsYourAddressPageUsingPropertyAddressProvided();
});

When('I select continue', async ({ pages }) => {
  await pages.basePage.clickContinueButton();
});

When('I am on the Check your answers page', async ({ pages }) => {
  const isVisible = await pages.ukvietCheckYourAnswersPage.isCheckYourAnsHeaderTextDisplayed();
  expect(isVisible).toBe(true);
});
