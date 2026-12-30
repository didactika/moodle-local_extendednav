---
id: UC-016
name: changeVisibility
title: Show or hide items
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Show or hide items — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeVisibility/README.md) | **Analysis** | [Design](../../../design/use-cases/changeVisibility/README.md) | [Implementation](../../../implementation/use-cases/changeVisibility/README.md) | [Tests](../../../implementation/use-cases/changeVisibility/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/changeVisibility/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ChangeVisibilityView | boundary | The page that the actor uses. |
| NodeController | control | Changes the nodes and keeps their order. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `showNodes` clears the block. |
| A2 | `isProtected` is true. |
| A3 | `canBlock` is false. |
| A4 | The view sends nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
