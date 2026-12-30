---
id: UC-024
name: deleteUserData
title: Delete the data of people
status: draft
origin: code
sourceOfTruth: code
---

# UC-024 Delete the data of people — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteUserData/README.md) | **Analysis** | [Design](../../../design/use-cases/deleteUserData/README.md) | [Implementation](../../../implementation/use-cases/deleteUserData/README.md) | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/deleteUserData/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MoodlePrivacy | boundary | Where Moodle or the cron starts it. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| ActivityRecordController | control | Writes, reads and cleans the activity log. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| ActivityRecord | entity | An entry of the activity log, written when a node is created, changed or deleted. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `forgetUsers` takes no list. |
| A2 | `deletePreferences` runs on its own. |

## Collaboration

![Collaboration](./collaboration.svg)
