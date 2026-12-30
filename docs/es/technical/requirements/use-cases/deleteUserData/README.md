---
id: UC-024
name: deleteUserData
title: Eliminar los datos de personas
actor: System
package: Privacy
status: draft
origin: code
sourceOfTruth: code
requirement: RF-026
includes:
extends:
entryPoints:
interface: api
---

# UC-024 Eliminar los datos de personas

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/deleteUserData/README.md) | [Diseño](../../../design/use-cases/deleteUserData/README.md) | [Implementación](../../../implementation/use-cases/deleteUserData/README.md) | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Privacidad |
| Objetivo | Quitar lo que el plugin guarda sobre las personas sin perder el historial del sitio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-026 |
| Entidades del dominio | Ámbito, Entrada del registro |

## Contexto

Sucede con una solicitud de eliminación de datos y con la retención de Moodle. Eliminar un usuario quita sus preferencias.

Cómo se hace: [Privacidad](page:reference/privacy).

## Precondiciones

- Moodle ha aprobado la eliminación.

## Postcondiciones

- Éxito: Las preferencias quedan eliminadas y las entradas del registro ya no dicen quién ni desde dónde.
- Fallo: Los datos siguen hasta que se pida de nuevo la eliminación.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Pide eliminar los datos de una persona en el contexto del usuario. | Elimina cómo organizó la persona sus preferencias. |
| 2 | Pide eliminarlos en el contexto del sitio. | Quita la persona y la dirección de las entradas del registro. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | Moodle lo pide para todas las personas del contexto. | Quita a todas las personas del registro. | Fin |
| A2 | 1 | Se elimina el usuario, sin solicitud de datos. | Elimina solo las preferencias. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-023 | Lo que un usuario organiza en su página se guarda como cambios de su propio contexto, se aplica solo a él y se elimina con el usuario. |
| RN-038 | Eliminar los datos de un usuario conserva sus entradas del registro de actividad, sin el usuario ni su dirección. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
