---
id: UC-019
name: openActivityLog
title: Ver quién cambió una navegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Ver quién cambió una navegación — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openActivityLog/README.md) | **Análisis** | [Diseño](../../../design/use-cases/openActivityLog/README.md) | [Implementación](../../../implementation/use-cases/openActivityLog/README.md) | [Pruebas](../../../implementation/use-cases/openActivityLog/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/openActivityLog/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| OpenActivityLogView | frontera | La página que usa el actor. |
| ActivityRecordController | control | Escribe, lee y depura el registro de actividad. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| Entrada del registro | entidad | Una entrada del registro de actividad, escrita cuando un nodo se crea, se cambia o se elimina. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `describeChange` da los valores. |
| A2 | `isCopyPending` es verdadero. |
| A3 | `listChanges` no devuelve nada. |

## Colaboración

![Colaboración](./collaboration.svg)
