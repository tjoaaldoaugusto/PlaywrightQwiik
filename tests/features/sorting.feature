Feature: Product Sorting

    As a user of a website
    I want to sort a product
    So that i can view it in desire order

Scenario: Sort a product
Given I am logging as user
When  I sort a product by "Price low to high"
Then Product should be show sorted by "Price low to high"
