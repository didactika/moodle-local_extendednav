---
id: UC-018
name: switchNavigation
title: Activar o desactivar una navegación o el plugin
actor: Administrator
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-024
includes:
extends:
entryPoints:
interface: screens
---

# UC-018 Activar o desactivar una navegación o el plugin

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/switchNavigation/README.md) | [Diseño](../../../design/use-cases/switchNavigation/README.md) | [Implementación](../../../implementation/use-cases/switchNavigation/README.md) | [Pruebas](../../../implementation/use-cases/switchNavigation/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Navegación |
| Objetivo | Volver a lo que dibuja Moodle sin perder los cambios hechos. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-024 |
| Entidades del dominio | Navegación, Restricción |

## Contexto

**Estado de las navegaciones** reúne el interruptor del plugin y el de cada navegación.

Cómo se hace: [Activar o desactivar las navegaciones](page:guides/administrators/turn-navigations-off).

## Precondiciones

- La persona tiene `local/extendednav:manage` o administra el sitio.

## Postcondiciones

- Éxito: Moodle dibuja las navegaciones desactivadas; los nodos y su orden se conservan.
- Fallo: El interruptor vuelve a su sitio.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Pulsa el interruptor de una navegación que no bloquea ninguna página. | Guarda su estado al momento y lo aplica desde la página siguiente. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La navegación está activada y alguno de sus nodos bloquea una página. | Pregunta antes: esas páginas se podrán abrir de nuevo. | Paso 1 |
| A2 | 1 | El interruptor es el de todo el plugin. | Pregunta antes, desactiva todas las navegaciones y conserva el estado de cada una. | Fin |
| A3 | 1 | Hay una actualización del plugin pendiente. | No cambia nada en el sitio, y lo dice. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-004 | Una URL bloqueada envía al usuario a la primera página de reserva que pueda abrir; si ninguna está permitida, a una página explicativa. Una navegación desactivada no bloquea nada, y una excepción solo bloquea las páginas de su contexto. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
