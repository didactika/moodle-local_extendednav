---
id: UC-020
name: openExceptions
title: See every exception of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 See every exception of the site — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openExceptions/README.md) | [Analysis](../../../analysis/use-cases/openExceptions/README.md) | [Design](../../../design/use-cases/openExceptions/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openExceptions/README.md#tests) |

Design: [README](../../../design/use-cases/openExceptions/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `exceptions.php` | page | `exceptions.php:31` | yes |
| `get_exceptions::execute` | web service | `classes/external/get_exceptions.php:62` | yes |
| `listing\exceptions::get` | method | `classes/local/listing/exceptions.php:48` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The overview lists the courses that change a navigation | main flow | `tests/behat/context_navigation.feature:44` | passing |
| get_exceptions | main flow, A1 | `tests/external/node_services_test.php:167` | passing |
| No automated test | A2 |  | not run |
