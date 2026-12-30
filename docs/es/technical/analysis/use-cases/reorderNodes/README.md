---
id: UC-002
name: reorderNodes
title: Ordenar los elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Ordenar los elementos — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reorderNodes/README.md) | **Análisis** | [Diseño](../../../design/use-cases/reorderNodes/README.md) | [Implementación](../../../implementation/use-cases/reorderNodes/README.md) | [Pruebas](../../../implementation/use-cases/reorderNodes/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/reorderNodes/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ReorderNodesView | frontera | La página que usa el actor. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| Carpeta | entidad | Un nodo sin URL que agrupa otros: un submenú, una sección de las preferencias, una categoría o una pestaña de la administración del sitio. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `moveNode` intercambia el puesto con el hermano siguiente. |
| A2 | `areSiblings` es falso. |
| A3 | `ScopeController` guarda el puesto de cada nodo. |

## Colaboración

![Colaboración](./collaboration.svg)
