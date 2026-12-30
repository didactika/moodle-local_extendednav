---
id: UC-008
name: discoverActivityItems
title: Buscar los elementos de un tipo de actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Buscar los elementos de un tipo de actividad — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/discoverActivityItems/README.md) | **Análisis** | [Diseño](../../../design/use-cases/discoverActivityItems/README.md) | [Implementación](../../../implementation/use-cases/discoverActivityItems/README.md) | [Pruebas](../../../implementation/use-cases/discoverActivityItems/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/discoverActivityItems/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| DiscoverActivityItemsView | frontera | La página que usa el actor. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `searchKinds` lo repite con cada uno. |
| A2 | `buildNavigation` no devuelve nada. |
| A3 | `hasTimeLeft` es falso. |

## Colaboración

![Colaboración](./collaboration.svg)
