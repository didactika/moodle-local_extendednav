---
id: UC-017
name: exportNodes
title: Export navigations to a file
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Export navigations to a file — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportNodes/README.md) | [Analysis](../../../analysis/use-cases/exportNodes/README.md) | [Design](../../../design/use-cases/exportNodes/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/exportNodes/README.md#tests) |

Design: [README](../../../design/use-cases/exportNodes/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `export.php` | page | `export.php:37` | yes |
| `exporter::export_file` | method | `classes/local/io/exporter.php:60` | yes |
| `search_export::execute` | web service | `classes/external/search_export.php:61` | yes |
| `manage_navigation::export_navigations` | web service | `classes/external/manage_navigation.php:244` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| export_import_round_trip | main flow | `tests/local/io/importer_test.php:48` | passing |
| the_export_finds_ten_at_a_time | A1 | `tests/external/manage_navigation_test.php:149` | passing |
| an_exception_goes_out_and_comes_back | A3, RN-017 | `tests/local/io/importer_scope_test.php:50` | passing |
| No automated test | A2 |  | not run |
