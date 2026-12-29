---
id: UC-008
name: discoverActivityItems
title: Buscar los elementos de un tipo de actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Buscar los elementos de un tipo de actividad — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/discoverActivityItems/README.md) | [Análisis](../../../analysis/use-cases/discoverActivityItems/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/discoverActivityItems/README.md) | [Pruebas](../../../implementation/use-cases/discoverActivityItems/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/discoverActivityItems/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `discover_nodes::execute` | servicio web | `classes/external/discover_nodes.php:58` |
| `discovery::kind` | método | `classes/local/navigation/discovery.php:46` |
| `discovery::all` | método | `classes/local/navigation/discovery.php:84` |
| `task\discover_nodes` | tarea programada | `classes/task/discover_nodes.php:42` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_discover_nodes` | `menu` | `activities`, `found` | `invalidparameter`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | crear una fila por cada elemento nuevo |
