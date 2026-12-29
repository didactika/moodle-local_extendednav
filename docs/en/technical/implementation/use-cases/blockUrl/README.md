---
id: UC-005
name: blockUrl
title: Open a page whose item is hidden
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Open a page whose item is hidden — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/blockUrl/README.md) | [Analysis](../../../analysis/use-cases/blockUrl/README.md) | [Design](../../../design/use-cases/blockUrl/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/blockUrl/README.md#tests) |

Design: [README](../../../design/use-cases/blockUrl/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `hooks::before_http_headers` | method | `classes/hooks.php:62` | yes |
| `access_guard::check` | method | `classes/local/navigation/access_guard.php:61` | yes |
| `access_guard::evaluate` | method | `classes/local/navigation/access_guard.php:94` | yes |
| `restricted.php` | page | `restricted.php:32` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Users who cannot see a blocking item are sent to the Dashboard | main flow | `tests/behat/block_access.feature:20` | passing |
| immune_pages | A1, RN-005 | `tests/local/navigation/access_guard_test.php:159` | passing |
| allowed_node_opens_blocked_url | A2 | `tests/local/navigation/access_guard_test.php:94` | passing |
| Users see an error when every fallback page is blocked for them | A3 | `tests/behat/block_access.feature:49` | passing |
| exception_blocks_inside_its_context | RN-004 | `tests/local/navigation/access_guard_test.php:201` | passing |
