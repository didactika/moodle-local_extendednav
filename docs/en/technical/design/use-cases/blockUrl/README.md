---
id: UC-005
name: blockUrl
title: Block the pages of hidden items
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Block the pages of hidden items — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/blockUrl/README.md) | [Analysis](../../../analysis/use-cases/blockUrl/README.md) | **Design** | [Implementation](../../../implementation/use-cases/blockUrl/README.md) | [Tests](../../../implementation/use-cases/blockUrl/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/blockUrl/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `hooks::before_http_headers` | hook | `classes/hooks.php` |
| `access_guard::check` | service | `classes/local/navigation/access_guard.php` |
| `access_guard::evaluate` | service | `classes/local/navigation/access_guard.php` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `access_guard::evaluate(current, userid, context, addresses)` | the site path, the user, the context of the page, whose exceptions apply, and the addresses that the nodes of Moodle have in it | null when allowed, the path to go to, or an empty string | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read |
