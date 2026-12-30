---
id: UC-024
name: deleteUserData
title: Eliminar los datos de personas
status: draft
origin: code
sourceOfTruth: code
---

# UC-024 Eliminar los datos de personas — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteUserData/README.md) | [Análisis](../../../analysis/use-cases/deleteUserData/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/deleteUserData/README.md) | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/deleteUserData/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `provider::delete_data_for_user` | método | `classes/privacy/provider.php:208` |
| `provider::forget_in_log` | método | `classes/privacy/provider.php:175` |
| `observer::user_deleted` | método | `classes/observer.php:89` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `delete_data_for_user` | `approved_contextlist` | ninguna | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | eliminar |
| `local_extendednav_log` | actualizar `userid`, `ip` |
