---
id: UC-010
name: cleanActivityLog
title: Clean up the activity log
actor: Administrator, Scheduler
package: Log
status: draft
origin: code
sourceOfTruth: code
requirement: RF-016
includes:
extends:
entryPoints:
interface: screens
---

# UC-010 Clean up the activity log

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Design](../../../design/use-cases/cleanActivityLog/README.md) | [Implementation](../../../implementation/use-cases/cleanActivityLog/README.md) | [Tests](../../../implementation/use-cases/cleanActivityLog/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Scheduler |
| Package | Log |
| Goal | Keep the activity log for the time the site decides. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-016 |
| Domain entities | ActivityRecord |

## Context

The clean-up is off by default. Its settings are in the reports of the site administration.

How it is done: [Activity log](page:guides/administrators/activity-log).

## Preconditions

- The person holds `moodle/site:config` to change the settings.

## Postconditions

- Success: The log has no entry older than the time set.
- Failure: The entries stay until the next run.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Turns on **Clean up the activity log** and sets **Keep the entries for**. | Turns the scheduled task on. |
| 2 | The scheduled task starts. | Deletes the entries older than that time and says how many. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The clean-up is turned off, or keeps no time. | Turns the task off; no entry is deleted. | End |
| A2 | 2 | No entry is old enough. | Deletes nothing. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-027 | Only the entries of the activity log of the plugin older than the time kept are deleted, never an entry of the log of Moodle. |
| RN-028 | The clean-up task is on only while the clean-up is on and has a time; saving either setting turns it on or off. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Keep the entries for | The setting `logretention` |
