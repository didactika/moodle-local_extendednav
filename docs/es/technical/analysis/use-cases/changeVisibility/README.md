---
id: UC-016
name: changeVisibility
title: Mostrar u ocultar elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Mostrar u ocultar elementos — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeVisibility/README.md) | **Análisis** | [Diseño](../../../design/use-cases/changeVisibility/README.md) | [Implementación](../../../implementation/use-cases/changeVisibility/README.md) | [Pruebas](../../../implementation/use-cases/changeVisibility/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/changeVisibility/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ChangeVisibilityView | frontera | La página que usa el actor. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `showNodes` quita el bloqueo. |
| A2 | `isProtected` es verdadero. |
| A3 | `canBlock` es falso. |
| A4 | La vista no envía nada. |

## Colaboración

![Colaboración](./collaboration.svg)
