---
id: UC-003
name: importNodes
title: Importar navegaciones de un archivo
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Importar navegaciones de un archivo — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importNodes/README.md) | [Análisis](../../../analysis/use-cases/importNodes/README.md) | [Diseño](../../../design/use-cases/importNodes/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/importNodes/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/importNodes/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `import.php` | página | `import.php:36` | sí |
| `yaml::parse` | método | `classes/yaml.php:61` | sí |
| `importer::import` | método | `classes/local/io/importer.php:67` | sí |
| `manager::save_many` | método | `classes/local/node/manager.php:152` | sí |
| `manage_navigation::import_navigations` | servicio web | `classes/external/manage_navigation.php:289` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| A valid file is imported | flujo principal | `tests/behat/import_export.feature:13` | pasa |
| import_is_all_or_nothing | A2, RN-006 | `tests/local/io/importer_test.php:154` | pasa |
| the_scope_is_checked | A3 | `tests/local/io/importer_scope_test.php:134` | pasa |
| conflicts | flujo principal | `tests/local/io/importer_test.php:174` | pasa |
| Sin prueba automática | A1, A4 |  | sin ejecutar |
