---
id: UC-013
name: openNodes
title: See the items of a navigation
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 See the items of a navigation — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openNodes/README.md) | **Analysis** | [Design](../../../design/use-cases/openNodes/README.md) | [Implementation](../../../implementation/use-cases/openNodes/README.md) | [Tests](../../../implementation/use-cases/openNodes/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openNodes/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OpenNodesView | boundary | The page that the actor uses. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| NodeController | control | Changes the nodes and keeps their order. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Folder | entity | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `openFolder` lists its children. |
| A2 | `listKinds` answers first. |
| A3 | `listNodes` returns nothing. |
| A4 | `findSamplePage` gives the page. |

## Collaboration

![Collaboration](./collaboration.svg)
