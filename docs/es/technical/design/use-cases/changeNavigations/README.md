---
id: UC-012
name: changeNavigations
title: Cambiar las navegaciones desde otro sistema
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Cambiar las navegaciones desde otro sistema — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeNavigations/README.md) | [Análisis](../../../analysis/use-cases/changeNavigations/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/changeNavigations/README.md) | [Pruebas](../../../implementation/use-cases/changeNavigations/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/changeNavigations/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `manage_navigation::get_navigations` | servicio web | `classes/external/manage_navigation.php:58` |
| `manage_navigation::save_node` | servicio web | `classes/external/manage_navigation.php:140` |
| `node_service::require_scope` | método | `classes/external/node_service.php:56` |
| `db/services.php` | declaración | `db/services.php:182` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_get_navigations` | ninguna | `pluginenabled`, `navigations` | `nopermissions` |
| `local_extendednav_save_node` | `menu`, `contextid`, `nodekey`, `fields` | `id`, `created`, `warnings` | `invalidparameter`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer, crear y actualizar |
