---
id: UC-011
name: backUpChanges
title: Back up the changes of a course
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

# UC-011 Back up the changes of a course

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/backUpChanges/README.md) | [Design](../../../design/use-cases/backUpChanges/README.md) | [Implementation](../../../implementation/use-cases/backUpChanges/README.md) | [Tests](../../../implementation/use-cases/backUpChanges/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Exceptions |
| Goal | Take the changes of a course and of its activities in their backup. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-017 |
| Domain entities | Scope, Node |

## Context

Moodle calls the plugin when it backs up a course or an activity.

How it is done: [Change a navigation for a course](page:guides/teachers/exceptions).

## Preconditions

- Someone with permission to back up starts a backup.

## Postconditions

- Success: The backup holds every node that the course or the activity changes, with its order.
- Failure: The backup is made without the changes.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Backs up the course and each activity. | Adds the rows of that context to the backup. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The site leaves the changes out of its backups. | Adds nothing. | End |
| A2 | 1 | The context changes nothing. | Adds an empty list. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-017 | The exceptions of a course travel in the backup of the course; a file holds the nodes of the site and the exceptions chosen for it. |
| RN-030 | Whether the changes of a course go in a backup and come back with a restore is decided by two defaults of Moodle. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
