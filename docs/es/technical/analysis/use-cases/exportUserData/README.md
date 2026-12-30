---
id: UC-023
name: exportUserData
title: Exportar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Exportar los datos de una persona — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportUserData/README.md) | **Análisis** | [Diseño](../../../design/use-cases/exportUserData/README.md) | [Implementación](../../../implementation/use-cases/exportUserData/README.md) | [Pruebas](../../../implementation/use-cases/exportUserData/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/exportUserData/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MoodlePrivacy | frontera | Donde Moodle o el cron lo inicia. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| ActivityRecordController | control | Escribe, lee y depura el registro de actividad. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Entrada del registro | entidad | Una entrada del registro de actividad, escrita cuando un nodo se crea, se cambia o se elimina. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `findContexts` no devuelve nada. |

## Colaboración

![Colaboración](./collaboration.svg)
