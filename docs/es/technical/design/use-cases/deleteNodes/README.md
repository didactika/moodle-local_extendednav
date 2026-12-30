---
id: UC-015
name: deleteNodes
title: Eliminar elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Eliminar elementos — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteNodes/README.md) | [Análisis](../../../analysis/use-cases/deleteNodes/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/deleteNodes/README.md) | [Pruebas](../../../implementation/use-cases/deleteNodes/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/deleteNodes/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `change_nodes::delete` | servicio web | `classes/external/change_nodes.php:143` |
| `manager::delete` | método | `classes/local/node/manager.php:311` |
| `base::can_delete` | método | `classes/menu/base.php:128` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_delete_nodes` | `menu`, `contextid` = 0, `nodekeys` | `count` | `invalidparameter`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | eliminar; actualizar los hijos |
| `local_extendednav_log` | crear |
