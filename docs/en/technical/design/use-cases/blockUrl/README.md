---
id: UC-005
name: blockUrl
title: Open a page whose item is hidden
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Open a page whose item is hidden — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/blockUrl/README.md) | [Analysis](../../../analysis/use-cases/blockUrl/README.md) | **Design** | [Implementation](../../../implementation/use-cases/blockUrl/README.md) | [Tests](../../../implementation/use-cases/blockUrl/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/blockUrl/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `hooks::before_http_headers` | method | `classes/hooks.php:62` |
| `access_guard::check` | method | `classes/local/navigation/access_guard.php:61` |
| `access_guard::evaluate` | method | `classes/local/navigation/access_guard.php:94` |
| `restricted.php` | page | `restricted.php:32` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `access_guard::evaluate` | address, user, context | nothing, an address or an empty text | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read |
