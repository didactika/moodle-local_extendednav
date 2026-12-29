---
id: UC-018
name: switchNavigation
title: Turn a navigation or the plugin on or off
actor: Administrator
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-024
includes:
extends:
entryPoints:
interface: screens
---

# UC-018 Turn a navigation or the plugin on or off

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/switchNavigation/README.md) | [Design](../../../design/use-cases/switchNavigation/README.md) | [Implementation](../../../implementation/use-cases/switchNavigation/README.md) | [Tests](../../../implementation/use-cases/switchNavigation/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator |
| Package | Navigation |
| Goal | Go back to what Moodle draws without losing the changes made. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-024 |
| Domain entities | Navigation, Restriction |

## Context

**Navigation status** gathers the switch of the plugin and the one of every navigation.

How it is done: [Turn the navigations on or off](page:guides/administrators/turn-navigations-off).

## Preconditions

- The person holds `local/extendednav:manage` or is a site administrator.

## Postconditions

- Success: Moodle draws the navigations that are off; the nodes and their order are kept.
- Failure: The switch goes back to its place.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Presses the switch of a navigation that blocks no page. | Saves its state at once and applies it from the next page. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The navigation is on and some of its nodes block a page. | Asks first: those pages can be opened again. | Step 1 |
| A2 | 1 | The switch is the one of the whole plugin. | Asks first, turns every navigation off and keeps the state of each one. | End |
| A3 | 1 | An upgrade of the plugin is pending. | Changes nothing on the site, and says so. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-004 | A blocked URL sends the user to the first fallback page they may open; when none is allowed, to an explanation page. A navigation that is off blocks nothing, and an exception blocks only the pages inside its context. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
