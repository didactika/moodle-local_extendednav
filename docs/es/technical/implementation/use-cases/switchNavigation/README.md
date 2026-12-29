---
id: UC-018
name: switchNavigation
title: Activar o desactivar una navegación o el plugin
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Activar o desactivar una navegación o el plugin — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/switchNavigation/README.md) | [Análisis](../../../analysis/use-cases/switchNavigation/README.md) | [Diseño](../../../design/use-cases/switchNavigation/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/switchNavigation/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/switchNavigation/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `status.php` | página | `status.php:32` | sí |
| `change_nodes::set_enabled` | servicio web | `classes/external/change_nodes.php:324` | sí |
| `change_nodes::set_plugin_enabled` | servicio web | `classes/external/change_nodes.php:360` | sí |
| `menu_manager::is_on` | método | `classes/menu_manager.php:57` | sí |
| `menu_manager::is_enabled` | método | `classes/menu_manager.php:105` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| set_enabled | flujo principal | `tests/external/node_services_test.php:291` | pasa |
| set_plugin_enabled | A2 | `tests/external/node_services_test.php:310` | pasa |
| off_while_upgrade_pending | A3 | `tests/menu_manager_test.php:57` | pasa |
| navigation_off_blocks_nothing | RN-004 | `tests/local/navigation/access_guard_test.php:262` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
