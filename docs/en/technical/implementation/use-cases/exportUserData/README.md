---
id: UC-023
name: exportUserData
title: Export the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Export the data of a person — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportUserData/README.md) | [Analysis](../../../analysis/use-cases/exportUserData/README.md) | [Design](../../../design/use-cases/exportUserData/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/exportUserData/README.md#tests) |

Design: [README](../../../design/use-cases/exportUserData/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `provider::get_contexts_for_userid` | method | `classes/privacy/provider.php:87` | yes |
| `provider::export_user_data` | method | `classes/privacy/provider.php:125` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| the_changes_of_a_user_are_exported | main flow | `tests/privacy/provider_test.php:55` | passing |
| the_privacy_of_a_user | main flow | `tests/menu/preferences_test.php:283` | passing |
| No automated test | A1 |  | not run |
