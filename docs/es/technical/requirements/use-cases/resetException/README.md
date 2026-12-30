---
id: UC-022
name: resetException
title: Devolver un elemento a lo que establece el sitio
actor: Teacher, User
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008
includes:
extends:
entryPoints:
interface: screens
---

# UC-022 Devolver un elemento a lo que establece el sitio

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/resetException/README.md) | [Diseño](../../../design/use-cases/resetException/README.md) | [Implementación](../../../implementation/use-cases/resetException/README.md) | [Pruebas](../../../implementation/use-cases/resetException/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Docente, Usuario |
| Paquete | Excepciones |
| Objetivo | Renunciar a un cambio, o al orden propio, y volver a seguir al sitio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-008 |
| Entidades del dominio | Ámbito, Nodo |

## Contexto

El orden y los cambios de los elementos se guardan por separado: renunciar a uno conserva el otro.

Cómo se hace: [Cambiar una navegación para un curso](page:guides/teachers/exceptions).

## Precondiciones

- La persona puede eliminar nodos en el contexto, u ordenarlos para renunciar al orden.

## Postcondiciones

- Éxito: El elemento, o el orden, sigue lo que rodea al contexto.
- Fallo: La excepción se mantiene.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Volver** en la fila de una excepción y confirma. | Quita el cambio; el elemento conserva su puesto. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El elemento solo existe en ese contexto. | Lo elimina. | Fin |
| A2 | 1 | La persona selecciona **Volver al orden heredado**. | Quita el orden y conserva lo cambiado en cada elemento. | Fin |
| A3 | 1 | La persona cancela. | Deja la excepción. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-013 | Cuando un ámbito mueve un nodo, fija el orden de toda su navegación y nada más: los nodos que no cambia siguen lo que lo rodea. |
| RN-039 | Un nodo de un ámbito igual al que hereda no es una excepción y no conserva fila. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
