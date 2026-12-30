---
id: UC-025
name: importMenuSettings
title: Seguir los ajustes de menú de Moodle
status: draft
origin: code
sourceOfTruth: code
---

# UC-025 Seguir los ajustes de menú de Moodle — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importMenuSettings/README.md) | [Análisis](../../../analysis/use-cases/importMenuSettings/README.md) | [Diseño](../../../design/use-cases/importMenuSettings/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/importMenuSettings/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/importMenuSettings/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `observer::config_log_created` | método | `classes/observer.php:39` | sí |
| `sync_custom_menu::execute` | tarea ad hoc | `classes/task/sync_custom_menu.php:44` | sí |
| `base::sync_from_config` | método | `classes/menu/base.php:182` | sí |
| `xmldb_local_extendednav_install` | función | `db/install.php:35` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| custom_menu_changes | flujo principal | `tests/observer_test.php:68` | pasa |
| custom_menu_fields | flujo principal | `tests/observer_test.php:49` | pasa |
| install_creates_empty_core_rows | A2 | `tests/local/node/manager_test.php:293` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
