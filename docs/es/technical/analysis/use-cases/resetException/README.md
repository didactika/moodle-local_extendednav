---
id: UC-022
name: resetException
title: Devolver un elemento a lo que establece el sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Devolver un elemento a lo que establece el sitio — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/resetException/README.md) | **Análisis** | [Diseño](../../../design/use-cases/resetException/README.md) | [Implementación](../../../implementation/use-cases/resetException/README.md) | [Pruebas](../../../implementation/use-cases/resetException/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/resetException/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ResetExceptionView | frontera | La página que usa el actor. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isInherited` es falso. |
| A2 | `dropOrder` conserva el contenido. |
| A3 | La vista no envía nada. |

## Colaboración

![Colaboración](./collaboration.svg)
