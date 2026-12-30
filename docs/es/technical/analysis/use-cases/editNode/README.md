---
id: UC-014
name: editNode
title: Cambiar un elemento
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Cambiar un elemento — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editNode/README.md) | **Análisis** | [Diseño](../../../design/use-cases/editNode/README.md) | [Implementación](../../../implementation/use-cases/editNode/README.md) | [Pruebas](../../../implementation/use-cases/editNode/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/editNode/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| EditNodeView | frontera | La página que usa el actor. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| ActivityRecordController | control | Escribe, lee y depura el registro de actividad. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |
| Condición | entidad | Una restricción de acceso de Moodle en un nodo: una fecha, un grupo, un agrupamiento, un campo del perfil o una condición de un plugin. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Carpeta | entidad | Un nodo sin URL que agrupa otros: un submenú, una sección de las preferencias, una categoría o una pestaña de la administración del sitio. |
| Entrada del registro | entidad | Una entrada del registro de actividad, escrita cuando un nodo se crea, se cambia o se elimina. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `lockedFields` los nombra. |
| A2 | `validateNode` devuelve los errores. |
| A3 | `placeInFolder` sigue a la actualización. |
| A4 | `checkLandingPages` da un aviso. |
| A5 | La vista no envía nada. |

## Colaboración

![Colaboración](./collaboration.svg)
