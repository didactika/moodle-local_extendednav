---
id: UC-021
name: restoreChanges
title: Restore the changes of a course
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Restore the changes of a course — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/restoreChanges/README.md) | **Analysis** | [Design](../../../design/use-cases/restoreChanges/README.md) | [Implementation](../../../implementation/use-cases/restoreChanges/README.md) | [Tests](../../../implementation/use-cases/restoreChanges/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/restoreChanges/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MoodleRestore | boundary | Where Moodle or the cron starts it. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Condition | entity | An access restriction of Moodle on a node: a date, a group, a grouping, a profile field or a condition of a plugin. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isIncluded` is false. |
| A2 | `hasChange` is true. |
| A3 | `settleChanges` works it out. |

## Collaboration

![Collaboration](./collaboration.svg)
