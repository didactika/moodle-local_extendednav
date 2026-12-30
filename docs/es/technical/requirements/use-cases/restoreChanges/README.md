---
id: UC-021
name: restoreChanges
title: Restaurar los cambios de un curso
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

# UC-021 Restaurar los cambios de un curso

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/restoreChanges/README.md) | [Diseño](../../../design/use-cases/restoreChanges/README.md) | [Implementación](../../../implementation/use-cases/restoreChanges/README.md) | [Pruebas](../../../implementation/use-cases/restoreChanges/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Excepciones |
| Objetivo | Recuperar, con un curso o una actividad, los cambios de su navegación. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-017 |
| Entidades del dominio | Ámbito, Nodo, Condición |

## Contexto

Moodle llama al plugin cuando restaura o duplica un curso o una actividad.

Cómo se hace: [Cambiar una navegación para un curso](page:guides/teachers/exceptions).

## Precondiciones

- La copia contiene cambios de navegación.

## Postcondiciones

- Éxito: El curso tiene los cambios de la copia, con los grupos, las fechas y las actividades del curso nuevo.
- Fallo: El curso se restaura sin ellos.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Restaura el curso y cada actividad. | Lee los nodos de la copia, ajusta sus condiciones a lo restaurado y los guarda juntos. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El sitio deja los cambios fuera de sus restauraciones. | No lee ninguno. | Fin |
| A2 | 1 | El curso ya cambia ese nodo. | Conserva el del curso. | Fin |
| A3 | 1 | La copia es de una versión que no decía qué hereda cada nodo. | Lo deduce y descarta las copias iguales al sitio. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-022 | Los cambios de la navegación única de las actividades de una versión anterior a la 2.0 van a cada tipo que tiene el elemento; un elemento añadido va a todos los tipos; un cambio hecho para una actividad va solo a su tipo. |
| RN-030 | Si los cambios de un curso van en una copia de seguridad y vuelven con una restauración lo deciden dos valores predeterminados de Moodle. |
| RN-031 | Restaurar en un curso existente conserva lo que el curso ya establece. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
