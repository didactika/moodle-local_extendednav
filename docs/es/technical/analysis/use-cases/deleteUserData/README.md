---
id: UC-024
name: deleteUserData
title: Eliminar los datos de personas
status: draft
origin: code
sourceOfTruth: code
---

# UC-024 Eliminar los datos de personas — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteUserData/README.md) | **Análisis** | [Diseño](../../../design/use-cases/deleteUserData/README.md) | [Implementación](../../../implementation/use-cases/deleteUserData/README.md) | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/deleteUserData/README.md)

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
| A1 | `forgetUsers` no recibe lista. |
| A2 | `deletePreferences` se ejecuta por separado. |

## Colaboración

![Colaboración](./collaboration.svg)
