---
id: UC-018
name: switchNavigation
title: Activar o desactivar una navegación o el plugin
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Activar o desactivar una navegación o el plugin — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/switchNavigation/README.md) | **Análisis** | [Diseño](../../../design/use-cases/switchNavigation/README.md) | [Implementación](../../../implementation/use-cases/switchNavigation/README.md) | [Pruebas](../../../implementation/use-cases/switchNavigation/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/switchNavigation/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| SwitchNavigationView | frontera | La página que usa el actor. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `countBlocking` es mayor que cero. |
| A2 | `switchPlugin` no toca los demás interruptores. |
| A3 | `isUpgradePending` es verdadero. |

## Colaboración

![Colaboración](./collaboration.svg)
