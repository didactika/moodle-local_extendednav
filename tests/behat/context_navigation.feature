@local @local_extendednav
Feature: Change the navigations of a course from the course
  In order to give a course the navigation that fits it without the site administration
  As a teacher who may manage the navigation of the course
  I need a page of the course where its navigations are changed

  Background:
    Given the guided tours of extended navigation are off
    And the following "users" exist:
      | username | firstname | lastname |
      | teacher1 | Teacher   | One      |
      | teacher2 | Teacher   | Two      |
    And the following "courses" exist:
      | fullname | shortname |
      | Course 1 | C1        |
      | Course 2 | C2        |
    And the following "course enrolments" exist:
      | user     | course | role           |
      | teacher1 | C1     | editingteacher |
      | teacher1 | C2     | editingteacher |
      | teacher2 | C2     | teacher        |
    And the following "permission overrides" exist:
      | capability                      | permission | role           | contextlevel | reference |
      | local/extendednav:managecontext | Allow      | editingteacher | Course       | C1        |

  @javascript
  Scenario: A teacher hides a node of their course from the page of the course
    Given I log in as "teacher1"
    And I change window size to "large"
    And I am on "Course 1" course homepage
    When I navigate to "Navigation" in current page administration
    Then I should see "Course navigation" in the "[data-region='head']" "css_element"
    And I click on "Hide Participants" "button" in the "Participants" "table_row"
    And I click on "Hide" "button" in the "Hide Participants?" "dialogue"
    And I should see "Not visible" in the "Participants" "table_row"
    And I should see "Exception" in the "Participants" "table_row"

  Scenario: The page of a course is only for whoever may see or manage its navigation
    Given I log in as "teacher2"
    When I am on "Course 2" course homepage
    Then I should not see "Navigation" in the ".secondary-navigation" "css_element"

  @javascript
  Scenario: The overview lists the courses that change a navigation
    Given the following "local_extendednav > nodes" exist:
      | menu   | nodekey      | visibility |
      | course | participants | 1          |
    And I log in as "admin"
    And I change window size to "large"
    And I am on "Course 1" course homepage
    And I navigate to "Navigation" in current page administration
    And I click on "Hide Participants" "button" in the "Participants" "table_row"
    And I click on "Hide" "button" in the "Hide Participants?" "dialogue"
    When I navigate to "Appearance > Extended navigation > Exceptions" in site administration
    Then I should see "Course 1" in the "[data-region='tablewrap']" "css_element"
    And I should see "Course · 1 node" in the "[data-region='tablewrap']" "css_element"

  @javascript
  Scenario: Moving a node of a course changes its order and no node, and the order can be given back
    Given I log in as "admin"
    And I change window size to "large"
    And I am on "Course 1" course homepage
    And I navigate to "Navigation" in current page administration
    And I should not see "have an order of their own here"
    When I click on "Drag Participants to move it" "button"
    And I press the down key
    Then I should see "have an order of their own here"
    And I should not see "Exception" in the "Participants" "table_row"
    And I navigate to "Appearance > Extended navigation > Exceptions" in site administration
    And I should see "Course · Order changed" in the "[data-region='tablewrap']" "css_element"
    And I click on "Course 1" "link" in the "[data-region='tablewrap']" "css_element"
    And I press "Go back to the inherited order"
    And I click on "Go back" "button" in the "Go back to the inherited order?" "dialogue"
    And I should not see "have an order of their own here"
    And I navigate to "Appearance > Extended navigation > Exceptions" in site administration
    And I should see "No exceptions"

  @javascript
  Scenario: A teacher hides an item of one forum from the page of the forum
    Given the following "activities" exist:
      | activity | name         | course | idnumber |
      | forum    | Class forum  | C1     | forum1   |
      | forum    | Other forum  | C1     | forum2   |
    And I log in as "admin"
    And I am on the "Class forum" "forum activity" page
    And I am on the "Other forum" "forum activity" page
    And I log out
    And I log in as "teacher1"
    And I change window size to "large"
    And I am on the "Class forum" "forum activity" page
    When I navigate to "Navigation" in current page administration
    Then I should see "Forum navigation"
    And I click on "Hide Subscriptions" "button" in the "Subscriptions" "table_row"
    And I click on "Hide" "button" in the "Hide Subscriptions?" "dialogue"
    And I should see "Exception" in the "Subscriptions" "table_row"
    And I am on the "Class forum" "forum activity" page
    And I should not see "Subscriptions" in the ".secondary-navigation" "css_element"
    And I am on the "Other forum" "forum activity" page
    And I should see "Subscriptions" in the ".secondary-navigation" "css_element"

  @javascript
  Scenario: The site lists the navigation of each kind of activity
    Given the following "activities" exist:
      | activity | name        | course | idnumber |
      | forum    | Class forum | C1     | forum1   |
    And I log in as "admin"
    And I change window size to "large"
    And I navigate to "Appearance > Extended navigation > Manage navigation" in site administration
    When I click on "Activities" "link" in the "[data-region='origins']" "css_element"
    And I click on "Forum" "link" in the "[data-region='tablewrap']" "css_element"
    Then I should see "Forum navigation"
    And I press "Find items"
    And I should see "Subscriptions" in the "[data-region='tablewrap']" "css_element"

  @javascript
  Scenario: The kinds of activity come in pages, and a search finds the ones of any page
    Given I log in as "admin"
    And I change window size to "large"
    When I visit "/local/extendednav/manage.php?menu=activities"
    Then I should see "Assignment" in the "[data-region='tablewrap']" "css_element"
    And I should not see "Wiki" in the "[data-region='tablewrap']" "css_element"
    And I click on "Next page" "button"
    And I should see "Wiki" in the "[data-region='tablewrap']" "css_element"
    And I should not see "Assignment" in the "[data-region='tablewrap']" "css_element"
    And I set the field "Search kinds of activity" to "assign"
    And I should see "Assignment" in the "[data-region='tablewrap']" "css_element"
    And I should not see "Wiki" in the "[data-region='tablewrap']" "css_element"
