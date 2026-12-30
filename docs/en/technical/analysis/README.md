---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Analysis

## Analysis classes

Each use case has one boundary. Each main concept has a control, the only one that changes it. A boundary talks to controls, never to the concepts.

![Analysis classes](./class-diagram.svg)

### Navigation

![Analysis classes of Navigation](./class-diagram-navigation.svg)

### Exchange

![Analysis classes of Exchange](./class-diagram-exchange.svg)

### Display

![Analysis classes of Display](./class-diagram-display.svg)

### Exceptions

![Analysis classes of Exceptions](./class-diagram-exceptions.svg)

### Preferences

![Analysis classes of Preferences](./class-diagram-preferences.svg)

### Log

![Analysis classes of Log](./class-diagram-log.svg)

### Integration

![Analysis classes of Integration](./class-diagram-integration.svg)

### Privacy

![Analysis classes of Privacy](./class-diagram-privacy.svg)

## Use-case realizations

| ID | Use case | Collaboration |
| --- | --- | --- |
| UC-001 | [Add an item](./use-cases/createNode/README.md) | [collaboration](./use-cases/createNode/collaboration.svg) |
| UC-002 | [Order the items](./use-cases/reorderNodes/README.md) | [collaboration](./use-cases/reorderNodes/collaboration.svg) |
| UC-003 | [Import navigations from a file](./use-cases/importNodes/README.md) | [collaboration](./use-cases/importNodes/collaboration.svg) |
| UC-004 | [See the menus of the site](./use-cases/showMenus/README.md) | [collaboration](./use-cases/showMenus/collaboration.svg) |
| UC-005 | [Open a page whose item is hidden](./use-cases/blockUrl/README.md) | [collaboration](./use-cases/blockUrl/collaboration.svg) |
| UC-006 | [See the navigation of a page](./use-cases/showPageNavigation/README.md) | [collaboration](./use-cases/showPageNavigation/collaboration.svg) |
| UC-007 | [Change the navigation of a category, a course or an activity](./use-cases/setScopeException/README.md) | [collaboration](./use-cases/setScopeException/collaboration.svg) |
| UC-008 | [Find the items of a kind of activity](./use-cases/discoverActivityItems/README.md) | [collaboration](./use-cases/discoverActivityItems/collaboration.svg) |
| UC-009 | [Arrange my Preferences page](./use-cases/arrangePreferences/README.md) | [collaboration](./use-cases/arrangePreferences/collaboration.svg) |
| UC-010 | [Clean up the activity log](./use-cases/cleanActivityLog/README.md) | [collaboration](./use-cases/cleanActivityLog/collaboration.svg) |
| UC-011 | [Back up the changes of a course](./use-cases/backUpChanges/README.md) | [collaboration](./use-cases/backUpChanges/collaboration.svg) |
| UC-012 | [Change the navigations from another system](./use-cases/changeNavigations/README.md) | [collaboration](./use-cases/changeNavigations/collaboration.svg) |
| UC-013 | [See the items of a navigation](./use-cases/openNodes/README.md) | [collaboration](./use-cases/openNodes/collaboration.svg) |
| UC-014 | [Change an item](./use-cases/editNode/README.md) | [collaboration](./use-cases/editNode/collaboration.svg) |
| UC-015 | [Delete items](./use-cases/deleteNodes/README.md) | [collaboration](./use-cases/deleteNodes/collaboration.svg) |
| UC-016 | [Show or hide items](./use-cases/changeVisibility/README.md) | [collaboration](./use-cases/changeVisibility/collaboration.svg) |
| UC-017 | [Export navigations to a file](./use-cases/exportNodes/README.md) | [collaboration](./use-cases/exportNodes/collaboration.svg) |
| UC-018 | [Turn a navigation or the plugin on or off](./use-cases/switchNavigation/README.md) | [collaboration](./use-cases/switchNavigation/collaboration.svg) |
| UC-019 | [See who changed a navigation](./use-cases/openActivityLog/README.md) | [collaboration](./use-cases/openActivityLog/collaboration.svg) |
| UC-020 | [See every exception of the site](./use-cases/openExceptions/README.md) | [collaboration](./use-cases/openExceptions/collaboration.svg) |
| UC-021 | [Restore the changes of a course](./use-cases/restoreChanges/README.md) | [collaboration](./use-cases/restoreChanges/collaboration.svg) |
| UC-022 | [Return an item to what the site sets](./use-cases/resetException/README.md) | [collaboration](./use-cases/resetException/collaboration.svg) |
| UC-023 | [Export the data of a person](./use-cases/exportUserData/README.md) | [collaboration](./use-cases/exportUserData/collaboration.svg) |
| UC-024 | [Delete the data of people](./use-cases/deleteUserData/README.md) | [collaboration](./use-cases/deleteUserData/collaboration.svg) |
| UC-025 | [Follow the menu settings of Moodle](./use-cases/importMenuSettings/README.md) | [collaboration](./use-cases/importMenuSettings/collaboration.svg) |
| UC-026 | [Forget what no longer exists](./use-cases/deleteObsoleteChanges/README.md) | [collaboration](./use-cases/deleteObsoleteChanges/collaboration.svg) |
