---
id: UC-009
name: arrangePreferences
title: Arrange my Preferences page
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Arrange my Preferences page — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/arrangePreferences/README.md) | [Analysis](../../../analysis/use-cases/arrangePreferences/README.md) | **Design** | [Implementation](../../../implementation/use-cases/arrangePreferences/README.md) | [Tests](../../../implementation/use-cases/arrangePreferences/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/arrangePreferences/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `local_extendednav_extend_navigation_user_settings` | function | `lib.php:80` |
| `preferences_injector::apply` | method | `classes/local/navigation/preferences_injector.php:114` |
| `context_scope::PERSONAL` | constant | `classes/local/navigation/context_scope.php:48` |
| `access::is_protected` | method | `classes/local/node/access.php:101` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `context.php` | `contextid` of the user | own list | `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | create, update or delete in the context of the user |
