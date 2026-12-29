---
id: UC-001
name: createNode
title: Add an item
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Add an item — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createNode/README.md) | [Analysis](../../../analysis/use-cases/createNode/README.md) | [Design](../../../design/use-cases/createNode/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/createNode/README.md#tests) |

Design: [README](../../../design/use-cases/createNode/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `edit.php` | page | `edit.php:39` | yes |
| `node_form::validation` | method | `classes/form/node_form.php:448` | yes |
| `validator::validate` | method | `classes/local/node/validator.php:47` | yes |
| `manager::create` | method | `classes/local/node/manager.php:122` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| An administrator adds a custom item from the management page | main flow | `tests/behat/primary_navigation.feature:21` | passing |
| Custom nodes need a title and a URL | A2 | `tests/behat/node_form.feature:126` | passing |
| Every fallback page cannot be blocked for everyone | A3 | `tests/behat/node_form.feature:113` | passing |
| A tab of the plugin holds a page, and Add node starts in the level open | A5 | `tests/behat/site_administration.feature:44` | passing |
| No automated test | A1, A4 |  | not run |
