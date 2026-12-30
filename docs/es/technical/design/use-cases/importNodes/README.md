---
id: UC-003
name: importNodes
title: Importar navegaciones de un archivo
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Importar navegaciones de un archivo — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importNodes/README.md) | [Análisis](../../../analysis/use-cases/importNodes/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/importNodes/README.md) | [Pruebas](../../../implementation/use-cases/importNodes/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/importNodes/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `import.php` | página | `import.php:36` |
| `yaml::parse` | método | `classes/yaml.php:61` |
| `importer::import` | método | `classes/local/io/importer.php:67` |
| `manager::save_many` | método | `classes/local/node/manager.php:152` |
| `manage_navigation::import_navigations` | servicio web | `classes/external/manage_navigation.php:289` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `import.php` | `menu`, `contextid`, `yamlfile`, `conflict_action` | redirección con los totales | `err_invalid_yaml_format`, `err_invalid_yaml_structure`, `err_import_duplicate`, `err_import_order` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | crear y actualizar |
| `config_plugins` | actualizar el interruptor de cada navegación |
