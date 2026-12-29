---
id: UC-018
name: switchNavigation
title: Turn a navigation or the plugin on or off
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Turn a navigation or the plugin on or off — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/switchNavigation/README.md) | **Analysis** | [Design](../../../design/use-cases/switchNavigation/README.md) | [Implementation](../../../implementation/use-cases/switchNavigation/README.md) | [Tests](../../../implementation/use-cases/switchNavigation/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/switchNavigation/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| SwitchNavigationView | boundary | The page that the actor uses. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `countBlocking` is over zero. |
| A2 | `switchPlugin` leaves the other switches. |
| A3 | `isUpgradePending` is true. |

## Collaboration

![Collaboration](./collaboration.svg)
