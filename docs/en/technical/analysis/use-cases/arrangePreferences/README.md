---
id: UC-009
name: arrangePreferences
title: Arrange my Preferences page
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Arrange my Preferences page — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/arrangePreferences/README.md) | **Analysis** | [Design](../../../design/use-cases/arrangePreferences/README.md) | [Implementation](../../../implementation/use-cases/arrangePreferences/README.md) | [Tests](../../../implementation/use-cases/arrangePreferences/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/arrangePreferences/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ArrangePreferencesView | boundary | The page that the actor uses. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NodeController | control | Changes the nodes and keeps their order. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Folder | entity | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `mayPersonalise` is false. |
| A2 | `isProtected` is true. |
| A3 | `mayChange` is false for links. |
| A4 | `Folder` without items is not drawn. |

## Collaboration

![Collaboration](./collaboration.svg)
