---
id: UC-002
name: reorderNodes
title: Ordenar los elementos
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-002
includes:
extends:
entryPoints:
interface: screens
---

# UC-002 Ordenar los elementos

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/reorderNodes/README.md) | [Diseño](../../../design/use-cases/reorderNodes/README.md) | [Implementación](../../../implementation/use-cases/reorderNodes/README.md) | [Pruebas](../../../implementation/use-cases/reorderNodes/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Docente |
| Paquete | Navegación |
| Objetivo | Poner los elementos de una navegación en el orden que conviene a quienes la usan. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-002 |
| Entidades del dominio | Nodo, Navegación, Carpeta, Ámbito |

## Contexto

Cada fila tiene un asa para arrastrarla, y las teclas de flecha la mueven un puesto. Las asas no están mientras hay una búsqueda o un filtro.

Cómo se hace: [Ordenar los elementos](page:guides/administrators/order-items).

## Precondiciones

- La persona tiene `local/extendednav:manage`, es administradora del sitio o, en una categoría, un curso o una actividad, tiene `local/extendednav:managecontext` y `local/extendednav:changeorder`.

## Postcondiciones

- Éxito: La navegación muestra el orden nuevo al momento.
- Fallo: El orden queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Arrastra uno o varios elementos y los suelta junto a otro. | Comprueba que son hermanos, guarda el orden y vuelve a dibujar la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona pulsa la flecha arriba o abajo en el asa. | Mueve el elemento un puesto entre sus hermanos. | Fin |
| A2 | 1 | Los elementos no son hermanos de aquel junto al que se sueltan. | Rechaza el cambio. | Fin |
| A3 | 1 | La navegación es la de una categoría, un curso, una actividad o un usuario. | Guarda el orden como propio, sin convertir ningún elemento en excepción. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-007 | Reordenar mantiene a un padre con su submenú, y un elemento de submenú solo se mueve entre sus hermanos. |
| RN-013 | Cuando un ámbito mueve un nodo, fija el orden de toda su navegación y nada más: los nodos que no cambia siguen lo que lo rodea. |
| RN-036 | En una categoría, un curso o una actividad cada tipo de cambio tiene su propia capacidad; un usuario tiene solo las de organizar su propia página. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
