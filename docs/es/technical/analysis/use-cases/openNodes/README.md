---
id: UC-013
name: openNodes
title: Ver los elementos de una navegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Ver los elementos de una navegación — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openNodes/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openNodes/README.md) | [Implementación](../../../implementation/use-cases/openNodes/README.md) | [Pruebas](../../../implementation/use-cases/openNodes/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openNodes/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenNodesView | frontera | La página que usa el actor. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Carpeta | entidad | Un nodo sin URL que agrupa otros: un submenú, una sección de las preferencias, una categoría o una pestaña de la administración del sitio. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `openFolder` enumera lo que contiene. |
| A2 | `listKinds` responde antes. |
| A3 | `listNodes` no devuelve nada. |
| A4 | `findSamplePage` da la página. |

## Colaboración

![Colaboración](./collaboration.svg)
