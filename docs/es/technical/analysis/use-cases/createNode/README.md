---
id: UC-001
name: createNode
title: Añadir un elemento
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Añadir un elemento — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createNode/README.md) | **Análisis** | [Diseño](../../../design/use-cases/createNode/README.md) | [Implementación](../../../implementation/use-cases/createNode/README.md) | [Pruebas](../../../implementation/use-cases/createNode/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/createNode/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| CreateNodeView | frontera | La página que usa el actor. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| ActivityRecordController | control | Escribe, lee y depura el registro de actividad. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Entrada del registro | entidad | Una entrada del registro de actividad, escrita cuando un nodo se crea, se cambia o se elimina. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `mayChange` es falso. |
| A2 | `validateNode` devuelve los errores. |
| A3 | `leavesNoLandingPage` es verdadero. |
| A4 | La vista no envía nada. |
| A5 | La vista abre la carpeta nueva. |

## Colaboración

![Colaboración](./collaboration.svg)
