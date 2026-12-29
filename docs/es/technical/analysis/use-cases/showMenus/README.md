---
id: UC-004
name: showMenus
title: Ver los menús del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ver los menús del sitio — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/showMenus/README.md) | **Análisis** | [Diseño](../../../design/use-cases/showMenus/README.md) | [Implementación](../../../implementation/use-cases/showMenus/README.md) | [Pruebas](../../../implementation/use-cases/showMenus/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/showMenus/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ShowMenusView | frontera | La página que usa el actor. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |
| Condición | entidad | Una restricción de acceso de Moodle en un nodo: una fecha, un grupo, un agrupamiento, un campo del perfil o una condición de un plugin. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isEnabled` es falso. |
| A2 | `isSeenByAdministrator` es verdadero. |
| A3 | `isShown` del padre es falso. |

## Colaboración

![Colaboración](./collaboration.svg)
