---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Design

## Architecture

Extended navigation is a Moodle local plugin with three layers:

- **Entry points**: ten pages, nineteen web services, the hooks and callbacks of Moodle, the event observers, two scheduled tasks and the backup, restore and privacy classes.
- **Services**: `menu` has one class for each navigation, `local\node` changes the nodes and knows their rules, `local\navigation` shapes and guards the pages, `local\listing` prepares the lists and `local\io` writes and reads the files.
- **Persistence**: two tables, the settings of the plugin and two caches (`db/caches.php:28`).

The screens are React components in `js/esm/src`. `screen` gives them their texts and their first data (`classes/output/screen.php:33`), and they call the web services for the rest.

## How a node is chosen for a page

1. The rows of the site are read from the cache.
2. Each scope around the page, from the farthest to the nearest, changes them: what the node is, its place, or both (`classes/local/node/repository.php:89`).
3. The navigation is ordered, and each node is shown or not to the person (`classes/local/node/access.php:237`).

## How a page is blocked

1. Nothing is blocked for a site administrator, nor in the pages that are never blocked (`classes/local/navigation/access_guard.php:199`).
2. The address is compared with those of the nodes that block, in the navigations that are on.
3. If a node blocks it and the person does not see that node, they go to the first landing page they may open: Dashboard, Site home, My courses or the default home page.
4. With none, they see a page that explains it (`restricted.php:32`).

## Design classes

![Packages](./class-diagram.svg)

### Nodes and scopes

![Nodes and scopes](./class-diagram-nodes.svg)

### Navigations and pages

![Navigations and pages](./class-diagram-display.svg)

### Files, lists and log

![Files, lists and log](./class-diagram-exchange.svg)

## Components

![Components](./components/components.svg)

## Data model

![Data model](./data-model/data-model.svg)

## Deployment

![Deployment](./deployment/deployment.svg)

## Project configuration

[Languages, framework, tests and settings](./project-configuration.md)

## Use-case realizations

| ID | Use case | Sequence |
| --- | --- | --- |
| UC-001 | [Add an item](./use-cases/createNode/README.md) | [sequence](./use-cases/createNode/sequence.svg) |
| UC-002 | [Order the items](./use-cases/reorderNodes/README.md) | [sequence](./use-cases/reorderNodes/sequence.svg) |
| UC-003 | [Import navigations from a file](./use-cases/importNodes/README.md) | [sequence](./use-cases/importNodes/sequence.svg) |
| UC-004 | [See the menus of the site](./use-cases/showMenus/README.md) | [sequence](./use-cases/showMenus/sequence.svg) |
| UC-005 | [Open a page whose item is hidden](./use-cases/blockUrl/README.md) | [sequence](./use-cases/blockUrl/sequence.svg) |
| UC-006 | [See the navigation of a page](./use-cases/showPageNavigation/README.md) | [sequence](./use-cases/showPageNavigation/sequence.svg) |
| UC-007 | [Change the navigation of a category, a course or an activity](./use-cases/setScopeException/README.md) | [sequence](./use-cases/setScopeException/sequence.svg) |
| UC-008 | [Find the items of a kind of activity](./use-cases/discoverActivityItems/README.md) | [sequence](./use-cases/discoverActivityItems/sequence.svg) |
| UC-009 | [Arrange my Preferences page](./use-cases/arrangePreferences/README.md) | [sequence](./use-cases/arrangePreferences/sequence.svg) |
| UC-010 | [Clean up the activity log](./use-cases/cleanActivityLog/README.md) | [sequence](./use-cases/cleanActivityLog/sequence.svg) |
| UC-011 | [Back up the changes of a course](./use-cases/backUpChanges/README.md) | [sequence](./use-cases/backUpChanges/sequence.svg) |
| UC-012 | [Change the navigations from another system](./use-cases/changeNavigations/README.md) | [sequence](./use-cases/changeNavigations/sequence.svg) |
| UC-013 | [See the items of a navigation](./use-cases/openNodes/README.md) | [sequence](./use-cases/openNodes/sequence.svg) |
| UC-014 | [Change an item](./use-cases/editNode/README.md) | [sequence](./use-cases/editNode/sequence.svg) |
| UC-015 | [Delete items](./use-cases/deleteNodes/README.md) | [sequence](./use-cases/deleteNodes/sequence.svg) |
| UC-016 | [Show or hide items](./use-cases/changeVisibility/README.md) | [sequence](./use-cases/changeVisibility/sequence.svg) |
| UC-017 | [Export navigations to a file](./use-cases/exportNodes/README.md) | [sequence](./use-cases/exportNodes/sequence.svg) |
| UC-018 | [Turn a navigation or the plugin on or off](./use-cases/switchNavigation/README.md) | [sequence](./use-cases/switchNavigation/sequence.svg) |
| UC-019 | [See who changed a navigation](./use-cases/openActivityLog/README.md) | [sequence](./use-cases/openActivityLog/sequence.svg) |
| UC-020 | [See every exception of the site](./use-cases/openExceptions/README.md) | [sequence](./use-cases/openExceptions/sequence.svg) |
| UC-021 | [Restore the changes of a course](./use-cases/restoreChanges/README.md) | [sequence](./use-cases/restoreChanges/sequence.svg) |
| UC-022 | [Return an item to what the site sets](./use-cases/resetException/README.md) | [sequence](./use-cases/resetException/sequence.svg) |
| UC-023 | [Export the data of a person](./use-cases/exportUserData/README.md) | [sequence](./use-cases/exportUserData/sequence.svg) |
| UC-024 | [Delete the data of people](./use-cases/deleteUserData/README.md) | [sequence](./use-cases/deleteUserData/sequence.svg) |
| UC-025 | [Follow the menu settings of Moodle](./use-cases/importMenuSettings/README.md) | [sequence](./use-cases/importMenuSettings/sequence.svg) |
| UC-026 | [Forget what no longer exists](./use-cases/deleteObsoleteChanges/README.md) | [sequence](./use-cases/deleteObsoleteChanges/sequence.svg) |
