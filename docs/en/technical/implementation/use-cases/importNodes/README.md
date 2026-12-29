---
id: UC-003
name: importNodes
title: Import navigations from a file
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Import navigations from a file — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importNodes/README.md) | [Analysis](../../../analysis/use-cases/importNodes/README.md) | [Design](../../../design/use-cases/importNodes/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/importNodes/README.md#tests) |

Design: [README](../../../design/use-cases/importNodes/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `import.php` | page | `import.php:36` | yes |
| `yaml::parse` | method | `classes/yaml.php:61` | yes |
| `importer::import` | method | `classes/local/io/importer.php:67` | yes |
| `manager::save_many` | method | `classes/local/node/manager.php:152` | yes |
| `manage_navigation::import_navigations` | web service | `classes/external/manage_navigation.php:289` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A valid file is imported | main flow | `tests/behat/import_export.feature:13` | passing |
| import_is_all_or_nothing | A2, RN-006 | `tests/local/io/importer_test.php:154` | passing |
| the_scope_is_checked | A3 | `tests/local/io/importer_scope_test.php:137` | passing |
| conflicts | main flow | `tests/local/io/importer_test.php:174` | passing |
| No automated test | A1, A4 |  | not run |
