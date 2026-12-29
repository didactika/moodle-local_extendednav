---
id: UC-026
name: deleteObsoleteChanges
title: Forget what no longer exists
actor: System
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-028
includes:
extends:
entryPoints:
interface: api
---

# UC-026 Forget what no longer exists

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/deleteObsoleteChanges/README.md) | [Design](../../../design/use-cases/deleteObsoleteChanges/README.md) | [Implementation](../../../implementation/use-cases/deleteObsoleteChanges/README.md) | [Tests](../../../implementation/use-cases/deleteObsoleteChanges/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Exceptions |
| Goal | Leave no change that names a deleted role, category, course or activity. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-028 |
| Domain entities | Scope, Node, Restriction |

## Context

Moodle warns the plugin with an event each time one is deleted.

How it is done: [Change a navigation for a course](page:guides/teachers/exceptions).

## Preconditions

- Something that a node names is deleted.

## Postconditions

- Success: No node or exception names what was deleted.
- Failure: The rows left are deleted with the next event.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Deletes a category, a course or an activity. | Deletes its exceptions and those of everything it held. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | A role is deleted. | Takes it off every node restricted to it, and records the change. | End |
| A2 | 1 | An upgrade of the plugin is pending. | Does nothing until it ends. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-040 | Deleting a category, a course or an activity deletes its exceptions and the ones of everything inside it; resetting a course keeps them. |
| RN-042 | Deleting a role takes it off every node restricted to it. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
