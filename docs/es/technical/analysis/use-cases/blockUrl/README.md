---
id: UC-005
name: blockUrl
title: Abrir una página cuyo elemento está oculto
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Abrir una página cuyo elemento está oculto — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/blockUrl/README.md) | **Análisis** | [Diseño](../../../design/use-cases/blockUrl/README.md) | [Implementación](../../../implementation/use-cases/blockUrl/README.md) | [Pruebas](../../../implementation/use-cases/blockUrl/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/blockUrl/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| BlockUrlView | frontera | La página que usa el actor. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isNeverBlocked` es verdadero. |
| A2 | `isBlocked` es falso: gana un nodo permitido. |
| A3 | `findLandingPage` no devuelve nada. |

## Colaboración

![Colaboración](./collaboration.svg)
