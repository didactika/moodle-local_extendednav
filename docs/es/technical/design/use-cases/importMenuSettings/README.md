---
id: UC-025
name: importMenuSettings
title: Seguir los ajustes de menú de Moodle
status: draft
origin: code
sourceOfTruth: code
---

# UC-025 Seguir los ajustes de menú de Moodle — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importMenuSettings/README.md) | [Análisis](../../../analysis/use-cases/importMenuSettings/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/importMenuSettings/README.md) | [Pruebas](../../../implementation/use-cases/importMenuSettings/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/importMenuSettings/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `observer::config_log_created` | método | `classes/observer.php:39` |
| `sync_custom_menu::execute` | tarea ad hoc | `classes/task/sync_custom_menu.php:44` |
| `base::sync_from_config` | método | `classes/menu/base.php:182` |
| `xmldb_local_extendednav_install` | función | `db/install.php:35` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `config_log_created` | `name`, `plugin` | tarea en cola | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | crear, actualizar y eliminar |
| `task_adhoc` | crear |
