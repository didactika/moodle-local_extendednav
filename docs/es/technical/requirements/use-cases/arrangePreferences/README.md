---
id: UC-009
name: arrangePreferences
title: Organizar mi página de preferencias
actor: User
package: Preferences
status: draft
origin: code
sourceOfTruth: code
requirement: RF-015, RF-022
includes:
extends:
entryPoints:
interface: screens
---

# UC-009 Organizar mi página de preferencias

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/arrangePreferences/README.md) | [Diseño](../../../design/use-cases/arrangePreferences/README.md) | [Implementación](../../../implementation/use-cases/arrangePreferences/README.md) | [Pruebas](../../../implementation/use-cases/arrangePreferences/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Preferencias |
| Objetivo | Tener en la propia página de preferencias solo las opciones que se usan, en el orden propio. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-015, RF-022 |
| Entidades del dominio | Ámbito, Nodo, Navegación, Carpeta |

## Contexto

La página sigue al sitio en todo lo que la persona no cambia. Un administrador organiza la página de otra persona desde las preferencias de esa persona.

Cómo se hace: [Organizar tu página de preferencias](page:guides/preferences).

## Precondiciones

- La persona tiene `local/extendednav:personalise`, o gestiona la navegación del sitio.

## Postcondiciones

- Éxito: La página de preferencias de la persona muestra el cambio; nadie más lo ve.
- Fallo: La página queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Organizar mis preferencias** en la página de preferencias. | Enumera las secciones y, dentro de cada una, sus opciones. |
| 2 | Oculta, renombra, mueve u ordena una opción. | Guarda el cambio solo para esa persona. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona no puede organizar su página. | No ofrece la opción. | Fin |
| A2 | 2 | La opción es la entrada para organizar la página. | La deja visible. | Paso 1 |
| A3 | 2 | El cambio es de la dirección de una opción. | No lo ofrece y lo rechaza. | Paso 1 |
| A4 | 2 | Se oculta la última opción de una sección. | Deja de mostrar la sección. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-023 | Lo que un usuario organiza en su página se guarda como cambios de su propio contexto, se aplica solo a él y se elimina con el usuario. |
| RN-024 | La opción para organizar la página nunca se oculta. |
| RN-025 | Una sección sin opciones que mostrar no se muestra; las opciones que no están en ninguna sección forman una sección propia, Miscelánea, que se ordena como cualquier otra. |
| RN-026 | En su propia página un usuario muestra, oculta, ordena, renombra y mueve opciones; nunca cambia adónde lleva una opción. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
