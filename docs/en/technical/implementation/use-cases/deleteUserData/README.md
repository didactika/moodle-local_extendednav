---
id: UC-024
name: deleteUserData
title: Delete the data of people
status: draft
origin: code
sourceOfTruth: code
---

# UC-024 Delete the data of people — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteUserData/README.md) | [Analysis](../../../analysis/use-cases/deleteUserData/README.md) | [Design](../../../design/use-cases/deleteUserData/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

Design: [README](../../../design/use-cases/deleteUserData/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `provider::delete_data_for_user` | method | `classes/privacy/provider.php:208` | yes |
| `provider::forget_in_log` | method | `classes/privacy/provider.php:175` | yes |
| `observer::user_deleted` | method | `classes/observer.php:89` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| a_user_is_taken_off_the_log | main flow, RN-038 | `tests/privacy/provider_test.php:78` | passing |
| the_privacy_of_a_user | main flow | `tests/menu/preferences_test.php:283` | passing |
| No automated test | A1, A2 |  | not run |
