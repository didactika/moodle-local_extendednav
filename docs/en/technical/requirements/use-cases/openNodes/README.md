---
id: UC-013
name: openNodes
title: See the items of a navigation
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011, RF-021
includes:
extends:
entryPoints:
interface: screens
---

# UC-013 See the items of a navigation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openNodes/README.md) | [Design](../../../design/use-cases/openNodes/README.md) | [Implementation](../../../implementation/use-cases/openNodes/README.md) | [Tests](../../../implementation/use-cases/openNodes/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Teacher |
| Package | Navigation |
| Goal | Find an item and know who sees it. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-011, RF-021 |
| Domain entities | Navigation, Node, Folder, Restriction |

## Context

The list has every item of the navigation, so that the whole of it can be ordered. Nothing reloads the page.

How it is done: [Change the other navigations](page:guides/administrators/other-navigations).

## Preconditions

- The person holds `local/extendednav:manage` or, in a context, `local/extendednav:viewcontext`.

## Postconditions

- Success: The list shows the items that match, each with its visibility and its restrictions.
- Failure: The list says that nothing matches.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Chooses a navigation. | Lists its items, with a count for each visibility, origin and restriction. |
| 2 | Searches by title, key or URL, or chooses a filter. | Shows what matches in every level. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person opens a folder. | Shows its items and the path back. | Step 2 |
| A2 | 1 | The person chooses the activities. | Lists the kinds of activity in pages; one is chosen to see its items. | Step 1 |
| A3 | 2 | Nothing matches. | Says so and offers to clear the filters. | Step 2 |
| A4 | 1 | The navigation has no item recorded yet. | Offers to open a page that shows it, to find them. | Step 1 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-034 | A node without a URL groups others: a submenu, a section, a category or a tab; only a group is offered as the parent of another node. |
| RN-035 | A search or a filter of the list looks in every level of the folders. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
