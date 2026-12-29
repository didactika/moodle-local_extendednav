---
id: UC-001
name: createNode
title: Add an item
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Add an item — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createNode/README.md) | **Analysis** | [Design](../../../design/use-cases/createNode/README.md) | [Implementation](../../../implementation/use-cases/createNode/README.md) | [Tests](../../../implementation/use-cases/createNode/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/createNode/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| CreateNodeView | boundary | The page that the actor uses. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NodeController | control | Changes the nodes and keeps their order. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| ActivityRecordController | control | Writes, reads and cleans the activity log. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| ActivityRecord | entity | An entry of the activity log, written when a node is created, changed or deleted. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `mayChange` is false. |
| A2 | `validateNode` returns the errors. |
| A3 | `leavesNoLandingPage` is true. |
| A4 | The view sends nothing. |
| A5 | The view opens the new folder. |

## Collaboration

![Collaboration](./collaboration.svg)
