---
id: UC-020
name: openExceptions
title: Ver todas las excepciones del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Ver todas las excepciones del sitio — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openExceptions/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openExceptions/README.md) | [Implementación](../../../implementation/use-cases/openExceptions/README.md) | [Pruebas](../../../implementation/use-cases/openExceptions/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openExceptions/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenExceptionsView | frontera | La página que usa el actor. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `listScopes` recibe la búsqueda. |
| A2 | `listScopes` no devuelve nada. |

## Colaboración

![Colaboración](./collaboration.svg)
