---
id: UC-001
name: createNode
title: Add an item
actor: Administrator, Teacher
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

# UC-001 Add an item

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/createNode/README.md) | [Design](../../../design/use-cases/createNode/README.md) | [Implementation](../../../implementation/use-cases/createNode/README.md) | [Tests](../../../implementation/use-cases/createNode/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Teacher |
| Package | Navigation |
| Goal | Add a link or a group of links to a navigation. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-001 |
| Domain entities | Node, Navigation, Restriction, Folder, ActivityRecord |

## Context

The form adapts to the navigation: a submenu in the menus, a section in the Preferences page, a tab or a category in the site administration, and only links in the navigation of a course, an activity or a category.

How it is done: [Add or change items](page:guides/administrators/add-or-change-items).

## Preconditions

- The person holds `local/extendednav:manage`, is a site administrator or, in a category, a course or an activity, holds `local/extendednav:managecontext` and `local/extendednav:addnodes`.

## Postconditions

- Success: The item is at the end of its navigation and its creation is in the activity log.
- Failure: Nothing is saved and the form says what to correct.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Add node** in a navigation. | Shows the form with the types of item that the navigation has. |
| 2 | Chooses the type, writes the key, the title and the URL, decides who sees it, and saves. | Checks the item, saves it, records the change and goes back to the list. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person may not add items in that context. | Shows an error of permissions. | End |
| A2 | 2 | A field is not valid: a repeated key, a link without a URL, a restricted item without roles or conditions. | Shows each error under its field. | Step 2 |
| A3 | 2 | The item would leave everyone without a landing page. | Refuses it. | Step 2 |
| A4 | 2 | The person cancels. | Goes back to the list. | End |
| A5 | 2 | The item is a tab or a category of the site administration, still empty. | Opens the list inside it, to add its pages. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | A node key is unique within its menu, and only letters, numbers, underscores and hyphens are allowed. |
| RN-003 | A change that would leave every user without a landing page is refused, and Site administration can never be hidden or nested. |
| RN-015 | A node visible to everyone is shown to everyone. A restricted node needs roles, access restrictions (Moodle's Restrict access) or both, and is shown only when the ones it has all let the user see it; a node of a course is checked in that course. The roles and restrictions a node visible to everyone keeps from before are not used. |
| RN-034 | A node without a URL groups others: a submenu, a section, a category or a tab; only a group is offered as the parent of another node. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Node key | `Node.nodekey` |
| Title | `Node.title` |
