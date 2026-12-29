---
id: UC-019
name: openActivityLog
title: See who changed a navigation
actor: Administrator
package: Log
status: draft
origin: code
sourceOfTruth: code
requirement: RF-006
includes:
extends:
entryPoints:
interface: screens
---

# UC-019 See who changed a navigation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openActivityLog/README.md) | [Design](../../../design/use-cases/openActivityLog/README.md) | [Implementation](../../../implementation/use-cases/openActivityLog/README.md) | [Tests](../../../implementation/use-cases/openActivityLog/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Log |
| Goal | Know who created, changed or deleted each item, when, and what changed. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-006 |
| Domain entities | ActivityRecord, Navigation, Node |

## Context

The plugin keeps its own log, so the page is quick however long the log of Moodle is.

How it is done: [Activity log](page:guides/administrators/activity-log).

## Preconditions

- The person holds `local/extendednav:manage` or is a site administrator.

## Postconditions

- Success: The changes that match are listed, the newest first.
- Failure: The list says that there is none.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens the activity log and chooses a navigation. | Lists its changes in pages: time, item, action, person and address. |
| 2 | Searches, or filters by action or by date. | Shows the changes that match. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person selects the fields of a change. | Opens each field with its value before and after. | Step 1 |
| A2 | 1 | Changes of an earlier version are still being copied. | Says that some may be missing. | Step 1 |
| A3 | 2 | Nothing matches. | Says so and offers to clear the filters. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-029 | The activity log is read from the table of the plugin, through its index on the navigation and the time, never from the log of Moodle. |
| RN-037 | The changes from before the plugin kept its own log are copied once from the log of Moodle, which is only read. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
