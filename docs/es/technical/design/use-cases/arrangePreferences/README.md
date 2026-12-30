---
id: UC-009
name: arrangePreferences
title: Organizar mi página de preferencias
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Organizar mi página de preferencias — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/arrangePreferences/README.md) | [Análisis](../../../analysis/use-cases/arrangePreferences/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/arrangePreferences/README.md) | [Pruebas](../../../implementation/use-cases/arrangePreferences/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/arrangePreferences/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `local_extendednav_extend_navigation_user_settings` | función | `lib.php:80` |
| `preferences_injector::apply` | método | `classes/local/navigation/preferences_injector.php:114` |
| `context_scope::PERSONAL` | constante | `classes/local/navigation/context_scope.php:48` |
| `access::is_protected` | método | `classes/local/node/access.php:101` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `context.php` | `contextid` del usuario | lista propia | `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | crear, actualizar o eliminar en el contexto del usuario |
