---
id: UC-012
name: changeNavigations
title: Change the navigations from another system
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Change the navigations from another system — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeNavigations/README.md) | **Analysis** | [Design](../../../design/use-cases/changeNavigations/README.md) | [Implementation](../../../implementation/use-cases/changeNavigations/README.md) | [Tests](../../../implementation/use-cases/changeNavigations/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/changeNavigations/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| NavigationApi | boundary | Where Moodle or the cron starts it. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| NodeController | control | Changes the nodes and keeps their order. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `mayChange` is false. |
| A2 | `validateNode` returns the errors. |
| A3 | `lockedFields` has the field. |

## Collaboration

![Collaboration](./collaboration.svg)
