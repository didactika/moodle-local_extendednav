---
id: UC-017
name: exportNodes
title: Export navigations to a file
actor: Administrator, Teacher
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003, RF-020
includes:
extends:
entryPoints:
interface: screens
---

# UC-017 Export navigations to a file

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/exportNodes/README.md) | [Design](../../../design/use-cases/exportNodes/README.md) | [Implementation](../../../implementation/use-cases/exportNodes/README.md) | [Tests](../../../implementation/use-cases/exportNodes/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Teacher |
| Package | Exchange |
| Goal | Take the navigations to another site, or keep a copy of them. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003, RF-020 |
| Domain entities | NavigationFile, Navigation, Node, Scope |

## Context

The file is YAML and names each context by something that means the same on another site: the short name of a course, the username of a user.

How it is done: [Import and export](page:guides/administrators/import-and-export).

## Preconditions

- The person holds `local/extendednav:manage` or, in a context, may see its navigation.

## Postconditions

- Success: The browser downloads the file.
- Failure: No file is made and the page says why.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens **Export** and chooses this navigation or every one. | Writes the nodes, their order and whether each navigation is on, and sends the file. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person selects **Choose what to export**. | Offers navigations, users, courses and categories, found ten at a time, and exports the chosen ones. | End |
| A2 | 1 | There is no node to write. | Says so and sends no file. | End |
| A3 | 1 | The export starts on the page of a category, a course or an activity. | Writes only the changes of that context. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-017 | The exceptions of a course travel in the backup of the course; a file holds the nodes of the site and the exceptions chosen for it. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)

| Field | Goes to |
| --- | --- |
| Courses | `Scope.contextid` |
| Categories | `Scope.contextid` |
