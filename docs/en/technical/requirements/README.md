---
id: REQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements

## Index

- [Vision](./vision.md)
- [Actors](./actors.md)
- [Requirements catalogue](./requirements.md)

## Use cases

<!-- use-cases:start -->

26 use cases, 6 actors.

| ID | Use case | Actor | Package | Requirement | Analysis | Design | Implementation | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Add an item](./use-cases/createNode/README.md) | [Administrator](./context-administrator.svg), [Teacher](./context-teacher.svg) | Navigation | RF-001 | [card](../analysis/use-cases/createNode/README.md) | [card](../design/use-cases/createNode/README.md) | [card](../implementation/use-cases/createNode/README.md) | draft |
| UC-002 | [Order the items](./use-cases/reorderNodes/README.md) | [Administrator](./context-administrator.svg), [Teacher](./context-teacher.svg) | Navigation | RF-002 | [card](../analysis/use-cases/reorderNodes/README.md) | [card](../design/use-cases/reorderNodes/README.md) | [card](../implementation/use-cases/reorderNodes/README.md) | draft |
| UC-003 | [Import navigations from a file](./use-cases/importNodes/README.md) | [Administrator](./context-administrator.svg), [Teacher](./context-teacher.svg) | Exchange | RF-003, RF-010 | [card](../analysis/use-cases/importNodes/README.md) | [card](../design/use-cases/importNodes/README.md) | [card](../implementation/use-cases/importNodes/README.md) | draft |
| UC-004 | [See the menus of the site](./use-cases/showMenus/README.md) | [User](./context-user.svg) | Display | RF-004, RF-009 | [card](../analysis/use-cases/showMenus/README.md) | [card](../design/use-cases/showMenus/README.md) | [card](../implementation/use-cases/showMenus/README.md) | draft |
| UC-005 | [Open a page whose item is hidden](./use-cases/blockUrl/README.md) | [User](./context-user.svg) | Display | RF-005 | [card](../analysis/use-cases/blockUrl/README.md) | [card](../design/use-cases/blockUrl/README.md) | [card](../implementation/use-cases/blockUrl/README.md) | draft |
| UC-006 | [See the navigation of a page](./use-cases/showPageNavigation/README.md) | [User](./context-user.svg) | Display | RF-007, RF-014 | [card](../analysis/use-cases/showPageNavigation/README.md) | [card](../design/use-cases/showPageNavigation/README.md) | [card](../implementation/use-cases/showPageNavigation/README.md) | draft |
| UC-007 | [Change the navigation of a category, a course or an activity](./use-cases/setScopeException/README.md) | [Teacher](./context-teacher.svg) | Exceptions | RF-008, RF-013, RF-019 | [card](../analysis/use-cases/setScopeException/README.md) | [card](../design/use-cases/setScopeException/README.md) | [card](../implementation/use-cases/setScopeException/README.md) | draft |
| UC-008 | [Find the items of a kind of activity](./use-cases/discoverActivityItems/README.md) | [Administrator](./context-administrator.svg), [Scheduler](./context-scheduler.svg) | Navigation | RF-012 | [card](../analysis/use-cases/discoverActivityItems/README.md) | [card](../design/use-cases/discoverActivityItems/README.md) | [card](../implementation/use-cases/discoverActivityItems/README.md) | draft |
| UC-009 | [Arrange my Preferences page](./use-cases/arrangePreferences/README.md) | [User](./context-user.svg) | Preferences | RF-015, RF-022 | [card](../analysis/use-cases/arrangePreferences/README.md) | [card](../design/use-cases/arrangePreferences/README.md) | [card](../implementation/use-cases/arrangePreferences/README.md) | draft |
| UC-010 | [Clean up the activity log](./use-cases/cleanActivityLog/README.md) | [Administrator](./context-administrator.svg), [Scheduler](./context-scheduler.svg) | Log | RF-016 | [card](../analysis/use-cases/cleanActivityLog/README.md) | [card](../design/use-cases/cleanActivityLog/README.md) | [card](../implementation/use-cases/cleanActivityLog/README.md) | draft |
| UC-011 | [Back up the changes of a course](./use-cases/backUpChanges/README.md) | [System](./context-system.svg) | Exceptions | RF-017 | [card](../analysis/use-cases/backUpChanges/README.md) | [card](../design/use-cases/backUpChanges/README.md) | [card](../implementation/use-cases/backUpChanges/README.md) | draft |
| UC-012 | [Change the navigations from another system](./use-cases/changeNavigations/README.md) | [Integration](./context-integration.svg) | Integration | RF-018 | [card](../analysis/use-cases/changeNavigations/README.md) | [card](../design/use-cases/changeNavigations/README.md) | [card](../implementation/use-cases/changeNavigations/README.md) | draft |
| UC-013 | [See the items of a navigation](./use-cases/openNodes/README.md) | [Administrator](./context-administrator.svg), [Teacher](./context-teacher.svg) | Navigation | RF-011, RF-021 | [card](../analysis/use-cases/openNodes/README.md) | [card](../design/use-cases/openNodes/README.md) | [card](../implementation/use-cases/openNodes/README.md) | draft |
| UC-014 | [Change an item](./use-cases/editNode/README.md) | [Administrator](./context-administrator.svg), [Teacher](./context-teacher.svg) | Navigation | RF-001, RF-021 | [card](../analysis/use-cases/editNode/README.md) | [card](../design/use-cases/editNode/README.md) | [card](../implementation/use-cases/editNode/README.md) | draft |
| UC-015 | [Delete items](./use-cases/deleteNodes/README.md) | [Administrator](./context-administrator.svg) | Navigation | RF-001 | [card](../analysis/use-cases/deleteNodes/README.md) | [card](../design/use-cases/deleteNodes/README.md) | [card](../implementation/use-cases/deleteNodes/README.md) | draft |
| UC-016 | [Show or hide items](./use-cases/changeVisibility/README.md) | [Administrator](./context-administrator.svg), [Teacher](./context-teacher.svg) | Navigation | RF-023 | [card](../analysis/use-cases/changeVisibility/README.md) | [card](../design/use-cases/changeVisibility/README.md) | [card](../implementation/use-cases/changeVisibility/README.md) | draft |
| UC-017 | [Export navigations to a file](./use-cases/exportNodes/README.md) | [Administrator](./context-administrator.svg), [Teacher](./context-teacher.svg) | Exchange | RF-003, RF-020 | [card](../analysis/use-cases/exportNodes/README.md) | [card](../design/use-cases/exportNodes/README.md) | [card](../implementation/use-cases/exportNodes/README.md) | draft |
| UC-018 | [Turn a navigation or the plugin on or off](./use-cases/switchNavigation/README.md) | [Administrator](./context-administrator.svg) | Navigation | RF-024 | [card](../analysis/use-cases/switchNavigation/README.md) | [card](../design/use-cases/switchNavigation/README.md) | [card](../implementation/use-cases/switchNavigation/README.md) | draft |
| UC-019 | [See who changed a navigation](./use-cases/openActivityLog/README.md) | [Administrator](./context-administrator.svg) | Log | RF-006 | [card](../analysis/use-cases/openActivityLog/README.md) | [card](../design/use-cases/openActivityLog/README.md) | [card](../implementation/use-cases/openActivityLog/README.md) | draft |
| UC-020 | [See every exception of the site](./use-cases/openExceptions/README.md) | [Administrator](./context-administrator.svg) | Exceptions | RF-025 | [card](../analysis/use-cases/openExceptions/README.md) | [card](../design/use-cases/openExceptions/README.md) | [card](../implementation/use-cases/openExceptions/README.md) | draft |
| UC-021 | [Restore the changes of a course](./use-cases/restoreChanges/README.md) | [System](./context-system.svg) | Exceptions | RF-017 | [card](../analysis/use-cases/restoreChanges/README.md) | [card](../design/use-cases/restoreChanges/README.md) | [card](../implementation/use-cases/restoreChanges/README.md) | draft |
| UC-022 | [Return an item to what the site sets](./use-cases/resetException/README.md) | [Teacher](./context-teacher.svg), [User](./context-user.svg) | Exceptions | RF-008 | [card](../analysis/use-cases/resetException/README.md) | [card](../design/use-cases/resetException/README.md) | [card](../implementation/use-cases/resetException/README.md) | draft |
| UC-023 | [Export the data of a person](./use-cases/exportUserData/README.md) | [System](./context-system.svg) | Privacy | RF-026 | [card](../analysis/use-cases/exportUserData/README.md) | [card](../design/use-cases/exportUserData/README.md) | [card](../implementation/use-cases/exportUserData/README.md) | draft |
| UC-024 | [Delete the data of people](./use-cases/deleteUserData/README.md) | [System](./context-system.svg) | Privacy | RF-026 | [card](../analysis/use-cases/deleteUserData/README.md) | [card](../design/use-cases/deleteUserData/README.md) | [card](../implementation/use-cases/deleteUserData/README.md) | draft |
| UC-025 | [Follow the menu settings of Moodle](./use-cases/importMenuSettings/README.md) | [System](./context-system.svg) | Exchange | RF-027 | [card](../analysis/use-cases/importMenuSettings/README.md) | [card](../design/use-cases/importMenuSettings/README.md) | [card](../implementation/use-cases/importMenuSettings/README.md) | draft |
| UC-026 | [Forget what no longer exists](./use-cases/deleteObsoleteChanges/README.md) | [System](./context-system.svg) | Exceptions | RF-028 | [card](../analysis/use-cases/deleteObsoleteChanges/README.md) | [card](../design/use-cases/deleteObsoleteChanges/README.md) | [card](../implementation/use-cases/deleteObsoleteChanges/README.md) | draft |

### Use-case diagram

![Use cases](./use-case-overview.svg)

### By actor

#### Administrator

![Administrator](./use-cases-administrator.svg)

#### Integration

![Integration](./use-cases-integration.svg)

#### Scheduler

![Scheduler](./use-cases-scheduler.svg)

#### System

![System](./use-cases-system.svg)

#### Teacher

![Teacher](./use-cases-teacher.svg)

#### User

![User](./use-cases-user.svg)

### By package

#### Navigation

![Navigation](./use-cases-package_navigation.svg)

#### Exchange

![Exchange](./use-cases-package_exchange.svg)

#### Display

![Display](./use-cases-package_display.svg)

#### Exceptions

![Exceptions](./use-cases-package_exceptions.svg)

#### Preferences

![Preferences](./use-cases-package_preferences.svg)

#### Log

![Log](./use-cases-package_log.svg)

#### Integration

![Integration](./use-cases-package_integration.svg)

#### Privacy

![Privacy](./use-cases-package_privacy.svg)

<!-- use-cases:end -->

## Conventions

- The context diagram of an actor shows the situations it can be in; each arrow is a use case.
- The specification of a use case is a conversation between the actor and the system: the thick line is the main flow, the dashed one an alternative and the dotted one the way out. The codes `A1`, `A2`... are those of its alternative flows.
