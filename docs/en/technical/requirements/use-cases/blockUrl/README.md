---
id: UC-005
name: blockUrl
title: Open a page whose item is hidden
actor: User
package: Display
status: draft
origin: code
sourceOfTruth: code
requirement: RF-005
includes:
extends:
entryPoints:
interface: screens
---

# UC-005 Open a page whose item is hidden

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/blockUrl/README.md) | [Design](../../../design/use-cases/blockUrl/README.md) | [Implementation](../../../implementation/use-cases/blockUrl/README.md) | [Tests](../../../implementation/use-cases/blockUrl/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Display |
| Goal | Be taken to a page one may open instead of a blocked one. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-005 |
| Domain entities | Node, Navigation, Restriction, Scope |

## Context

Only the items marked with **Block URL access** block, and only pages that open in the browser. It shapes the navigation; it does not replace the permissions of Moodle.

How it is done: [How blocking works](page:concepts/how-blocking-works).

## Preconditions

- The person is logged in, is not a guest and is not a site administrator.

## Postconditions

- Success: The person is on a page they may open.
- Failure: The person sees a page that explains that the page is not available.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens the address of an item hidden from them. | Finds that the item blocks the page and that no item the person sees opens it. |
| 2 |  | Takes the person to the first landing page they may open: Dashboard, Site home, My courses or the default home page. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The page is never blocked, or its navigation is off. | Opens the page. | End |
| A2 | 1 | Another item that the person sees leads to the same page. | Opens the page. | End |
| A3 | 2 | Every landing page is blocked for the person. | Shows the page that explains it. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-004 | A blocked URL sends the user to the first fallback page they may open; when none is allowed, to an explanation page. A navigation that is off blocks nothing, and an exception blocks only the pages inside its context. |
| RN-005 | Site administrators, external URLs, the pages of the administration, of the login and of this plugin, and the logs of an activity are never blocked. |
| RN-041 | While Moodle's restricted access is turned off, the access restrictions of a node let everyone through, as those of an activity do: a node restricted only by them is shown to everyone and its URL is not blocked, and one with roles too is restricted by its roles alone. Saving a node meanwhile keeps its restrictions, which apply again when restricted access is turned on. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
