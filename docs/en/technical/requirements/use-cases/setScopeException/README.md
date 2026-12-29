---
id: UC-007
name: setScopeException
title: Change the navigation of a category, a course or an activity
actor: Teacher
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008, RF-013, RF-019
includes:
extends:
entryPoints:
interface: screens
---

# UC-007 Change the navigation of a category, a course or an activity

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/setScopeException/README.md) | [Design](../../../design/use-cases/setScopeException/README.md) | [Implementation](../../../implementation/use-cases/setScopeException/README.md) | [Tests](../../../implementation/use-cases/setScopeException/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Teacher |
| Package | Exceptions |
| Goal | Give a category, a course or an activity its own items while the rest of the site keeps its navigation. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-008, RF-013, RF-019 |
| Domain entities | Scope, Node, Navigation, Restriction |

## Context

The page **Navigation** opens from the menu of the category, the course or the activity. Everything inside a category follows it, and the nearest change wins.

How it is done: [Change a navigation for a course](page:guides/teachers/exceptions).

## Preconditions

- The person holds `local/extendednav:viewcontext` or `local/extendednav:managecontext` in the context, and the capability of each kind of change.

## Postconditions

- Success: The item changes there and in everything inside, and is marked as an exception.
- Failure: The context keeps following the site.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Navigation** in the context. | Lists the items the context sees and whether each is inherited or its own. |
| 2 | Changes an item: hides it, renames it, restricts it or changes its link. | Copies the item for the context with the change and draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person may only look. | Shows the list with its actions disabled. | End |
| A2 | 2 | The person may not make that kind of change. | Refuses it; the form does not offer the field. | Step 1 |
| A3 | 2 | The change leaves the item equal to the one it inherits. | Removes the exception. | Step 1 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-012 | The nearest scope to a page wins for each node: the activity, then the course, then the categories around it, then the site. |
| RN-018 | A category, a course or an activity changes its navigations on its own page, by whoever manages the navigation of the site or holds local/extendednav:managecontext in that context; the site administration only lists them. |
| RN-036 | In a category, a course or an activity each kind of change has its own capability; a user holds only the ones to arrange their own page. |
| RN-039 | A node of a scope equal to the one it inherits is not an exception and keeps no row. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
