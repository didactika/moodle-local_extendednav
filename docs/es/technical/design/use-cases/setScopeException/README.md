---
id: UC-007
name: setScopeException
title: Cambiar la navegación de una categoría, un curso o una actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Cambiar la navegación de una categoría, un curso o una actividad — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/setScopeException/README.md) | [Análisis](../../../analysis/use-cases/setScopeException/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/setScopeException/README.md) | [Pruebas](../../../implementation/use-cases/setScopeException/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/setScopeException/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `context.php` | página | `context.php:34` |
| `context_scope::can` | método | `classes/local/navigation/context_scope.php:273` |
| `context_scope::menus` | método | `classes/local/navigation/context_scope.php:198` |
| `manager::save_scoped` | método | `classes/local/node/manager.php:704` |
| `local_extendednav_extend_navigation_course` | función | `lib.php:34` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `context.php` | `contextid`, `menu` | lista del contexto | `err_scope_context`, `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | crear, actualizar o eliminar la fila del contexto |
