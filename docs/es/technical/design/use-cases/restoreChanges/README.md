---
id: UC-021
name: restoreChanges
title: Restaurar los cambios de un curso
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Restaurar los cambios de un curso — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/restoreChanges/README.md) | [Análisis](../../../analysis/use-cases/restoreChanges/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/restoreChanges/README.md) | [Pruebas](../../../implementation/use-cases/restoreChanges/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/restoreChanges/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `process_navigation_node` | método | `backup/moodle2/restore_local_extendednav_plugin.class.php:74` |
| `map_activity_conditions` | método | `backup/moodle2/restore_local_extendednav_plugin.class.php:158` |
| `inheritance::settle` | método | `classes/local/node/inheritance.php:209` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `process_navigation_node` | `navigation_node` | fila del contexto | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | crear |
