---
id: UC-011
name: backUpChanges
title: Copiar los cambios de un curso
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Copiar los cambios de un curso — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/backUpChanges/README.md) | **Análisis** | [Diseño](../../../design/use-cases/backUpChanges/README.md) | [Implementación](../../../implementation/use-cases/backUpChanges/README.md) | [Pruebas](../../../implementation/use-cases/backUpChanges/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/backUpChanges/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MoodleBackup | frontera | Donde Moodle o el cron lo inicia. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `isIncluded` es falso. |
| A2 | `readChanges` no devuelve nada. |

## Colaboración

![Colaboración](./collaboration.svg)
