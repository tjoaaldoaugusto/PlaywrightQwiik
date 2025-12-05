Feature: Checkout Process

    As a customer
    I want to purchase a product
    So i can complete the order

Scenario: Success to checkout

    Given I am logging as user
    When I add the products to the cart
    And I provide the shipping information
        | firstName | lastName | postalCode |
        | ASD      | DSA      | 1234     |
    And I review the order
    Then I able too see successfull order