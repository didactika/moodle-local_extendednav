---
id: UC-010
name: cleanActivityLog
title: Clean up the activity log
actor: System
package: Maintenance
status: draft
origin: code
sourceOfTruth: code
requirement: RF-016
includes: 
extends: 
---

# UC-010 Clean up the activity log

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Design](../../../design/use-cases/cleanActivityLog/README.md) | [Implementation](../../../implementation/use-cases/cleanActivityLog/README.md) | [Tests](../../../implementation/use-cases/cleanActivityLog/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System (the scheduled task); an administrator turns it on |
| Package | Maintenance |
| Goal | Delete the entries of the activity log of the navigation that are older than the time the site keeps them. |
| Type | Secondary, essential |
| Level | Subfunction |
| Requirement | RF-016 |
| Domain entities | ActivityRecord |

## Context

The changes to the navigation are written in the activity log of the plugin, a table of its own. On a site with many changes the log grows without limit. The site can keep the entries for a time, and a scheduled task deletes the older ones. The clean-up is off by default, and the task is on only while the clean-up is.

## Preconditions

- An administrator turned the clean-up on and set how long the entries are kept.

## Postconditions

- Success: The entries of the plugin older than the time kept are deleted; the others, and the log of Moodle, are as they were.
- Failure: Nothing is deleted; the next run tries again.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | An administrator turns on **Clean up the activity log** and sets **Keep the entries for**, in Reports > Extended navigation > Activity log settings. | Saves the settings and turns the scheduled task on. |
| 2 |  | Runs the task once a day, at a random time. |
| 3 |  | Deletes, through the index on the time, the entries older than the time kept. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | An administrator turns the clean-up off, or sets no time. | The task is turned off and deletes nothing. | Step 1 |
| A2 | 3 | No entry is older than the time kept. | Nothing is deleted. | Step 3 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-027 | Only the entries of the activity log of the plugin older than the time kept are deleted, never an entry of the log of Moodle. |
| RN-028 | The task is on only while the clean-up is on and has a time; saving either setting turns it on or off. |
| RN-029 | The activity log is read from the table of the plugin, through its index on the navigation and the time, never from the log of Moodle. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
