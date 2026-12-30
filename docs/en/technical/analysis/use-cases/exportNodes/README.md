---
id: UC-017
name: exportNodes
title: Export navigations to a file
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Export navigations to a file — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportNodes/README.md) | **Analysis** | [Design](../../../design/use-cases/exportNodes/README.md) | [Implementation](../../../implementation/use-cases/exportNodes/README.md) | [Tests](../../../implementation/use-cases/exportNodes/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/exportNodes/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ExportNodesView | boundary | The page that the actor uses. |
| NavigationFileController | control | Writes a file with the navigations and reads one. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| NavigationFile | entity | A YAML file that carries navigations, with their nodes and their exceptions, between sites. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `searchChoices` finds them. |
| A2 | `writeNodes` returns nothing. |
| A3 | `readChanges` is limited to the context. |

## Collaboration

![Collaboration](./collaboration.svg)
