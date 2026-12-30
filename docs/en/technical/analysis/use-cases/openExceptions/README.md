---
id: UC-020
name: openExceptions
title: See every exception of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 See every exception of the site — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openExceptions/README.md) | **Analysis** | [Design](../../../design/use-cases/openExceptions/README.md) | [Implementation](../../../implementation/use-cases/openExceptions/README.md) | [Tests](../../../implementation/use-cases/openExceptions/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openExceptions/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OpenExceptionsView | boundary | The page that the actor uses. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `listScopes` takes the search. |
| A2 | `listScopes` returns nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
