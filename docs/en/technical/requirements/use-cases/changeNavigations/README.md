---
id: UC-012
name: changeNavigations
title: Change the navigations from another system
actor: Integration
package: Integration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-018
includes:
extends:
entryPoints:
interface: api
---

# UC-012 Change the navigations from another system

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/changeNavigations/README.md) | [Design](../../../design/use-cases/changeNavigations/README.md) | [Implementation](../../../implementation/use-cases/changeNavigations/README.md) | [Tests](../../../implementation/use-cases/changeNavigations/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | Integration |
| Package | Integration |
| Goal | Read and change the navigations without opening Moodle. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-018 |
| Domain entities | Node, Navigation, Scope, Restriction |

## Context

The functions are gathered in the external service **Extended navigation**, which is off until an administrator enables it and lets each user in.

How it is done: [Change the navigations from another system](page:guides/developers/web-services).

## Preconditions

- The service is enabled and the user of the token is authorised in it.
- The user holds the same capabilities as on the page that does the same.

## Postconditions

- Success: The navigation is changed as if it had been done on its page.
- Failure: Nothing changes and the answer says why.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Asks for the navigations or for the nodes of one. | Returns them, with the state of each one. |
| 2 | Sends a node with the fields to set. | Keeps the fields not sent, checks the node as the form does, saves it and returns its identifier and the warnings. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The user lacks the capability. | Returns an error of permissions. | End |
| A2 | 2 | The node is not valid, or names an unknown navigation. | Returns every problem and saves nothing. | End |
| A3 | 2 | A field may not be changed in that context. | Names the fields and saves nothing. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | A node key is unique within its menu, and only letters, numbers, underscores and hyphens are allowed. |
| RN-032 | A web service applies the same rules and the same capabilities as the page that does the same. |
| RN-036 | In a category, a course or an activity each kind of change has its own capability; a user holds only the ones to arrange their own page. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
