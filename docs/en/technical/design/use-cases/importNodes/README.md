---
id: UC-003
name: importNodes
title: Import navigations from a file
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Import navigations from a file — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importNodes/README.md) | [Analysis](../../../analysis/use-cases/importNodes/README.md) | **Design** | [Implementation](../../../implementation/use-cases/importNodes/README.md) | [Tests](../../../implementation/use-cases/importNodes/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/importNodes/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `import.php` | page | `import.php:36` |
| `yaml::parse` | method | `classes/yaml.php:61` |
| `importer::import` | method | `classes/local/io/importer.php:67` |
| `manager::save_many` | method | `classes/local/node/manager.php:152` |
| `manage_navigation::import_navigations` | web service | `classes/external/manage_navigation.php:289` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `import.php` | `menu`, `contextid`, `yamlfile`, `conflict_action` | redirect with the totals | `err_invalid_yaml_format`, `err_invalid_yaml_structure`, `err_import_duplicate`, `err_import_order` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | create and update |
| `config_plugins` | update the switch of each navigation |
