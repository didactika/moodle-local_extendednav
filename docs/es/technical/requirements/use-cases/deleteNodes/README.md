---
id: UC-015
name: deleteNodes
title: Eliminar elementos
actor: Administrator
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001
includes:
extends:
entryPoints:
interface: screens
---

# UC-015 Eliminar elementos

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/deleteNodes/README.md) | [Diseño](../../../design/use-cases/deleteNodes/README.md) | [Implementación](../../../implementation/use-cases/deleteNodes/README.md) | [Pruebas](../../../implementation/use-cases/deleteNodes/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador |
| Paquete | Navegación |
| Objetivo | Quitar de una navegación los elementos que ya no hacen falta. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-001 |
| Entidades del dominio | Nodo, Navegación, Carpeta, Ámbito, Entrada del registro |

## Contexto

Un elemento de Moodle solo se puede eliminar cuando Moodle ya no lo añade; vuelve si Moodle lo añade de nuevo.

Cómo se hace: [Añadir o cambiar elementos](page:guides/administrators/add-or-change-items).

## Precondiciones

- La persona tiene `local/extendednav:manage` o administra el sitio.

## Postcondiciones

- Éxito: Los elementos ya no están, ni los cambios que categorías, cursos y actividades habían hecho en ellos.
- Fallo: Los elementos siguen ahí.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona la papelera de un elemento, o selecciona varios y **Eliminar**. | Pide confirmación. |
| 2 | Confirma. | Los elimina con sus excepciones, lo registra y vuelve a dibujar la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Moodle sigue añadiendo el elemento. | Tiene el botón desactivado, y deja el elemento si se seleccionó con otros. | Fin |
| A2 | 2 | La persona cancela. | Cierra la pregunta. | Fin |
| A3 | 2 | El elemento contiene otros. | Los deja en el nivel superior, en el mismo sitio. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-014 | Eliminar un nodo del sitio elimina sus excepciones. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
