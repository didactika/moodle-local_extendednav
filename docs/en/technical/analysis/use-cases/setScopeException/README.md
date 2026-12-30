---
id: UC-007
name: setScopeException
title: Change the navigation of a category, a course or an activity
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Change the navigation of a category, a course or an activity — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/setScopeException/README.md) | **Analysis** | [Design](../../../design/use-cases/setScopeException/README.md) | [Implementation](../../../implementation/use-cases/setScopeException/README.md) | [Tests](../../../implementation/use-cases/setScopeException/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/setScopeException/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| SetScopeExceptionView | boundary | The page that the actor uses. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NodeController | control | Changes the nodes and keeps their order. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `mayChange` is false for every change. |
| A2 | `mayChange` is false for that kind. |
| A3 | `isSameAsInherited` is true. |

## Collaboration

![Collaboration](./collaboration.svg)
