---
id: UC-022
name: resetException
title: Return an item to what the site sets
actor: Teacher, User
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
entryPoints:
interface: screens
---

# UC-022 Return an item to what the site sets

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/resetException/README.md) | [Design](../../../design/use-cases/resetException/README.md) | [Implementation](../../../implementation/use-cases/resetException/README.md) | [Tests](../../../implementation/use-cases/resetException/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Teacher, User |
| Package | Exceptions |
| Goal | Give up a change, or the own order, and follow the site again. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-008 |
| Domain entities | Scope, Node |

## Context

The order and the changes of the items are kept apart: giving one up leaves the other.

How it is done: [Change a navigation for a course](page:guides/teachers/exceptions).

## Preconditions

- The person may delete nodes in the context, or order them to give up the order.

## Postconditions

- Success: The item, or the order, follows what is around the context.
- Failure: The exception stays.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Go back** in the row of an exception and confirms. | Removes the change; the item keeps its place. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The item exists only in that context. | Deletes it. | End |
| A2 | 1 | The person selects **Go back to the inherited order**. | Removes the order and keeps what was changed in each item. | End |
| A3 | 1 | The person cancels. | Leaves the exception. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-013 | When a scope moves any node, it sets the order of its whole navigation and nothing else: the nodes it does not change keep following what is around it. |
| RN-039 | A node of a scope equal to the one it inherits is not an exception and keeps no row. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
