---
id: UC-011
name: backUpChanges
title: Copiar los cambios de un curso
actor: System
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-017
includes:
extends:
entryPoints:
interface: api
---

# UC-011 Copiar los cambios de un curso

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/backUpChanges/README.md) | [Diseño](../../../design/use-cases/backUpChanges/README.md) | [Implementación](../../../implementation/use-cases/backUpChanges/README.md) | [Pruebas](../../../implementation/use-cases/backUpChanges/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Excepciones |
| Objetivo | Llevar los cambios de un curso y de sus actividades en su copia de seguridad. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-017 |
| Entidades del dominio | Ámbito, Nodo |

## Contexto

Moodle llama al plugin cuando copia un curso o una actividad.

Cómo se hace: [Cambiar una navegación para un curso](page:guides/teachers/exceptions).

## Precondiciones

- Alguien con permiso para hacer copias de seguridad inicia una copia.

## Postcondiciones

- Éxito: La copia contiene todos los nodos que el curso o la actividad cambian, con su orden.
- Fallo: La copia se hace sin los cambios.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Copia el curso y cada actividad. | Añade las filas de ese contexto a la copia. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El sitio deja los cambios fuera de sus copias. | No añade nada. | Fin |
| A2 | 1 | El contexto no cambia nada. | Añade una lista vacía. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-017 | Las excepciones de un curso viajan en la copia de seguridad del curso; un archivo contiene los nodos del sitio y las excepciones que se eligen. |
| RN-030 | Si los cambios de un curso van en una copia de seguridad y vuelven con una restauración lo deciden dos valores predeterminados de Moodle. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
