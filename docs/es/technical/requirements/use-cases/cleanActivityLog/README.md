---
id: UC-010
name: cleanActivityLog
title: Depurar el registro de actividad
actor: Administrator, Scheduler
package: Log
status: draft
origin: code
sourceOfTruth: code
requirement: RF-016
includes:
extends:
entryPoints:
interface: screens
---

# UC-010 Depurar el registro de actividad

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Diseño](../../../design/use-cases/cleanActivityLog/README.md) | [Implementación](../../../implementation/use-cases/cleanActivityLog/README.md) | [Pruebas](../../../implementation/use-cases/cleanActivityLog/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Planificador |
| Paquete | Registro |
| Objetivo | Conservar el registro de actividad durante el tiempo que decide el sitio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-016 |
| Entidades del dominio | Entrada del registro |

## Contexto

La depuración está desactivada de forma predeterminada. Sus ajustes están en los informes de la administración del sitio.

Cómo se hace: [Registro de actividad](page:guides/administrators/activity-log).

## Precondiciones

- La persona tiene `moodle/site:config` para cambiar los ajustes.

## Postcondiciones

- Éxito: El registro no tiene ninguna entrada más antigua que el tiempo fijado.
- Fallo: Las entradas quedan hasta la próxima ejecución.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Activa **Depurar el registro de actividad** y fija **Conservar las entradas durante**. | Activa la tarea programada. |
| 2 | Comienza la tarea programada. | Elimina las entradas más antiguas que ese tiempo y dice cuántas. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La depuración se desactiva, o no tiene tiempo. | Desactiva la tarea; no se elimina ninguna entrada. | Fin |
| A2 | 2 | Ninguna entrada es lo bastante antigua. | No elimina nada. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-027 | Solo se eliminan las entradas del registro de actividad del plugin más antiguas que el tiempo conservado, nunca una entrada del registro de Moodle. |
| RN-028 | La tarea de depuración solo está activa mientras la depuración está activada y tiene un tiempo; guardar cualquiera de los dos ajustes la activa o la desactiva. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Conservar las entradas durante | El ajuste `logretention` |
