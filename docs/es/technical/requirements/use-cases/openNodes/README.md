---
id: UC-013
name: openNodes
title: Ver los elementos de una navegación
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-011, RF-021
includes:
extends:
entryPoints:
interface: screens
---

# UC-013 Ver los elementos de una navegación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/openNodes/README.md) | [Diseño](../../../design/use-cases/openNodes/README.md) | [Implementación](../../../implementation/use-cases/openNodes/README.md) | [Pruebas](../../../implementation/use-cases/openNodes/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Docente |
| Paquete | Navegación |
| Objetivo | Encontrar un elemento y saber quién lo ve. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-011, RF-021 |
| Entidades del dominio | Navegación, Nodo, Carpeta, Restricción |

## Contexto

La lista tiene todos los elementos de la navegación, para poder ordenarla entera. Nada recarga la página.

Cómo se hace: [Cambiar las demás navegaciones](page:guides/administrators/other-navigations).

## Precondiciones

- La persona tiene `local/extendednav:manage` o, en un contexto, `local/extendednav:viewcontext`.

## Postcondiciones

- Éxito: La lista muestra los elementos que coinciden, cada uno con su visibilidad y sus restricciones.
- Fallo: La lista dice que nada coincide.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Elige una navegación. | Enumera sus elementos, con un total por cada visibilidad, origen y restricción. |
| 2 | Busca por título, clave o URL, o elige un filtro. | Muestra lo que coincide en todos los niveles. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona abre una carpeta. | Muestra sus elementos y la ruta para volver. | Paso 2 |
| A2 | 1 | La persona elige las actividades. | Enumera los tipos de actividad por páginas; se elige uno para ver sus elementos. | Paso 1 |
| A3 | 2 | Nada coincide. | Lo dice y ofrece quitar los filtros. | Paso 2 |
| A4 | 1 | La navegación aún no tiene ningún elemento registrado. | Ofrece abrir una página que la muestre, para encontrarlos. | Paso 1 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-034 | Un nodo sin URL agrupa otros: un submenú, una sección, una categoría o una pestaña; solo un grupo se ofrece como padre de otro nodo. |
| RN-035 | Una búsqueda o un filtro de la lista mira en todos los niveles de las carpetas. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
