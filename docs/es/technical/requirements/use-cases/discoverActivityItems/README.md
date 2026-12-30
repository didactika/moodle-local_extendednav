---
id: UC-008
name: discoverActivityItems
title: Buscar los elementos de un tipo de actividad
actor: Administrator, Scheduler
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-012
includes:
extends:
entryPoints:
interface: screens
---

# UC-008 Buscar los elementos de un tipo de actividad

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/discoverActivityItems/README.md) | [Diseño](../../../design/use-cases/discoverActivityItems/README.md) | [Implementación](../../../implementation/use-cases/discoverActivityItems/README.md) | [Pruebas](../../../implementation/use-cases/discoverActivityItems/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Planificador |
| Paquete | Navegación |
| Objetivo | Tener en la lista los elementos que Moodle y sus plugins añaden a cada tipo de actividad, antes de que alguien abra una. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-012 |
| Entidades del dominio | Navegación, Nodo |

## Contexto

La tarea programada lo hace cada noche para todos los tipos; **Buscar elementos** lo hace al momento para uno.

Cómo se hace: [Cambiar las demás navegaciones](page:guides/administrators/other-navigations).

## Precondiciones

- El sitio tiene actividades de ese tipo.

## Postcondiciones

- Éxito: Los elementos nuevos están en la navegación del tipo.
- Fallo: Los elementos encontrados hasta entonces quedan en la lista.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Buscar elementos** en la navegación de un tipo de actividad. | Construye la navegación de sus actividades más recientes, registra los elementos nuevos y dice cuántas actividades ha revisado y cuántos elementos ha encontrado. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Lo inicia la tarea programada. | Recorre todos los tipos que usa el sitio. | Fin |
| A2 | 1 | La navegación de una actividad no se puede construir. | La omite y sigue con la siguiente. | Paso 1 |
| A3 | 1 | Se agota el tiempo permitido. | Registra lo que tiene y para. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-019 | Cada tipo de actividad tiene su propia navegación: un cambio hecho en ella se aplica a todas las actividades de ese tipo y a ningún otro tipo. |
| RN-020 | Un elemento de la navegación de un tipo de actividad se enumera en cuanto una actividad de ese tipo lo muestra, en una página o al revisar las actividades. |
| RN-021 | Un elemento que Moodle numera se conoce por la ruta de su URL, de modo que tiene la misma clave en todas las páginas. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
