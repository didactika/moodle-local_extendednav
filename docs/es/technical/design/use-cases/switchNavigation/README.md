---
id: UC-018
name: switchNavigation
title: Activar o desactivar una navegación o el plugin
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Activar o desactivar una navegación o el plugin — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/switchNavigation/README.md) | [Análisis](../../../analysis/use-cases/switchNavigation/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/switchNavigation/README.md) | [Pruebas](../../../implementation/use-cases/switchNavigation/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/switchNavigation/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `status.php` | página | `status.php:31` |
| `change_nodes::set_enabled` | servicio web | `classes/external/change_nodes.php:324` |
| `change_nodes::set_plugin_enabled` | servicio web | `classes/external/change_nodes.php:360` |
| `menu_manager::is_on` | método | `classes/menu_manager.php:57` |
| `menu_manager::is_enabled` | método | `classes/menu_manager.php:105` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_set_enabled` | `menu`, `value` | `count` | `nopermissions` |
| `local_extendednav_set_plugin_enabled` | `value` | `count` | `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `config_plugins` | actualizar `enabled_<menu>` y `enable_plugin` |
