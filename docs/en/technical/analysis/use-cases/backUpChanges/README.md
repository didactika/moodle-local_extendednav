---
id: UC-011
name: backUpChanges
title: Back up the changes of a course
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Back up the changes of a course — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/backUpChanges/README.md) | **Analysis** | [Design](../../../design/use-cases/backUpChanges/README.md) | [Implementation](../../../implementation/use-cases/backUpChanges/README.md) | [Tests](../../../implementation/use-cases/backUpChanges/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/backUpChanges/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MoodleBackup | boundary | Where Moodle or the cron starts it. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isIncluded` is false. |
| A2 | `readChanges` returns nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
