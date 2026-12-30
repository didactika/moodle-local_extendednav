---
id: UC-022
name: resetException
title: Devolver un elemento a lo que establece el sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Devolver un elemento a lo que establece el sitio — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/resetException/README.md) | [Análisis](../../../analysis/use-cases/resetException/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/resetException/README.md) | [Pruebas](../../../implementation/use-cases/resetException/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/resetException/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `change_nodes::delete` | servicio web | `classes/external/change_nodes.php:143` |
| `change_nodes::reset_order` | servicio web | `classes/external/change_nodes.php:284` |
| `inheritance::drop_content` | método | `classes/local/node/inheritance.php:179` |
| `inheritance::drop_order` | método | `classes/local/node/inheritance.php:157` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_delete_nodes` | `menu`, `contextid`, `nodekeys` | `count` | `nopermissions` |
| `local_extendednav_reset_order` | `menu`, `contextid` | `count` | `invalidparameter`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | eliminar o actualizar |
