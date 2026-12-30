---
id: UC-025
name: importMenuSettings
title: Follow the menu settings of Moodle
actor: System
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-027
includes:
extends:
entryPoints:
interface: api
---

# UC-025 Follow the menu settings of Moodle

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/importMenuSettings/README.md) | [Design](../../../design/use-cases/importMenuSettings/README.md) | [Implementation](../../../implementation/use-cases/importMenuSettings/README.md) | [Tests](../../../implementation/use-cases/importMenuSettings/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | System |
| Package | Exchange |
| Goal | Keep the items that an administrator writes in the menu settings of Moodle. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-027 |
| Domain entities | Navigation, Node |

## Context

The settings are **Custom menu items** and **User menu items**. They are read when the plugin is installed and each time they change.

How it is done: [The items of Moodle](page:concepts/moodles-own-items).

## Preconditions

- The plugin is installed.

## Postconditions

- Success: Every line of the setting has its item, with its tooltip and its languages.
- Failure: The task runs again with the next cron.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Saves one of the two settings. | Queues the import. |
| 2 | The cron runs the task. | Reads each line and adds, updates or removes its item. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The setting is another one, or the plugin itself changed it. | Does nothing. | End |
| A2 | 1 | The plugin is being installed. | Reads both settings at once, without the task. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-002 | A node key is unique within its menu, and only letters, numbers, underscores and hyphens are allowed. |
| RN-008 | An item of Moodle with empty fields keeps the values of Moodle. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)
