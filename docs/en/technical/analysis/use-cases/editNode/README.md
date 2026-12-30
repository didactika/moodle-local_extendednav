---
id: UC-014
name: editNode
title: Change an item
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Change an item — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editNode/README.md) | **Analysis** | [Design](../../../design/use-cases/editNode/README.md) | [Implementation](../../../implementation/use-cases/editNode/README.md) | [Tests](../../../implementation/use-cases/editNode/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/editNode/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| EditNodeView | boundary | The page that the actor uses. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NodeController | control | Changes the nodes and keeps their order. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| ActivityRecordController | control | Writes, reads and cleans the activity log. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |
| Condition | entity | An access restriction of Moodle on a node: a date, a group, a grouping, a profile field or a condition of a plugin. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Folder | entity | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. |
| ActivityRecord | entity | An entry of the activity log, written when a node is created, changed or deleted. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `lockedFields` names them. |
| A2 | `validateNode` returns the errors. |
| A3 | `placeInFolder` follows the update. |
| A4 | `checkLandingPages` gives a warning. |
| A5 | The view sends nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
