---
id: UC-026
name: deleteObsoleteChanges
title: Olvidar lo que ya no existe
status: draft
origin: code
sourceOfTruth: code
---

# UC-026 Olvidar lo que ya no existe — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteObsoleteChanges/README.md) | [Análisis](../../../analysis/use-cases/deleteObsoleteChanges/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/deleteObsoleteChanges/README.md) | [Pruebas](../../../implementation/use-cases/deleteObsoleteChanges/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/deleteObsoleteChanges/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `observer::context_deleted` | método | `classes/observer.php:104` |
| `manager::delete_orphans` | método | `classes/local/node/manager.php:863` |
| `observer::role_deleted` | método | `classes/observer.php:61` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `context_deleted` | evento | filas eliminadas | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | eliminar o actualizar `roles` |
