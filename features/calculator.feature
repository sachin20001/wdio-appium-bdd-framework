Feature: Calculator Addition Functionality

  Scenario: Add two positive numbers
    Given I open the calculator app
    When I add 2 and 3
    Then result should be 5

  Scenario: Add zero with number
    Given I open the calculator app
    When I add 0 and 5
    Then result should be 5

  Scenario: Add large numbers
    Given I open the calculator app
    When I add 999 and 1
    Then result should be 1000

  Scenario Outline: Add multiple numbers (Data Driven)
    Given I open the calculator app
    When I add <num1> and <num2>
    Then result should be <result>

    Examples:
      | num1 | num2 | result |
      | 4    | 5    | 9      |
      | 6    | 7    | 13     |
      | 8    | 2    | 10     |

