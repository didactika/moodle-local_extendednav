---
id: UC-021
name: restoreChanges
title: Restaurar los cambios de un curso
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Restaurar los cambios de un curso — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/restoreChanges/README.md) | **Análisis** | [Diseño](../../../design/use-cases/restoreChanges/README.md) | [Implementación](../../../implementation/use-cases/restoreChanges/README.md) | [Pruebas](../../../implementation/use-cases/restoreChanges/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/restoreChanges/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MoodleRestore | frontera | Donde Moodle o el cron lo inicia. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Condición | entidad | Una restricción de acceso de Moodle en un nodo: una fecha, un grupo, un agrupamiento, un campo del perfil o una condición de un plugin. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isIncluded` es falso. |
| A2 | `hasChange` es verdadero. |
| A3 | `settleChanges` lo deduce. |

## Colaboración

![Colaboración](./collaboration.svg)
