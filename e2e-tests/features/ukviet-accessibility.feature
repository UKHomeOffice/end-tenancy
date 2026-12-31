@UkvietAccessibilityTest
Feature: UKVIET accessibility

  Scenario: Accessibility - request a notice for multiple tenants as an agent
    Given I visit the Ukviet ending of tenancy page
# What do you want to do?
    Then the "What do you want to do?" UKVIET page should have no accessibility violations
    When I choose the UKVIET option "Request a Notice of Letting to a Disqualified Person from the Home Office"
# What’s the address of the rental property?
    Then the "What’s the address of the rental property?" UKVIET page should have no accessibility violations
    When I enter UKVIET property address "100", "Tenth St", "HULL", "M11 1HH"
# When did the tenancy start?
    Then the "When did the tenancy start?" UKVIET page should have no accessibility violations
    When I enter tenancy start date "11/11/2014" and click continue
# What’s the name of the person you think is disqualified from renting?
    Then the "What’s the name of the person you think is disqualified from renting?" UKVIET page should have no accessibility violations
    When I enter UKVIET "request" person name "Alex Test"
# Can you provide more information on Alex Test?
    Then the "Can you provide more information on Alex Test?" UKVIET page should have no accessibility violations
    When I provide UKVIET information for "Alex Test" with date of birth "01/01/1978" and nationality "Spain"
# Are there other tenants at the same property who you think may also be disqualified from renting?
    Then the "Are there other tenants at the same property who you think may also be disqualified from renting?" UKVIET page should have no accessibility violations
    When I select "Yes" to other tenants disqualified from renting the property and click continue
# What’s the name of the next person you think is disqualified from renting?
    Then the "What’s the name of the next person you think is disqualified from renting?" UKVIET page should have no accessibility violations
    When I enter UKVIET "next request" person name "Sam Test"
# Can you provide more information on Sam Test?
    Then the "Can you provide more information on Sam Test?" UKVIET page should have no accessibility violations
    When I provide UKVIET information for "Sam Test" with date of birth "01/01/1978" and nationality "Spain"
# Are there other tenants at the same property who you think may also be disqualified from renting?
    Then the "Are there other tenants at the same property who you think may also be disqualified from renting?" UKVIET page should have no accessibility violations
    When I select "No" to other tenants disqualified from renting the property and click continue
# Who are you?
    Then the "Who are you?" UKVIET page should have no accessibility violations
    When I select who you are "Agent" and click continue
# Agent details
    Then the "Agent details" UKVIET page should have no accessibility violations
    When I complete UKVIET agent details with name "HOF LandLord Agent", company "Test UK Ltd", email "SAS HOF EMAIL" and phone "01616699548"
# Agent’s contact address
    Then the "Agent’s contact address" UKVIET page should have no accessibility violations
    When I complete the UKVIET agent address with "89", "HOF St", "Leeds", "L22 2LL"
# What’s the landlord’s name?
    Then the "What’s the landlord’s name?" UKVIET page should have no accessibility violations
    When I enter the UKVIET landlord name "HOF LandLord"
# What’s the landlord's address?
    Then the "What’s the landlord's address?" UKVIET page should have no accessibility violations
    When I complete the UKVIET landlord address with "44", "Test St", "Surrey", "GU27 1LX"
# Check your answers
    Then the "Check your answers" UKVIET page should have no accessibility violations
    When I continue to the UKVIET declaration
# Declaration
    Then the "Declaration" UKVIET page should have no accessibility violations
    When I submit the UKVIET notice request using the mock service
# Your request has been sent
    Then the "Your request has been sent" UKVIET page should have no accessibility violations
#
#
#
#***************************************************************************************************
  Scenario: Accessibility - check multiple people as a landlord
    Given I visit the Ukviet ending of tenancy page
# What do you want to do?
    Then the "What do you want to do?" UKVIET page should have no accessibility violations
    When I choose the UKVIET option "Check if a person living in your property is still disqualified from renting"
# What was the date of issue for the Notice of Letting to a Disqualified Person?
    Then the "What was the date of issue for the Notice of Letting to a Disqualified Person?" UKVIET page should have no accessibility violations
    When I enter the UKVIET notice issue date "07/04/2014"
# What’s the address of the rental property?
    Then the "What’s the address of the rental property?" UKVIET page should have no accessibility violations
    When I enter UKVIET property address "100", "Tenth St", "HULL", "M11 1HH"
# What’s the full name of the person that you’d like to check?
    Then the "What’s the full name of the person that you’d like to check?" UKVIET page should have no accessibility violations
    When I enter UKVIET "check" person name "Alex Test"
# Is there anyone else listed on the same Notice of Letting to a Disqualified Person that you’d like to check?
    Then the "Is there anyone else listed on the same Notice of Letting to a Disqualified Person that you’d like to check?" UKVIET page should have no accessibility violations
    When I choose the UKVIET option "Yes"
# What’s the full name of the next person that you’d like to check?
    Then the "What’s the full name of the next person that you’d like to check?" UKVIET page should have no accessibility violations
    When I enter UKVIET "next check" person name "Sam Test"
# Is there anyone else listed on the same Notice of Letting to a Disqualified Person that you’d like to check?
    Then the "Is there anyone else listed on the same Notice of Letting to a Disqualified Person that you’d like to check?" UKVIET page should have no accessibility violations
    When I choose the UKVIET option "No"
# Who are you?
    Then the "Who are you?" UKVIET page should have no accessibility violations
    When I select who you are "Landlord" and click continue
# Landlord details
    Then the "Landlord details" UKVIET page should have no accessibility violations
    When I complete UKVIET landlord details with name "HOF LandLord", company "Test UK Ltd", email "SAS HOF EMAIL" and phone "01616699548"
# What’s your address?
    Then the "What’s your address?" UKVIET page should have no accessibility violations
    When I use the rental property address for my UKVIET address
# Check your answers
    Then the "Check your answers" UKVIET page should have no accessibility violations
    When I submit the UKVIET check or report using the mock service
# Your request to check if a person is still disqualified from renting has been sent.
    Then the "Your request to check if a person is still disqualified from renting has been sent." UKVIET page should have no accessibility violations
#
#
#
#***************************************************************************************************
  Scenario: Accessibility - report multiple people leaving as a landlord
    Given I visit the Ukviet ending of tenancy page
# What do you want to do?
    Then the "What do you want to do?" UKVIET page should have no accessibility violations
    When I choose the UKVIET option "Report that a disqualified person has left your property"
# What was the date of issue for the Notice of Letting to a Disqualified Person?
    Then the "What was the date of issue for the Notice of Letting to a Disqualified Person?" UKVIET page should have no accessibility violations
    When I enter the UKVIET notice issue date "07/04/2014"
# What’s the address of the property the person has left?
    Then the "What’s the address of the property the person has left?" UKVIET page should have no accessibility violations
    When I enter UKVIET property address "100", "Tenth St", "HULL", "M11 1HH"
# What’s the name of the person who left the property?
    Then the "What’s the name of the person who left the property?" UKVIET page should have no accessibility violations
    When I enter UKVIET "report" person name "Alex Test"
# When did Alex Test leave?
    Then the "When did Alex Test leave?" UKVIET page should have no accessibility violations
    When I enter the UKVIET departure date "12/12/2024"
# Is there anyone else listed on the same Notice of Letting to a Disqualified Person who has left the property?
    Then the "Is there anyone else listed on the same Notice of Letting to a Disqualified Person who has left the property?" UKVIET page should have no accessibility violations
    When I choose the UKVIET option "Yes"
# What’s the name of the next person who left the property?
    Then the "What’s the name of the next person who left the property?" UKVIET page should have no accessibility violations
    When I enter UKVIET "next report" person name "Sam Test"
# When did Sam Test leave?
    Then the "When did Sam Test leave?" UKVIET page should have no accessibility violations
    When I enter the UKVIET departure date "18/10/2022"
# Is there anyone else listed on the same Notice of Letting to a Disqualified Person who has left the property?
    Then the "Is there anyone else listed on the same Notice of Letting to a Disqualified Person who has left the property?" UKVIET page should have no accessibility violations
    When I choose the UKVIET option "No"
# Who are you?
    Then the "Who are you?" UKVIET page should have no accessibility violations
    When I select who you are "Landlord" and click continue
# Landlord details
    Then the "Landlord details" UKVIET page should have no accessibility violations
    When I complete UKVIET landlord details with name "HOF LandLord", company "Test UK Ltd", email "SAS HOF EMAIL" and phone "01616699548"
# What’s your address?
    Then the "What’s your address?" UKVIET page should have no accessibility violations
    When I use the rental property address for my UKVIET address
# Check your answers
    Then the "Check your answers" UKVIET page should have no accessibility violations
    When I submit the UKVIET check or report using the mock service
# Thank you for letting us know that a disqualified person has left your property.
    Then the "Thank you for letting us know that a disqualified person has left your property." UKVIET page should have no accessibility violations