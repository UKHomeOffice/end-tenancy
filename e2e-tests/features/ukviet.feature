@UkvietRegression
Feature: UKVIET - UkVI Ending of Tenancy

  Scenario Outline: UKVIET Ending of Tenancy 1 - E2E
    Given I visit the Ukviet ending of tenancy page
    When I fill out my answers for the Ukviet questionnaire "<Description>"
    Then I check my answers for Ukviet - "<Description>"
    And I am able to submit the Ukviet questionnaire

    Examples:
      | Description                                                           |
      | Request a notice - Multiple tenants - Landlord                        |
      | Request a notice - Single tenant - Agent                              |
      | Request a notice - Single tenant - Landlord                           |
      | Disqualified person left property - Multiple tenants - Checking Agent |
      | Report disqualified person left property - Multiple tenants - Agent   |

  Scenario Outline: UKVIET Ending of Tenancy 2 - E2E
    Given I visit the Ukviet ending of tenancy page
    When I fill out my answers for the Ukviet questionnaire "<Description>"
    Then I check my answers for Ukviet - "<Description>"
    And I am able to submit the Ukviet questionnaire

    Examples:
      | Description                                                                                  |
      | Request a notice - Multiple tenants - Agent                                                  |
      | Disqualified person left property - Multiple tenants - Checking Landlord                     |
      | Disqualified person left property - Single tenant - Checking Agent                           |
      | Report disqualified person left property - Multiple tenants - Agent (additional report case) |
      | Report disqualified person left property - Single tenant - Landlord                          |
      | Report disqualified person left property - Multiple tenants - Landlord                       |
      | Report disqualified person left property - Single tenant - Agent                             |

  Scenario: UKVIET Ending of Tenancy - Change your answers in Check answers page
    Given I visit the Ukviet ending of tenancy page
    When I fill out my answers for the Ukviet questionnaire "Request a notice - Multiple tenants - Landlord"
    Then I check my answers for Ukviet - "Request a notice - Multiple tenants - Landlord"
    When I change the tenancy start date to "18/10/2022" and continue
    Then I check the tenancy start date is updated to "18/10/2022" on the Check your answers page
    And I am able to submit the Ukviet questionnaire

  Scenario Outline: UKVIET Navigate to home page <Description>
    Given I visit the Ukviet ending of tenancy page
    When I fill out my answers for the Ukviet questionnaire "<Description>"
    Then I check my answers for Ukviet - "<Description>"
    And I am able to submit the Ukviet questionnaire
    And I am able to navigate back to home page

    Examples:
      | Description                                                                                  |
      | Request a notice - Multiple tenants - Landlord                                               |
      | Disqualified person left property - Multiple tenants - Checking Landlord                     |
      | Report disqualified person left property - Multiple tenants - Agent (additional report case) |
