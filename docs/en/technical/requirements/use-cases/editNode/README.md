---
id: UC-014
name: editNode
title: Change an item
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001, RF-021
includes:
extends:
entryPoints:
interface: screens
---

# UC-014 Change an item

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/editNode/README.md) | [Design](../../../design/use-cases/editNode/README.md) | [Implementation](../../../implementation/use-cases/editNode/README.md) | [Tests](../../../implementation/use-cases/editNode/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Teacher |
| Package | Navigation |
| Goal | Rename, re-link, restrict or move an item, also one of Moodle. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-001, RF-021 |
| Domain entities | Node, Navigation, Restriction, Condition, Folder, ActivityRecord |

## Context

An empty field of an item of Moodle keeps what Moodle gives, translated to the language of each person.

How it is done: [Add or change items](page:guides/administrators/add-or-change-items).

## Preconditions

- The person may make at least one kind of change in the navigation.

## Postconditions

- Success: The navigation shows the item changed and the log keeps each field before and after.
- Failure: The item stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects the pencil of an item. | Shows its form, with the values of Moodle as placeholders in one of Moodle. |
| 2 | Changes the fields and saves. | Checks the item, saves it, records what changed and goes back to the list. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person may change only some fields. | Leaves the others out of the form. | Step 2 |
| A2 | 2 | The change is not valid. | Shows each error under its field. | Step 2 |
| A3 | 2 | The item goes to another folder. | Places it after the last item of that folder. | End |
| A4 | 2 | Some landing page is blocked for part of the people. | Saves and warns. | End |
| A5 | 2 | The person cancels. | Goes back to the list. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | A change that would leave every user without a landing page is refused, and Site administration can never be hidden or nested. |
| RN-008 | An item of Moodle with empty fields keeps the values of Moodle. |
| RN-015 | A node visible to everyone is shown to everyone. A restricted node needs roles, access restrictions (Moodle's Restrict access) or both, and is shown only when the ones it has all let the user see it; a node of a course is checked in that course. The roles and restrictions a node visible to everyone keeps from before are not used. |
| RN-034 | A node without a URL groups others: a submenu, a section, a category or a tab; only a group is offered as the parent of another node. |
| RN-041 | While Moodle's restricted access is turned off, the access restrictions of a node let everyone through, as those of an activity do: a node restricted only by them is shown to everyone and its URL is not blocked, and one with roles too is restricted by its roles alone. Saving a node meanwhile keeps its restrictions, which apply again when restricted access is turned on. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Visibility | `Restriction.visibility` |
| Roles | `Restriction.roles` |
| Languages | `Restriction.langs` |
