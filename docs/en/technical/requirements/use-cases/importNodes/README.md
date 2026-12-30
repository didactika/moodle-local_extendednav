---
id: UC-003
name: importNodes
title: Import navigations from a file
actor: Administrator, Teacher
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003, RF-010
includes:
extends:
entryPoints:
interface: screens
---

# UC-003 Import navigations from a file

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/importNodes/README.md) | [Design](../../../design/use-cases/importNodes/README.md) | [Implementation](../../../implementation/use-cases/importNodes/README.md) | [Tests](../../../implementation/use-cases/importNodes/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Administrator, Teacher |
| Package | Exchange |
| Goal | Bring the navigations of another site, or give a file to some categories and courses. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-003, RF-010 |
| Domain entities | NavigationFile, Node, Navigation, Scope |

## Context

The whole file is checked before anything is saved. From the page of a category, a course or an activity, the file changes only that context.

How it is done: [Import and export](page:guides/administrators/import-and-export).

## Preconditions

- The person holds `local/extendednav:manage` or, in a context, every capability to change its navigation.
- The file is YAML and has the list `nodes`.

## Postconditions

- Success: The nodes of the file are created or replaced, in the order of the file.
- Failure: Nothing changes on the site.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Import**. | Shows the field for the file, what to do with the nodes that exist and, for the whole site, the categories and courses that can receive it. |
| 2 | Uploads the file, chooses whether to keep or replace what exists, and imports. | Checks every node, saves them together and says how many were created, replaced and skipped. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | The file is not YAML or has no list of nodes. | Shows an error. | Step 1 |
| A2 | 2 | A node is not valid. | Lists every problem with its reason and imports nothing. | Step 1 |
| A3 | 2 | A node names something that the site does not have. | Leaves it out with a warning and imports the rest. | End |
| A4 | 2 | The person cancels. | Goes back to the list. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-006 | The whole of an import file is checked before anything is saved. |
| RN-022 | The changes of the single navigation of the activities of a version before 2.0 go to each kind that has the item; an item added goes to every kind; a change made for one activity goes to its kind only. |
| RN-033 | An import leaves out, with a warning, what names a category, a course, an activity or a user the site does not have. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
