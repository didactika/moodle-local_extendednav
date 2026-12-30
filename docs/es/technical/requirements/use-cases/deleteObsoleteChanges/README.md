---
id: UC-026
name: deleteObsoleteChanges
title: Olvidar lo que ya no existe
actor: System
package: Exceptions
status: draft
origin: code
sourceOfTruth: code
requirement: RF-028
includes:
extends:
entryPoints:
interface: api
---

# UC-026 Olvidar lo que ya no existe

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/deleteObsoleteChanges/README.md) | [Diseño](../../../design/use-cases/deleteObsoleteChanges/README.md) | [Implementación](../../../implementation/use-cases/deleteObsoleteChanges/README.md) | [Pruebas](../../../implementation/use-cases/deleteObsoleteChanges/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Sistema |
| Paquete | Excepciones |
| Objetivo | No dejar ningún cambio que nombre un rol, una categoría, un curso o una actividad eliminados. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-028 |
| Entidades del dominio | Ámbito, Nodo, Restricción |

## Contexto

Moodle avisa al plugin con un evento cada vez que se elimina uno.

Cómo se hace: [Cambiar una navegación para un curso](page:guides/teachers/exceptions).

## Precondiciones

- Se elimina algo que un nodo nombra.

## Postcondiciones

- Éxito: Ningún nodo ni excepción nombra lo eliminado.
- Fallo: Las filas que queden se eliminan con el siguiente evento.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Elimina una categoría, un curso o una actividad. | Elimina sus excepciones y las de todo lo que contenía. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | Se elimina un rol. | Lo quita de todos los nodos restringidos a él, y registra el cambio. | Fin |
| A2 | 1 | Hay una actualización del plugin pendiente. | No hace nada hasta que termine. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-040 | Eliminar una categoría, un curso o una actividad elimina sus excepciones y las de todo lo que contiene; reiniciar un curso las conserva. |
| RN-042 | Eliminar un rol lo quita de todos los nodos restringidos a él. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
