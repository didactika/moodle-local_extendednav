---
id: UC-010
name: cleanActivityLog
title: Depurar el registro de actividad
actor: System
package: Maintenance
status: draft
origin: code
sourceOfTruth: code
requirement: RF-016
includes: 
extends: 
---

# UC-010 Depurar el registro de actividad

| Vista general | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Diseño](../../../design/use-cases/cleanActivityLog/README.md) | [Implementación](../../../implementation/use-cases/cleanActivityLog/README.md) | [Pruebas](../../../implementation/use-cases/cleanActivityLog/README.md#tests) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema (la tarea programada); un administrador la activa |
| Paquete | Mantenimiento |
| Objetivo | Eliminar las entradas del registro de actividad de la navegación que son más antiguas que el tiempo que el sitio las conserva. |
| Tipo | Secundario, esencial |
| Nivel | Subfunción |
| Requisito | RF-016 |
| Entidades del dominio | ActivityRecord |

## Contexto

Los cambios en la navegación se escriben en el registro de actividad del plugin, una tabla propia. En un sitio con muchos cambios el registro crece sin límite. El sitio puede conservar las entradas durante un tiempo y una tarea programada elimina las más antiguas. La depuración está desactivada de forma predeterminada y la tarea solo está activa mientras lo está la depuración.

## Precondiciones

- Un administrador activó la depuración y estableció durante cuánto tiempo se conservan las entradas.

## Postcondiciones

- Éxito: Las entradas del plugin más antiguas que el tiempo conservado se eliminan; las demás, y el registro de Moodle, quedan como estaban.
- Fallo: No se elimina nada; la siguiente ejecución lo intenta de nuevo.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Un administrador activa **Depurar el registro de actividad** y establece **Conservar las entradas durante**, en Informes > Navegación ampliada > Ajustes del registro de actividad. | Guarda los ajustes y activa la tarea programada. |
| 2 |  | Ejecuta la tarea una vez al día, a una hora aleatoria. |
| 3 |  | Elimina, por el índice del tiempo, las entradas más antiguas que el tiempo conservado. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Un administrador desactiva la depuración o no establece ningún tiempo. | La tarea se desactiva y no elimina nada. | Paso 1 |
| A2 | 3 | Ninguna entrada es más antigua que el tiempo conservado. | No se elimina nada. | Paso 3 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-027 | Solo se eliminan las entradas del registro de actividad del plugin más antiguas que el tiempo conservado, nunca una entrada del registro de Moodle. |
| RN-028 | La tarea solo está activa mientras la depuración está activada y tiene un tiempo; guardar cualquiera de los dos ajustes la activa o la desactiva. |
| RN-029 | El registro de actividad se lee de la tabla del plugin, por su índice de la navegación y el tiempo, nunca del registro de Moodle. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
