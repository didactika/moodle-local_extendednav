---
id: UC-020
name: openExceptions
title: See every exception of the site
actor: Administrator
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-025
includes:
extends:
entryPoints:
interface: screens
---

# UC-020 See every exception of the site

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/openExceptions/README.md) | [Design](../../../design/use-cases/openExceptions/README.md) | [Implementation](../../../implementation/use-cases/openExceptions/README.md) | [Tests](../../../implementation/use-cases/openExceptions/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Exceptions |
| Goal | Know which categories, courses and activities change a navigation. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-025 |
| Domain entities | Scope, Navigation |

## Context

The list looks exceptions up; they are changed on the page of each context. What each person arranges in their preferences is not listed.

How it is done: [Change a navigation for a course](page:guides/teachers/exceptions).

## Preconditions

- The person holds `local/extendednav:manage` or is a site administrator.

## Postconditions

- Success: The administrator is on the page of the context, or knows what it changes.
- Failure: The list says that there is none.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Exceptions**. | Lists the contexts in pages, with how many nodes each one changes. |
| 2 | Selects one. | Opens its page **Navigation**. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person searches, or chooses a kind of context. | Shows the ones that match; an activity is found by its course. | Step 1 |
| A2 | 1 | The site has no exception. | Says so. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-013 | When a scope moves any node, it sets the order of its whole navigation and nothing else: the nodes it does not change keep following what is around it. |
| RN-018 | A category, a course or an activity changes its navigations on its own page, by whoever manages the navigation of the site or holds local/extendednav:managecontext in that context; the site administration only lists them. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
