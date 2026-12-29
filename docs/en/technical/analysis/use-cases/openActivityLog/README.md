---
id: UC-019
name: openActivityLog
title: See who changed a navigation
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 See who changed a navigation — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openActivityLog/README.md) | **Analysis** | [Design](../../../design/use-cases/openActivityLog/README.md) | [Implementation](../../../implementation/use-cases/openActivityLog/README.md) | [Tests](../../../implementation/use-cases/openActivityLog/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/openActivityLog/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| OpenActivityLogView | boundary | The page that the actor uses. |
| ActivityRecordController | control | Writes, reads and cleans the activity log. |
| NodeController | control | Changes the nodes and keeps their order. |
| NavigationController | control | Knows the navigations, their items of Moodle and whether each one is on. |
| ActivityRecord | entity | An entry of the activity log, written when a node is created, changed or deleted. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Navigation | entity | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `describeChange` gives the values. |
| A2 | `isCopyPending` is true. |
| A3 | `listChanges` returns nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
