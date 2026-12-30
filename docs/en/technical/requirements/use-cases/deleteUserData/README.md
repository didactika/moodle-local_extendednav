---
id: UC-024
name: deleteUserData
title: Delete the data of people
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

# UC-024 Delete the data of people

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/deleteUserData/README.md) | [Design](../../../design/use-cases/deleteUserData/README.md) | [Implementation](../../../implementation/use-cases/deleteUserData/README.md) | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Privacy |
| Goal | Remove what the plugin keeps about people without losing the history of the site. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-026 |
| Domain entities | Scope, ActivityRecord |

## Context

It happens with a data deletion request and with the retention of Moodle. Deleting a user removes their preferences.

How it is done: [Privacy](page:reference/privacy).

## Preconditions

- Moodle has approved the deletion.

## Postconditions

- Success: The preferences are deleted and the entries of the log no longer say who nor from where.
- Failure: The data stays until the deletion is asked for again.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Asks to delete the data of a person in the context of the user. | Deletes how the person arranged their preferences. |
| 2 | Asks to delete them in the context of the site. | Takes the person and the address off the entries of the log. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 2 | Moodle asks for everyone in the context. | Takes every person off the log. | End |
| A2 | 1 | The user is deleted, with no data request. | Deletes the preferences only. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-023 | What a user arranges on their page is kept as changes of their own context, applies only to them and is deleted with the user. |
| RN-038 | Deleting the data of a user keeps their entries of the activity log, without the user and their address. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
