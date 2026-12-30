---
id: UC-013
name: openNodes
title: See the items of a navigation
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 See the items of a navigation — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openNodes/README.md) | [Analysis](../../../analysis/use-cases/openNodes/README.md) | [Design](../../../design/use-cases/openNodes/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openNodes/README.md#tests) |

Design: [README](../../../design/use-cases/openNodes/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `ManageNodes` | component | `js/esm/src/ManageNodes.tsx:376` | yes |
| `get_nodes::execute` | web service | `classes/external/get_nodes.php:72` | yes |
| `listing\nodes::get` | method | `classes/local/listing/nodes.php:92` | yes |
| `listing\kinds::get` | method | `classes/local/listing/kinds.php:53` | yes |
| `sample_page::for_navigation` | method | `classes/local/navigation/sample_page.php:34` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| The list is searched and filtered by visibility | main flow | `tests/behat/manage_page.feature:54` | passing |
| the_list_filters_and_counts | main flow, RN-035 | `tests/local/listing/nodes_test.php:92` | passing |
| The tree is browsed one level at a time | A1 | `tests/behat/site_administration.feature:14` | passing |
| The kinds of activity come in pages, and a search finds the ones of any page | A2 | `tests/behat/context_navigation.feature:116` | passing |
| No automated test | A3, A4 |  | not run |
