---
id: UC-016
name: changeVisibility
title: Show or hide items
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-023
includes:
extends:
entryPoints:
interface: screens
---

# UC-016 Show or hide items

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/changeVisibility/README.md) | [Design](../../../design/use-cases/changeVisibility/README.md) | [Implementation](../../../implementation/use-cases/changeVisibility/README.md) | [Tests](../../../implementation/use-cases/changeVisibility/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Teacher |
| Package | Navigation |
| Goal | Take items out of sight, or bring them back, in one step. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-023 |
| Domain entities | Node, Restriction, Scope |

## Context

Hiding can also hide the item from administrators and block its address, for whoever may restrict items.

How it is done: [Change the other navigations](page:guides/administrators/other-navigations).

## Preconditions

- The person holds `local/extendednav:manage` or, in the context, `local/extendednav:managecontext` and `local/extendednav:changevisibility`.

## Postconditions

- Success: Each item has its new visibility and the list shows it.
- Failure: The visibility does not change.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects the eye of an item, or selects several and **Hide**. | Asks whether to hide it from administrators too and to block its URL. |
| 2 | Decides and confirms. | Hides the items and draws the list again. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The item is hidden or restricted, and the person selects **Show**. | Makes it visible to everyone and stops blocking its URL, without asking. | End |
| A2 | 2 | The item can never be hidden. | Leaves it as it is; the question names it. | End |
| A3 | 2 | Blocking the URL would leave everyone without a landing page, or the item has no address of the site. | Hides it without blocking. | End |
| A4 | 2 | The person cancels. | Closes the question. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-003 | A change that would leave every user without a landing page is refused, and Site administration can never be hidden or nested. |
| RN-005 | Site administrators, external URLs, the pages of the administration, of the login and of this plugin, and the logs of an activity are never blocked. |
| RN-024 | The way to arrange the page is never hidden. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
