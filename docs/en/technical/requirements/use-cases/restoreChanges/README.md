---
id: UC-021
name: restoreChanges
title: Restore the changes of a course
actor: System
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-017
includes:
extends:
entryPoints:
interface: api
---

# UC-021 Restore the changes of a course

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/restoreChanges/README.md) | [Design](../../../design/use-cases/restoreChanges/README.md) | [Implementation](../../../implementation/use-cases/restoreChanges/README.md) | [Tests](../../../implementation/use-cases/restoreChanges/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Exceptions |
| Goal | Bring back, with a course or an activity, the changes of its navigation. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-017 |
| Domain entities | Scope, Node, Condition |

## Context

Moodle calls the plugin when it restores or duplicates a course or an activity.

How it is done: [Change a navigation for a course](page:guides/teachers/exceptions).

## Preconditions

- The backup holds changes of navigation.

## Postconditions

- Success: The course has the changes of the backup, with the groups, dates and activities of the new course.
- Failure: The course is restored without them.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Restores the course and each activity. | Reads the nodes of the backup, matches their conditions with what has been restored and saves them together. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The site leaves the changes out of its restores. | Reads none. | End |
| A2 | 1 | The course already changes that node. | Keeps the one of the course. | End |
| A3 | 1 | The backup was made by a version that did not say what each node inherits. | Works it out and drops the copies equal to the site. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-022 | The changes of the single navigation of the activities of a version before 2.0 go to each kind that has the item; an item added goes to every kind; a change made for one activity goes to its kind only. |
| RN-030 | Whether the changes of a course go in a backup and come back with a restore is decided by two defaults of Moodle. |
| RN-031 | Restoring into an existing course keeps what the course already sets. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
