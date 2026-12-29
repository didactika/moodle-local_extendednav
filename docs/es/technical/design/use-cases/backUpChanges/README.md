---
id: UC-011
name: backUpChanges
title: Copiar los cambios de un curso
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Copiar los cambios de un curso — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/backUpChanges/README.md) | [Análisis](../../../analysis/use-cases/backUpChanges/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/backUpChanges/README.md) | [Pruebas](../../../implementation/use-cases/backUpChanges/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/backUpChanges/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `backup_local_extendednav_plugin::define_nodes` | método | `backup/moodle2/backup_local_extendednav_plugin.class.php:48` |
| `backup_navigation` | ajuste | `settings.php:37` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `define_nodes` | contexto de la tarea | `navigation_node` | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer |
