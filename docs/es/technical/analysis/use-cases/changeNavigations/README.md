---
id: UC-012
name: changeNavigations
title: Cambiar las navegaciones desde otro sistema
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Cambiar las navegaciones desde otro sistema — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeNavigations/README.md) | **Análisis** | [Diseño](../../../design/use-cases/changeNavigations/README.md) | [Implementación](../../../implementation/use-cases/changeNavigations/README.md) | [Pruebas](../../../implementation/use-cases/changeNavigations/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/changeNavigations/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| NavigationApi | frontera | Donde Moodle o el cron lo inicia. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `mayChange` es falso. |
| A2 | `validateNode` devuelve los errores. |
| A3 | `lockedFields` contiene el campo. |

## Colaboración

![Colaboración](./collaboration.svg)
