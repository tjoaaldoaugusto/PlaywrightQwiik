Feature: User Management API

Scenario: Create a new user
Given I send a POST request to "/users" with the following data:
        | name     | email               | gender | status   |
        | Hika     | hika@example.com    | male   | active   |
Then I should receive a response with status code 200
Then The response should contain user details 

Scenario: Get user details
Given I send a GET request to "/users/{userId}"
Then I should receive a response with status code 200
Then The response should contain user details 

Scenario: Update user details
Given I send a PUT request to "/users/{userId}" with the following data:
        | name       | email               | gender   | status   |
        | Tomoki     | hika@example.com    | female   | inactive |
Then I should receive a response with status code 200
Then The response should contain the updated user details 