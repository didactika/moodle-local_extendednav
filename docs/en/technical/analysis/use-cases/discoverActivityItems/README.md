---
id: UC-008
name: discoverActivityItems
title: Find the items of a kind of activity
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Find the items of a kind of activity — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/discoverActivityItems/README.md) | **Analysis** | [Design](../../../design/use-cases/discoverActivityItems/README.md) | [Implementation](../../../implementation/use-cases/discoverActivityItems/README.md) | [Tests](../../../implementation/use-cases/discoverActivityItems/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/discoverActivityItems/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| DiscoverActivityItemsView | boundary | The page that the actor uses. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| NodeController | control | Changes the nodes and keeps their order. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `searchKinds` repeats it for each one. |
| A2 | `buildNavigation` returns nothing. |
| A3 | `hasTimeLeft` is false. |

## Collaboration

![Collaboration](./collaboration.svg)
