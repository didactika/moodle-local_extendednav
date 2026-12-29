---
id: UC-006
name: showPageNavigation
title: See the navigation of a page
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 See the navigation of a page — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/showPageNavigation/README.md) | **Analysis** | [Design](../../../design/use-cases/showPageNavigation/README.md) | [Implementation](../../../implementation/use-cases/showPageNavigation/README.md) | [Tests](../../../implementation/use-cases/showPageNavigation/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/showPageNavigation/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ShowPageNavigationView | boundary | The page that the actor uses. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |
| Folder | entity | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isEnabled` is false. |
| A2 | `shapeTree` works on every level. |
| A3 | `Folder` without items is left out. |

## Collaboration

![Collaboration](./collaboration.svg)
