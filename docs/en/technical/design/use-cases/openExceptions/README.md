---
id: UC-020
name: openExceptions
title: See every exception of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 See every exception of the site — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openExceptions/README.md) | [Analysis](../../../analysis/use-cases/openExceptions/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openExceptions/README.md) | [Tests](../../../implementation/use-cases/openExceptions/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openExceptions/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `exceptions.php` | page | `exceptions.php:29` |
| `get_exceptions::execute` | web service | `classes/external/get_exceptions.php:62` |
| `listing\exceptions::get` | method | `classes/local/listing/exceptions.php:48` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_get_exceptions` | `search`, `kind`, `page`, `perpage` | `rows`, `total` | `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read |
