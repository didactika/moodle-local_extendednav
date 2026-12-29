---
id: UC-019
name: openActivityLog
title: See who changed a navigation
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 See who changed a navigation — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openActivityLog/README.md) | [Analysis](../../../analysis/use-cases/openActivityLog/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openActivityLog/README.md) | [Tests](../../../implementation/use-cases/openActivityLog/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openActivityLog/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `activity.php` | page | `activity.php:34` |
| `get_activity::execute` | web service | `classes/external/get_activity.php:70` |
| `listing\activity::get` | method | `classes/local/listing/activity.php:54` |
| `log::record` | method | `classes/local/node/log.php:44` |
| `copy_activity_log::copy` | method | `classes/task/copy_activity_log.php:81` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_get_activity` | `menu`, `search`, `actions`, `datefrom`, `dateto`, `page` | `rows`, `total` | `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav_log` | read |
