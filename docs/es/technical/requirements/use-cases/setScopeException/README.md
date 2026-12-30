---
id: UC-007
name: setScopeException
title: Cambiar la navegación de una categoría, un curso o una actividad
actor: Teacher
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-008, RF-013, RF-019
includes:
extends:
entryPoints:
interface: screens
---

# UC-007 Cambiar la navegación de una categoría, un curso o una actividad

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/setScopeException/README.md) | [Diseño](../../../design/use-cases/setScopeException/README.md) | [Implementación](../../../implementation/use-cases/setScopeException/README.md) | [Pruebas](../../../implementation/use-cases/setScopeException/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Docente |
| Paquete | Excepciones |
| Objetivo | Dar a una categoría, un curso o una actividad sus propios elementos mientras el resto del sitio conserva su navegación. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-008, RF-013, RF-019 |
| Entidades del dominio | Ámbito, Nodo, Navegación, Restricción |

## Contexto

La página **Navegación** se abre desde el menú de la categoría, el curso o la actividad. Todo lo que hay en una categoría la sigue, y gana el cambio más cercano.

Cómo se hace: [Cambiar una navegación para un curso](page:guides/teachers/exceptions).

## Precondiciones

- La persona tiene `local/extendednav:viewcontext` o `local/extendednav:managecontext` en el contexto, y la capacidad de cada tipo de cambio.

## Postcondiciones

- Éxito: El elemento cambia allí y en todo lo que contiene, y queda marcado como excepción.
- Fallo: El contexto sigue al sitio.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Navegación** en el contexto. | Enumera los elementos que ve el contexto y si cada uno es heredado o propio. |
| 2 | Cambia un elemento: lo oculta, lo renombra, lo restringe o cambia su enlace. | Copia el elemento para el contexto con el cambio y vuelve a dibujar la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona solo puede mirar. | Muestra la lista con las acciones desactivadas. | Fin |
| A2 | 2 | La persona no puede hacer ese tipo de cambio. | Lo rechaza; el formulario no ofrece el campo. | Paso 1 |
| A3 | 2 | El cambio deja el elemento igual que el que hereda. | Elimina la excepción. | Paso 1 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-012 | Para cada nodo gana el ámbito más cercano a la página: la actividad, luego el curso, luego las categorías que lo rodean y luego el sitio. |
| RN-018 | Una categoría, un curso o una actividad cambia sus navegaciones en su propia página, por quien gestiona la navegación del sitio o tiene local/extendednav:managecontext en ese contexto; la administración del sitio solo las enumera. |
| RN-036 | En una categoría, un curso o una actividad cada tipo de cambio tiene su propia capacidad; un usuario tiene solo las de organizar su propia página. |
| RN-039 | Un nodo de un ámbito igual al que hereda no es una excepción y no conserva fila. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
