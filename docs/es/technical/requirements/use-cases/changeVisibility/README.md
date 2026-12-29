---
id: UC-016
name: changeVisibility
title: Mostrar u ocultar elementos
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-023
includes:
extends:
entryPoints:
interface: screens
---

# UC-016 Mostrar u ocultar elementos

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/changeVisibility/README.md) | [Diseño](../../../design/use-cases/changeVisibility/README.md) | [Implementación](../../../implementation/use-cases/changeVisibility/README.md) | [Pruebas](../../../implementation/use-cases/changeVisibility/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Docente |
| Paquete | Navegación |
| Objetivo | Quitar elementos de la vista, o devolverlos, en un paso. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-023 |
| Entidades del dominio | Nodo, Restricción, Ámbito |

## Contexto

Al ocultar también se puede ocultar el elemento a los administradores y bloquear su dirección, para quien pueda restringir elementos.

Cómo se hace: [Cambiar las demás navegaciones](page:guides/administrators/other-navigations).

## Precondiciones

- La persona tiene `local/extendednav:manage` o, en el contexto, `local/extendednav:managecontext` y `local/extendednav:changevisibility`.

## Postcondiciones

- Éxito: Cada elemento tiene su nueva visibilidad y la lista la muestra.
- Fallo: La visibilidad no cambia.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona el ojo de un elemento, o selecciona varios y **Ocultar**. | Pregunta si ocultarlo también a los administradores y bloquear su URL. |
| 2 | Decide y confirma. | Oculta los elementos y vuelve a dibujar la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El elemento está oculto o restringido, y la persona selecciona **Mostrar**. | Lo hace visible para todos y deja de bloquear su URL, sin preguntar. | Fin |
| A2 | 2 | El elemento no se puede ocultar nunca. | Lo deja como está; la pregunta lo nombra. | Fin |
| A3 | 2 | Bloquear la URL dejaría a todos sin página de destino, o el elemento no tiene una dirección del sitio. | Lo oculta sin bloquear. | Fin |
| A4 | 2 | La persona cancela. | Cierra la pregunta. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | Se rechaza un cambio que dejaría a todos los usuarios sin una página de destino, y la Administración del sitio nunca puede ocultarse ni anidarse. |
| RN-005 | Los administradores del sitio, las URL externas, las páginas de la administración, del inicio de sesión y de este plugin, y los registros de una actividad nunca se bloquean. |
| RN-024 | La opción para organizar la página nunca se oculta. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
