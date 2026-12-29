---
id: UC-015
name: deleteNodes
title: Eliminar elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Eliminar elementos — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteNodes/README.md) | **Análisis** | [Diseño](../../../design/use-cases/deleteNodes/README.md) | [Implementación](../../../implementation/use-cases/deleteNodes/README.md) | [Pruebas](../../../implementation/use-cases/deleteNodes/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/deleteNodes/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| DeleteNodesView | frontera | La página que usa el actor. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| ActivityRecordController | control | Escribe, lee y depura el registro de actividad. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Carpeta | entidad | Un nodo sin URL que agrupa otros: un submenú, una sección de las preferencias, una categoría o una pestaña de la administración del sitio. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Entrada del registro | entidad | Una entrada del registro de actividad, escrita cuando un nodo se crea, se cambia o se elimina. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `mayDelete` es falso. |
| A2 | La vista no envía nada. |
| A3 | `freeChildren` vacía su padre. |

## Colaboración

![Colaboración](./collaboration.svg)
