---
id: UC-004
name: showMenus
title: See the menus of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 See the menus of the site — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/showMenus/README.md) | **Analysis** | [Design](../../../design/use-cases/showMenus/README.md) | [Implementation](../../../implementation/use-cases/showMenus/README.md) | [Tests](../../../implementation/use-cases/showMenus/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/showMenus/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ShowMenusView | boundary | The page that the actor uses. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |
| Condition | entity | An access restriction of Moodle on a node: a date, a group, a grouping, a profile field or a condition of a plugin. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isEnabled` is false. |
| A2 | `isSeenByAdministrator` is true. |
| A3 | `isShown` of the parent is false. |

## Collaboration

![Collaboration](./collaboration.svg)
