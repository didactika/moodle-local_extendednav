---
id: UC-002
name: reorderNodes
title: Order the items
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002
includes:
extends:
entryPoints:
interface: screens
---

# UC-002 Order the items

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/reorderNodes/README.md) | [Design](../../../design/use-cases/reorderNodes/README.md) | [Implementation](../../../implementation/use-cases/reorderNodes/README.md) | [Tests](../../../implementation/use-cases/reorderNodes/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Teacher |
| Package | Navigation |
| Goal | Put the items of a navigation in the order that suits its users. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-002 |
| Domain entities | Node, Navigation, Folder, Scope |

## Context

Each row has a handle to drag it, and the arrow keys move it one place. The handles are not there while a search or a filter is on.

How it is done: [Order the items](page:guides/administrators/order-items).

## Preconditions

- The person holds `local/extendednav:manage`, is a site administrator or, in a category, a course or an activity, holds `local/extendednav:managecontext` and `local/extendednav:changeorder`.

## Postconditions

- Success: The navigation shows the new order at once.
- Failure: The order stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Drags one or more items and drops them beside another one. | Checks that they are siblings, saves the order and draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person presses the up or down arrow on the handle. | Moves the item one place among its siblings. | End |
| A2 | 1 | The items are not siblings of the one they are dropped beside. | Refuses the change. | End |
| A3 | 1 | The navigation is the one of a category, a course, an activity or a user. | Keeps the order as its own, without turning any item into an exception. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-007 | Reordering keeps a parent with its submenu, and a submenu item moves only among its siblings. |
| RN-013 | When a scope moves any node, it sets the order of its whole navigation and nothing else: the nodes it does not change keep following what is around it. |
| RN-036 | In a category, a course or an activity each kind of change has its own capability; a user holds only the ones to arrange their own page. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
