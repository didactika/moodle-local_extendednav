---
id: UC-015
name: deleteNodes
title: Delete items
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Delete items — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteNodes/README.md) | **Analysis** | [Design](../../../design/use-cases/deleteNodes/README.md) | [Implementation](../../../implementation/use-cases/deleteNodes/README.md) | [Tests](../../../implementation/use-cases/deleteNodes/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/deleteNodes/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| DeleteNodesView | boundary | The page that the actor uses. |
| NodeController | control | Changes the nodes and keeps their order. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| ActivityRecordController | control | Writes, reads and cleans the activity log. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Folder | entity | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| ActivityRecord | entity | An entry of the activity log, written when a node is created, changed or deleted. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `mayDelete` is false. |
| A2 | The view sends nothing. |
| A3 | `freeChildren` empties their parent. |

## Collaboration

![Collaboration](./collaboration.svg)
