---
id: UC-020
name: openExceptions
title: Ver todas las excepciones del sitio
actor: Administrator
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-025
includes:
extends:
entryPoints:
interface: screens
---

# UC-020 Ver todas las excepciones del sitio

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openExceptions/README.md) | [Diseño](../../../design/use-cases/openExceptions/README.md) | [Implementación](../../../implementation/use-cases/openExceptions/README.md) | [Pruebas](../../../implementation/use-cases/openExceptions/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Excepciones |
| Objetivo | Saber qué categorías, cursos y actividades cambian una navegación. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-025 |
| Entidades del dominio | Ámbito, Navegación |

## Contexto

La lista sirve para consultar las excepciones; se cambian en la página de cada contexto. Lo que cada persona organiza en sus preferencias no figura.

Cómo se hace: [Cambiar una navegación para un curso](page:guides/teachers/exceptions).

## Precondiciones

- La persona tiene `local/extendednav:manage` o administra el sitio.

## Postcondiciones

- Éxito: El administrador está en la página del contexto, o sabe qué cambia.
- Fallo: La lista dice que no hay ninguna.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Excepciones**. | Enumera los contextos por páginas, con cuántos nodos cambia cada uno. |
| 2 | Selecciona uno. | Abre su página **Navegación**. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona busca, o elige un tipo de contexto. | Muestra los que coinciden; una actividad se encuentra por su curso. | Paso 1 |
| A2 | 1 | El sitio no tiene ninguna excepción. | Lo dice. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-013 | Cuando un ámbito mueve un nodo, fija el orden de toda su navegación y nada más: los nodos que no cambia siguen lo que lo rodea. |
| RN-018 | Una categoría, un curso o una actividad cambia sus navegaciones en su propia página, por quien gestiona la navegación del sitio o tiene local/extendednav:managecontext en ese contexto; la administración del sitio solo las enumera. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
