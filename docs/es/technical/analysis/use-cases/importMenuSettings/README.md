---
id: UC-025
name: importMenuSettings
title: Seguir los ajustes de menú de Moodle
status: draft
origin: code
sourceOfTruth: code
---

# UC-025 Seguir los ajustes de menú de Moodle — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importMenuSettings/README.md) | **Análisis** | [Diseño](../../../design/use-cases/importMenuSettings/README.md) | [Implementación](../../../implementation/use-cases/importMenuSettings/README.md) | [Pruebas](../../../implementation/use-cases/importMenuSettings/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/importMenuSettings/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MoodleSettings | frontera | Donde Moodle o el cron lo inicia. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isMenuSetting` es falso. |
| A2 | `readSetting` se ejecuta directamente. |

## Colaboración

![Colaboración](./collaboration.svg)
