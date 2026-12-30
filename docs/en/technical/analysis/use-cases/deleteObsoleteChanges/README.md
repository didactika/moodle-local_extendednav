---
id: UC-026
name: deleteObsoleteChanges
title: Forget what no longer exists
status: draft
origin: code
sourceOfTruth: code
---

# UC-026 Forget what no longer exists — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteObsoleteChanges/README.md) | **Analysis** | [Design](../../../design/use-cases/deleteObsoleteChanges/README.md) | [Implementation](../../../implementation/use-cases/deleteObsoleteChanges/README.md) | [Tests](../../../implementation/use-cases/deleteObsoleteChanges/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/deleteObsoleteChanges/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| MoodleEvents | boundary | Where Moodle or the cron starts it. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NodeController | control | Changes the nodes and keeps their order. |
| RestrictionController | control | Decides who sees a node and who may open its page. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |
| Restriction | entity | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `removeRole` updates each node. |
| A2 | `isUpgradePending` is true. |

## Collaboration

![Collaboration](./collaboration.svg)
