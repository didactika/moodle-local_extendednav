---
id: UC-004
name: showMenus
title: Ver los menús del sitio
actor: User
package: Display
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004, RF-009
includes:
extends:
entryPoints:
interface: screens
---

# UC-004 Ver los menús del sitio

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/showMenus/README.md) | [Diseño](../../../design/use-cases/showMenus/README.md) | [Implementación](../../../implementation/use-cases/showMenus/README.md) | [Pruebas](../../../implementation/use-cases/showMenus/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Presentación |
| Objetivo | Ver, en la navegación principal y en el menú de usuario, los elementos destinados a uno mismo. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-004, RF-009 |
| Entidades del dominio | Nodo, Navegación, Restricción, Condición |

## Contexto

Los menús se construyen en cada página, así que un cambio se ve al momento.

Cómo se hace: [Cómo se muestra un elemento](page:concepts/how-an-item-is-shown).

## Precondiciones

- La persona ha iniciado sesión y no es un invitado.
- El tema se basa en Boost.

## Postcondiciones

- Éxito: Los dos menús tienen los elementos que la persona puede ver, en el orden del sitio.
- Fallo: Moodle dibuja sus propios menús.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre una página del sitio. | Lee los nodos de la caché y conserva los que la visibilidad, los roles, las condiciones y el idioma dejan ver a la persona. |
| 2 |  | Los dibuja con su título, icono, enlace y submenú, y marca el de la página. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El plugin o la navegación están desactivados, o hay una actualización pendiente. | Deja el menú como lo dibuja Moodle. | Fin |
| A2 | 1 | La persona administra el sitio y el nodo no se oculta a los administradores. | Muestra el nodo digan lo que digan sus reglas. | Paso 2 |
| A3 | 1 | El padre del nodo está oculto para la persona. | Omite el padre y todo lo que contiene. | Paso 2 |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-001 | Un nodo se muestra a un usuario cuando su visibilidad se lo permite y sus idiomas incluyen el idioma actual del usuario; un padre oculto oculta su submenú. |
| RN-008 | Un elemento de Moodle con campos vacíos conserva los valores de Moodle. |
| RN-011 | Un administrador del sitio ve todos los nodos, salvo que el nodo se oculte también a los administradores. |
| RN-015 | Un nodo visible para todos se muestra a todos. Un nodo restringido necesita roles, restricciones de acceso (la restricción de acceso de Moodle) o ambos, y se muestra solo cuando los que tiene permiten verlo al usuario; un nodo de un curso se comprueba en ese curso. Los roles y las restricciones que un nodo visible para todos conserva de antes no se usan. |
| RN-016 | Las fechas de las restricciones hacen que un nodo esté programado antes de su inicio y finalizado después de su fin; aparece y desaparece por sí solo. |
| RN-041 | Mientras la restricción de acceso de Moodle está desactivada, las restricciones de acceso de un nodo dejan pasar a todos, como las de una actividad: un nodo restringido solo por ellas se muestra a todos y su URL no se bloquea, y uno que también tiene roles queda restringido solo por sus roles. Guardar un nodo mientras tanto conserva sus restricciones, que vuelven a aplicarse al activar la restricción de acceso. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
