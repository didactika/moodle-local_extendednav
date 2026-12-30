---
id: UC-016
name: changeVisibility
title: Mostrar u ocultar elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Mostrar u ocultar elementos — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeVisibility/README.md) | [Análisis](../../../analysis/use-cases/changeVisibility/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/changeVisibility/README.md) | [Pruebas](../../../implementation/use-cases/changeVisibility/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/changeVisibility/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `change_nodes::set_visibility` | servicio web | `classes/external/change_nodes.php:73` |
| `manager::set_visibility` | método | `classes/local/node/manager.php:649` |
| `access_guard::check_fallbacks` | método | `classes/local/navigation/access_guard.php:352` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_set_visibility` | `menu`, `contextid`, `nodekeys`, `visibility`, `hideadmins`, `blockaccess` | `count` | `invalidparameter`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | actualizar; crear la fila de un contexto |
