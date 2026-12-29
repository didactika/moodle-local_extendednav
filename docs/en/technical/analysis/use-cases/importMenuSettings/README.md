---
id: UC-025
name: importMenuSettings
title: Follow the menu settings of Moodle
status: draft
origin: code
sourceOfTruth: code
---

# UC-025 Follow the menu settings of Moodle — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importMenuSettings/README.md) | **Analysis** | [Design](../../../design/use-cases/importMenuSettings/README.md) | [Implementation](../../../implementation/use-cases/importMenuSettings/README.md) | [Tests](../../../implementation/use-cases/importMenuSettings/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/importMenuSettings/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MoodleSettings | boundary | Where Moodle or the cron starts it. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| NodeController | control | Changes the nodes and keeps their order. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isMenuSetting` is false. |
| A2 | `readSetting` runs directly. |

## Collaboration

![Collaboration](./collaboration.svg)
