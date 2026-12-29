---
id: UC-002
name: reorderNodes
title: Order the items
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Order the items — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reorderNodes/README.md) | **Analysis** | [Design](../../../design/use-cases/reorderNodes/README.md) | [Implementation](../../../implementation/use-cases/reorderNodes/README.md) | [Tests](../../../implementation/use-cases/reorderNodes/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/reorderNodes/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ReorderNodesView | boundary | The page that the actor uses. |
| NodeController | control | Changes the nodes and keeps their order. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| Folder | entity | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `moveNode` changes places with the next sibling. |
| A2 | `areSiblings` is false. |
| A3 | `ScopeController` keeps the place of each node. |

## Collaboration

![Collaboration](./collaboration.svg)
