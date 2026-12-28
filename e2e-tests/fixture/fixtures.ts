import { test as base } from 'playwright-bdd';
import { basePage } from '../pages/base-page';
import { ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage } from '../pages/ukviet-whats-the-address-of-the-property-the-person-has-left-page';
import { ukvietAgentDetailsPage } from '../pages/ukviet-agent-details-page';
import { ukvietAgentsContactAddressPage } from '../pages/ukviet-agents-contact-address-page';
import { ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage } from '../pages/ukviet-is-there-anyone-else-listed-on-the-same-notice-of-letting-to-a-disqualified-person-who-has-left-the-property-page';
import { ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage } from '../pages/ukviet-is-there-anyone-else-listed-on-the-same-notice-of-letting-to-a-disqualified-person-that-youd-like-to-check-page';
import { ukvietCheckYourAnswersPage } from '../pages/ukviet-check-your-answers-page';
import { ukvietReportSentPage } from '../pages/ukviet-report-sent-page';
import { ukvietDeclarationPage } from '../pages/ukviet-declaration-page';
import { ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage } from '../pages/ukviet-whats-the-full-name-of-the-next-person-that-youd-like-to-check-page';
import { ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage } from '../pages/ukviet-whats-the-full-name-of-the-person-that-youd-like-to-check-page';
import { ukvietWhatDoYouWantToDoPage } from '../pages/ukviet-what-do-you-want-to-do-page';
import { ukvietLandlordDetailsPage } from '../pages/ukviet-landlord-details-page';
import { ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage } from '../pages/ukviet-whats-the-name-of-the-next-person-you-think-is-disqualified-from-renting-page';
import { ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage } from '../pages/ukviet-whats-the-name-of-the-next-person-who-left-the-property-page';
import { ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage } from '../pages/ukviet-whats-the-name-of-the-person-you-think-is-disqualified-from-renting-page';
import { ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage } from '../pages/ukviet-whats-the-name-of-the-person-who-left-the-property-page';
import { ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage } from '../pages/ukviet-what-was-the-date-of-issue-for-the-notice-of-letting-to-a-disqualified-person-page';
import { ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage } from '../pages/ukviet-are-there-other-tenants-at-the-same-property-who-you-think-may-also-be-disqualified-from-renting-page';
import { ukvietCanYouProvideMoreInformationOnPersonPage } from '../pages/ukviet-can-you-provide-more-information-on-person-page';
import { ukvietWhatsTheAddressOfTheRentalPropertyPage } from '../pages/ukviet-whats-the-address-of-the-rental-property-page';
import { ukvietWhatsTheLandlordsAddressPage } from '../pages/ukviet-whats-the-landlords-address-page';
import { ukvietWhatsTheLandlordsNamePage } from '../pages/ukviet-whats-the-landlords-name-page';
import { ukvietWhatsYourAddressPage } from '../pages/ukviet-whats-your-address-page';
import { ukvietWhenDidTheTenancyStartPage } from '../pages/ukviet-when-did-the-tenancy-start-page';
import { ukvietWhenDidPersonLeavePage } from '../pages/ukviet-when-did-person-leave-page';
import { ukvietWhoAreYouPage } from '../pages/ukviet-who-are-you-page';

type Pages = {
  basePage: basePage;
  ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage: ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage;
  ukvietAgentDetailsPage: ukvietAgentDetailsPage;
  ukvietAgentsContactAddressPage: ukvietAgentsContactAddressPage;
  ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage: ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage;
  ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage: ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage;
  ukvietCheckYourAnswersPage: ukvietCheckYourAnswersPage;
  ukvietReportSentPage: ukvietReportSentPage;
  ukvietDeclarationPage: ukvietDeclarationPage;
  ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage: ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage;
  ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage: ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage;
  ukvietWhatDoYouWantToDoPage: ukvietWhatDoYouWantToDoPage;
  ukvietLandlordDetailsPage: ukvietLandlordDetailsPage;
  ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage: ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage;
  ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage: ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage;
  ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage: ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage;
  ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage: ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage;
  ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage: ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage;
  ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage: ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage;
  ukvietCanYouProvideMoreInformationOnPersonPage: ukvietCanYouProvideMoreInformationOnPersonPage;
  ukvietWhatsTheAddressOfTheRentalPropertyPage: ukvietWhatsTheAddressOfTheRentalPropertyPage;
  ukvietWhatsTheLandlordsAddressPage: ukvietWhatsTheLandlordsAddressPage;
  ukvietWhatsTheLandlordsNamePage: ukvietWhatsTheLandlordsNamePage;
  ukvietWhatsYourAddressPage: ukvietWhatsYourAddressPage;
  ukvietWhenDidTheTenancyStartPage: ukvietWhenDidTheTenancyStartPage;
  ukvietWhenDidPersonLeavePage: ukvietWhenDidPersonLeavePage;
  ukvietWhoAreYouPage: ukvietWhoAreYouPage;
};

export const test = base.extend<{ pages: Pages }>({
  pages: async ({ page }, use) => {
    await use({
      basePage: new basePage(page),
      ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage: new ukvietWhatsTheAddressOfThePropertyThePersonHasLeftPage(page),
      ukvietAgentDetailsPage: new ukvietAgentDetailsPage(page),
      ukvietAgentsContactAddressPage: new ukvietAgentsContactAddressPage(page),
      ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage: new ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonWhoHasLeftThePropertyPage(page),
      ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage: new ukvietIsThereAnyoneElseListedOnTheSameNoticeOfLettingToADisqualifiedPersonThatYoudLikeToCheckPage(page),
      ukvietCheckYourAnswersPage: new ukvietCheckYourAnswersPage(page),
      ukvietReportSentPage: new ukvietReportSentPage(page),
      ukvietDeclarationPage: new ukvietDeclarationPage(page),
      ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage: new ukvietWhatsTheFullNameOfTheNextPersonThatYoudLikeToCheckPage(page),
      ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage: new ukvietWhatsTheFullNameOfThePersonThatYoudLikeToCheckPage(page),
      ukvietWhatDoYouWantToDoPage: new ukvietWhatDoYouWantToDoPage(page),
      ukvietLandlordDetailsPage: new ukvietLandlordDetailsPage(page),
      ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage: new ukvietWhatsTheNameOfTheNextPersonYouThinkIsDisqualifiedFromRentingPage(page),
      ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage: new ukvietWhatsTheNameOfTheNextPersonWhoLeftThePropertyPage(page),
      ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage: new ukvietWhatsTheNameOfThePersonYouThinkIsDisqualifiedFromRentingPage(page),
      ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage: new ukvietWhatsTheNameOfThePersonWhoLeftThePropertyPage(page),
      ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage: new ukvietWhatWasTheDateOfIssueForTheNoticeOfLettingToADisqualifiedPersonPage(page),
      ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage: new ukvietAreThereOtherTenantsAtTheSamePropertyWhoYouThinkMayAlsoBeDisqualifiedFromRentingPage(page),
      ukvietCanYouProvideMoreInformationOnPersonPage: new ukvietCanYouProvideMoreInformationOnPersonPage(page),
      ukvietWhatsTheAddressOfTheRentalPropertyPage: new ukvietWhatsTheAddressOfTheRentalPropertyPage(page),
      ukvietWhatsTheLandlordsAddressPage: new ukvietWhatsTheLandlordsAddressPage(page),
      ukvietWhatsTheLandlordsNamePage: new ukvietWhatsTheLandlordsNamePage(page),
      ukvietWhatsYourAddressPage: new ukvietWhatsYourAddressPage(page),
      ukvietWhenDidTheTenancyStartPage: new ukvietWhenDidTheTenancyStartPage(page),
      ukvietWhenDidPersonLeavePage: new ukvietWhenDidPersonLeavePage(page),
      ukvietWhoAreYouPage: new ukvietWhoAreYouPage(page),
    });
  },
});

export const expect = test.expect;
