---
id: UC-025
name: importMenuSettings
title: Seguir los ajustes de menú de Moodle
actor: System
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-027
includes:
extends:
entryPoints:
interface: api
---

# UC-025 Seguir los ajustes de menú de Moodle

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/importMenuSettings/README.md) | [Diseño](../../../design/use-cases/importMenuSettings/README.md) | [Implementación](../../../implementation/use-cases/importMenuSettings/README.md) | [Pruebas](../../../implementation/use-cases/importMenuSettings/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Intercambio |
| Objetivo | Conservar los elementos que un administrador escribe en los ajustes de menú de Moodle. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-027 |
| Entidades del dominio | Navegación, Nodo |

## Contexto

Los ajustes son **Elementos del menú personalizado** y **Elementos del menú de usuario**. Se leen al instalar el plugin y cada vez que cambian.

Cómo se hace: [Los elementos de Moodle](page:concepts/moodles-own-items).

## Precondiciones

- El plugin está instalado.

## Postcondiciones

- Éxito: Cada línea del ajuste tiene su elemento, con su texto de ayuda y sus idiomas.
- Fallo: La tarea se repite con el siguiente cron.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Guarda uno de los dos ajustes. | Pone en cola la importación. |
| 2 | El cron ejecuta la tarea. | Lee cada línea y añade, actualiza o quita su elemento. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El ajuste es otro, o lo cambió el propio plugin. | No hace nada. | Fin |
| A2 | 1 | Se está instalando el plugin. | Lee los dos ajustes al momento, sin la tarea. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | Una clave de nodo es única dentro de su menú, y solo se permiten letras, números, guiones bajos y guiones. |
| RN-008 | Un elemento de Moodle con campos vacíos conserva los valores de Moodle. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
