---
id: UC-009
name: arrangePreferences
title: Organizar mi página de preferencias
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Organizar mi página de preferencias — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/arrangePreferences/README.md) | **Análisis** | [Diseño](../../../design/use-cases/arrangePreferences/README.md) | [Implementación](../../../implementation/use-cases/arrangePreferences/README.md) | [Pruebas](../../../implementation/use-cases/arrangePreferences/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/arrangePreferences/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ArrangePreferencesView | frontera | La página que usa el actor. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Carpeta | entidad | Un nodo sin URL que agrupa otros: un submenú, una sección de las preferencias, una categoría o una pestaña de la administración del sitio. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `mayPersonalise` es falso. |
| A2 | `isProtected` es verdadero. |
| A3 | `mayChange` es falso para los enlaces. |
| A4 | `Folder` sin elementos no se dibuja. |

## Colaboración

![Colaboración](./collaboration.svg)
