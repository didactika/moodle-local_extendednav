---
id: UC-023
name: exportUserData
title: Exportar los datos de una persona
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

# UC-023 Exportar los datos de una persona

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/exportUserData/README.md) | [Diseño](../../../design/use-cases/exportUserData/README.md) | [Implementación](../../../implementation/use-cases/exportUserData/README.md) | [Pruebas](../../../implementation/use-cases/exportUserData/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Privacidad |
| Objetivo | Entregar a una persona lo que el plugin guarda sobre ella. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-026 |
| Entidades del dominio | Ámbito, Entrada del registro |

## Contexto

Moodle lo pide cuando se aprueba una solicitud de datos.

Cómo se hace: [Privacidad](page:reference/privacy).

## Precondiciones

- Hay aprobada una solicitud de datos de la persona.

## Postcondiciones

- Éxito: La exportación contiene cómo organizó la persona sus preferencias y los cambios que el registro tiene de ella.
- Fallo: La exportación no tiene nada del plugin.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Pregunta dónde tiene datos de la persona el plugin. | Responde con el contexto del usuario y el del sitio. |
| 2 | Pide los datos de esos contextos. | Escribe las preferencias en el del usuario y los cambios en el del sitio. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona no ha organizado ni cambiado nada. | No responde con ningún contexto. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-023 | Lo que un usuario organiza en su página se guarda como cambios de su propio contexto, se aplica solo a él y se elimina con el usuario. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
