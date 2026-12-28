@UkvietRegression
Feature: UKVIET - UkVI Ending of Tenancy

  Scenario Outline: UKVIET Ending of Tenancy 1 - E2E
    Given I visit the Ukviet ending of tenancy page
    When I fill out my answers for the Ukviet questionnaire "<Journey Description>"
    Then I check my answers for Ukviet - "<Journey Description>"
    When I choose to submit the Ukviet questionnaire "<Journey Description>"
    Then I am navigated to "<Page name>" page
    And I am able to navigate back to home page for "<Journey Description>"
    Then I am navigated to "What do you want to do?" page

    Examples:
      | Journey Description                                                                                                  | Page name                                                                           |
      | T1: Request a Notice of Letting to a Disqualified Person from the Home Office - Multiple tenants - Landlord          | Your request has been sent                                                          |
      | T2: Request a Notice of Letting to a Disqualified Person from the Home Office - Single tenant - Agent                | Your request has been sent                                                          |
      | T3: Request a Notice of Letting to a Disqualified Person from the Home Office - Single tenant - Landlord             | Your request has been sent                                                          |
      | T4: Check if a person living in your property is still disqualified from renting - Multiple tenants - Checking Agent | Your request to check if a person is still disqualified from renting has been sent. |
      | T5: Check if a person living in your property is still disqualified from renting - Multiple tenants - Agent          | Your request to check if a person is still disqualified from renting has been sent. |

  Scenario Outline: UKVIET Ending of Tenancy 2 - E2E
    Given I visit the Ukviet ending of tenancy page
    When I fill out my answers for the Ukviet questionnaire "<Journey Description>"
    Then I check my answers for Ukviet - "<Journey Description>"
    When I choose to submit the Ukviet questionnaire "<Journey Description>"
    Then I am navigated to "<Page name>" page
    And I am able to navigate back to home page for "<Journey Description>"
    Then I am navigated to "What do you want to do?" page

    Examples:
      | Journey Description                                                                                                              | Page name                                                                           |
      | T6: Check if a person living in your property is still disqualified from renting - Multiple tenants - Agent                      | Your request to check if a person is still disqualified from renting has been sent. |
      | T7: Check if a person living in your property is still disqualified from renting - Multiple tenants - Checking Landlord          | Your request to check if a person is still disqualified from renting has been sent. |
      | T8: Check if a person living in your property is still disqualified from renting - Single tenant - Checking Agent                | Your request to check if a person is still disqualified from renting has been sent. |
      | T9: Report that a disqualified person has left your property - Left property - Multiple tenants - Agent (additional report case) | Thank you for letting us know that a disqualified person has left your property.    |
      | T10: Report that a disqualified person has left your property - Left property - Single tenant - Landlord                         | Thank you for letting us know that a disqualified person has left your property.    |
      | T11: Report that a disqualified person has left your property - Left property - Multiple tenants - Landlord                      | Thank you for letting us know that a disqualified person has left your property.    |
      | T12: Report that a disqualified person has left your property - Left property - Single tenant - Agent                            | Thank you for letting us know that a disqualified person has left your property.    |

  Scenario: UKVIET Ending of Tenancy - Change your answers in Check answers page
    Given I visit the Ukviet ending of tenancy page
    When I fill out my answers for the Ukviet questionnaire "T1: Request a Notice of Letting to a Disqualified Person from the Home Office - Multiple tenants - Landlord"
    Then I check my answers for Ukviet - "T1: Request a Notice of Letting to a Disqualified Person from the Home Office - Multiple tenants - Landlord"
    When I change the tenancy start date to "18/10/2022" and continue
    Then I check the tenancy start date is updated to "18/10/2022" on the Check your answers page
    When I choose to submit the Ukviet questionnaire "T1: Request a Notice of Letting to a Disqualified Person from the Home Office - Multiple tenants - Landlord"
    Then I am navigated to "Your request has been sent" page
