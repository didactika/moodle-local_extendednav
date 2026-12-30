---
id: UC-022
name: resetException
title: Return an item to what the site sets
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Return an item to what the site sets — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/resetException/README.md) | **Analysis** | [Design](../../../design/use-cases/resetException/README.md) | [Implementation](../../../implementation/use-cases/resetException/README.md) | [Tests](../../../implementation/use-cases/resetException/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/resetException/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ResetExceptionView | boundary | The page that the actor uses. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isInherited` is false. |
| A2 | `dropOrder` leaves the content. |
| A3 | The view sends nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
