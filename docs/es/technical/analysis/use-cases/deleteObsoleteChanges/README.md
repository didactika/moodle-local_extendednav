---
id: UC-026
name: deleteObsoleteChanges
title: Olvidar lo que ya no existe
status: draft
origin: code
sourceOfTruth: code
---

# UC-026 Olvidar lo que ya no existe — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteObsoleteChanges/README.md) | **Análisis** | [Diseño](../../../design/use-cases/deleteObsoleteChanges/README.md) | [Implementación](../../../implementation/use-cases/deleteObsoleteChanges/README.md) | [Pruebas](../../../implementation/use-cases/deleteObsoleteChanges/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/deleteObsoleteChanges/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| MoodleEvents | frontera | Donde Moodle o el cron lo inicia. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| RestrictionController | control | Decide quién ve un nodo y quién puede abrir su página. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Restricción | entidad | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `removeRole` actualiza cada nodo. |
| A2 | `isUpgradePending` es verdadero. |

## Colaboración

![Colaboración](./collaboration.svg)
