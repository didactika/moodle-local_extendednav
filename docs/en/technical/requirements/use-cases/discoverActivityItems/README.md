---
id: UC-008
name: discoverActivityItems
title: Find the items of a kind of activity
actor: Administrator, Scheduler
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-012
includes:
extends:
entryPoints:
interface: screens
---

# UC-008 Find the items of a kind of activity

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/discoverActivityItems/README.md) | [Design](../../../design/use-cases/discoverActivityItems/README.md) | [Implementation](../../../implementation/use-cases/discoverActivityItems/README.md) | [Tests](../../../implementation/use-cases/discoverActivityItems/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Scheduler |
| Package | Navigation |
| Goal | Have in the list the items that Moodle and its plugins add to each kind of activity, before anyone opens one. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-012 |
| Domain entities | Navigation, Node |

## Context

The scheduled task does it every night for every kind; **Find items** does it at once for one.

How it is done: [Change the other navigations](page:guides/administrators/other-navigations).

## Preconditions

- The site has activities of that kind.

## Postconditions

- Success: The new items are in the navigation of the kind.
- Failure: The items found until then stay in the list.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Find items** in the navigation of a kind of activity. | Builds the navigation of its most recent activities, records the new items and says how many activities it looked at and how many items it found. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The scheduled task starts it. | Goes through every kind the site uses. | End |
| A2 | 1 | The navigation of an activity cannot be built. | Skips it and goes on with the next. | Step 1 |
| A3 | 1 | The time allowed runs out. | Records what it has and stops. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-019 | Each kind of activity has its own navigation: a change made in it applies to every activity of that kind and to no other kind. |
| RN-020 | An item of the navigation of a kind of activity is listed as soon as one activity of that kind shows it, on a page or when the activities are looked through. |
| RN-021 | An item that Moodle numbers is known by the path of its address, so it has the same key on every page. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
