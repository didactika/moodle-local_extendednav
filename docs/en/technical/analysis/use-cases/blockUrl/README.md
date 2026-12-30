---
id: UC-005
name: blockUrl
title: Open a page whose item is hidden
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Open a page whose item is hidden — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/blockUrl/README.md) | **Analysis** | [Design](../../../design/use-cases/blockUrl/README.md) | [Implementation](../../../implementation/use-cases/blockUrl/README.md) | [Tests](../../../implementation/use-cases/blockUrl/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/blockUrl/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| BlockUrlView | boundary | The page that the actor uses. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isNeverBlocked` is true. |
| A2 | `isBlocked` is false: an allowed node wins. |
| A3 | `findLandingPage` returns nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
