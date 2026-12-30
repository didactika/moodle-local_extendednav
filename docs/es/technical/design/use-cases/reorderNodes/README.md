---
id: UC-002
name: reorderNodes
title: Ordenar los elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Ordenar los elementos — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reorderNodes/README.md) | [Análisis](../../../analysis/use-cases/reorderNodes/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/reorderNodes/README.md) | [Pruebas](../../../implementation/use-cases/reorderNodes/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/reorderNodes/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `change_nodes::place` | servicio web | `classes/external/change_nodes.php:239` |
| `change_nodes::move` | servicio web | `classes/external/change_nodes.php:195` |
| `manager::save_order` | método | `classes/local/node/manager.php:837` |
| `reorder_nodes::execute` | servicio web | `classes/external/reorder_nodes.php:58` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_place_node` | `menu`, `contextid`, `nodekeys`, `beforekey`, `afterkey` | `count` | `invalidparameter`, `nopermissions` |
| `local_extendednav_move_node` | `menu`, `contextid`, `nodekey`, `direction` | `count` | `invalidparameter` |
| `local_extendednav_reorder_nodes` | `menu`, `ids` | `success` | `invalidparameter` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | actualizar `sortorder`; crear los puestos de un ámbito |
