---
id: UC-023
name: exportUserData
title: Export the data of a person
actor: System
package: Privacy
status: draft
origin: code
sourceOfTruth: code
requirement: RF-026
includes:
extends:
entryPoints:
interface: api
---

# UC-023 Export the data of a person

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/exportUserData/README.md) | [Design](../../../design/use-cases/exportUserData/README.md) | [Implementation](../../../implementation/use-cases/exportUserData/README.md) | [Tests](../../../implementation/use-cases/exportUserData/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Privacy |
| Goal | Hand a person what the plugin keeps about them. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-026 |
| Domain entities | Scope, ActivityRecord |

## Context

Moodle asks for it when a data request is approved.

How it is done: [Privacy](page:reference/privacy).

## Preconditions

- A data request of the person is approved.

## Postconditions

- Success: The export holds how the person arranged their preferences and the changes the log has of them.
- Failure: The export has nothing of the plugin.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Asks where the plugin has data of the person. | Answers with the context of the user and the one of the site. |
| 2 | Asks for the data of those contexts. | Writes the preferences in the one of the user and the changes in the one of the site. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person arranged nothing and changed nothing. | Answers with no context. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-023 | What a user arranges on their page is kept as changes of their own context, applies only to them and is deleted with the user. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
