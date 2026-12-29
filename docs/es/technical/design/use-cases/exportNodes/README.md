---
id: UC-017
name: exportNodes
title: Exportar navegaciones a un archivo
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Exportar navegaciones a un archivo — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportNodes/README.md) | [Análisis](../../../analysis/use-cases/exportNodes/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/exportNodes/README.md) | [Pruebas](../../../implementation/use-cases/exportNodes/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/exportNodes/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `export.php` | página | `export.php:37` |
| `exporter::export_file` | método | `classes/local/io/exporter.php:60` |
| `search_export::execute` | servicio web | `classes/external/search_export.php:61` |
| `manage_navigation::export_navigations` | servicio web | `classes/external/manage_navigation.php:244` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `export.php` | `menu`, `everything`, `choose`, `contextid` | `application/yaml` | `nopermissions` |
| `local_extendednav_export_navigations` | `menus`, `contextids` | `content` | `invalidparameter` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer |
