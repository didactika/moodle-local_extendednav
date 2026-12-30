---
id: UC-015
name: deleteNodes
title: Delete items
actor: Administrator
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001
includes:
extends:
entryPoints:
interface: screens
---

# UC-015 Delete items

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/deleteNodes/README.md) | [Design](../../../design/use-cases/deleteNodes/README.md) | [Implementation](../../../implementation/use-cases/deleteNodes/README.md) | [Tests](../../../implementation/use-cases/deleteNodes/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Navigation |
| Goal | Remove from a navigation the items that are no longer needed. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-001 |
| Domain entities | Node, Navigation, Folder, Scope, ActivityRecord |

## Context

An item of Moodle can be deleted only when Moodle no longer adds it; it comes back if Moodle adds it again.

How it is done: [Add or change items](page:guides/administrators/add-or-change-items).

## Preconditions

- The person holds `local/extendednav:manage` or is a site administrator.

## Postconditions

- Success: The items are gone, with the changes that categories, courses and activities had made to them.
- Failure: The items stay.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects the bin of an item, or selects several and **Delete**. | Asks for confirmation. |
| 2 | Confirms. | Deletes them with their exceptions, records it and draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | Moodle still adds the item. | Has the button disabled, and leaves the item if it was selected with others. | End |
| A2 | 2 | The person cancels. | Closes the question. | End |
| A3 | 2 | The item holds others. | Leaves them at the top level, in the same place. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-014 | Deleting a node of the site deletes its exceptions. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
