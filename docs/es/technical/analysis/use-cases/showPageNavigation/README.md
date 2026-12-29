---
id: UC-006
name: showPageNavigation
title: Ver la navegación de una página
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Ver la navegación de una página — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/showPageNavigation/README.md) | **Análisis** | [Diseño](../../../design/use-cases/showPageNavigation/README.md) | [Implementación](../../../implementation/use-cases/showPageNavigation/README.md) | [Pruebas](../../../implementation/use-cases/showPageNavigation/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/showPageNavigation/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ShowPageNavigationView | frontera | La página que usa el actor. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |
| Carpeta | entidad | Un nodo sin URL que agrupa otros: un submenú, una sección de las preferencias, una categoría o una pestaña de la administración del sitio. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isEnabled` es falso. |
| A2 | `shapeTree` actúa en todos los niveles. |
| A3 | `Folder` sin elementos se omite. |

## Colaboración

![Colaboración](./collaboration.svg)
