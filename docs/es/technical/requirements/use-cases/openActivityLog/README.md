---
id: UC-019
name: openActivityLog
title: Ver quién cambió una navegación
actor: Administrator
package: Log
status: draft
origin: code
sourceOfTruth: code
requirement: RF-006
includes:
extends:
entryPoints:
interface: screens
---

# UC-019 Ver quién cambió una navegación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openActivityLog/README.md) | [Diseño](../../../design/use-cases/openActivityLog/README.md) | [Implementación](../../../implementation/use-cases/openActivityLog/README.md) | [Pruebas](../../../implementation/use-cases/openActivityLog/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Registro |
| Objetivo | Saber quién creó, cambió o eliminó cada elemento, cuándo y qué cambió. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-006 |
| Entidades del dominio | Entrada del registro, Navegación, Nodo |

## Contexto

El plugin lleva su propio registro, así que la página es rápida por largo que sea el registro de Moodle.

Cómo se hace: [Registro de actividad](page:guides/administrators/activity-log).

## Precondiciones

- La persona tiene `local/extendednav:manage` o administra el sitio.

## Postcondiciones

- Éxito: Los cambios que coinciden están a la vista, el más reciente primero.
- Fallo: La lista dice que no hay ninguno.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre el registro de actividad y elige una navegación. | Enumera sus cambios por páginas: fecha, elemento, acción, persona y dirección. |
| 2 | Busca, o filtra por acción o por fecha. | Muestra los cambios que coinciden. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona selecciona los campos de un cambio. | Abre cada campo con su valor antes y después. | Paso 1 |
| A2 | 1 | Aún se copian los cambios de una versión anterior. | Dice que pueden faltar algunos. | Paso 1 |
| A3 | 2 | Nada coincide. | Lo dice y ofrece quitar los filtros. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-029 | El registro de actividad se lee de la tabla del plugin, por su índice de la navegación y el tiempo, nunca del registro de Moodle. |
| RN-037 | Los cambios de antes de que el plugin guardara su propio registro se copian una sola vez desde el registro de Moodle, que solo se lee. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
