---
id: UC-023
name: exportUserData
title: Exportar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Exportar los datos de una persona — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportUserData/README.md) | [Análisis](../../../analysis/use-cases/exportUserData/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/exportUserData/README.md) | [Pruebas](../../../implementation/use-cases/exportUserData/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/exportUserData/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `provider::get_contexts_for_userid` | método | `classes/privacy/provider.php:87` |
| `provider::export_user_data` | método | `classes/privacy/provider.php:125` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `export_user_data` | `approved_contextlist` | `preferences`, `changes` | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav`, `local_extendednav_log` | leer |
