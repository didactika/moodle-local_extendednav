---
id: UC-017
name: exportNodes
title: Exportar navegaciones a un archivo
actor: Administrator, Teacher
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003, RF-020
includes:
extends:
entryPoints:
interface: screens
---

# UC-017 Exportar navegaciones a un archivo

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/exportNodes/README.md) | [Diseño](../../../design/use-cases/exportNodes/README.md) | [Implementación](../../../implementation/use-cases/exportNodes/README.md) | [Pruebas](../../../implementation/use-cases/exportNodes/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Docente |
| Paquete | Intercambio |
| Objetivo | Llevar las navegaciones a otro sitio, o guardar una copia de ellas. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003, RF-020 |
| Entidades del dominio | Archivo de navegación, Navegación, Nodo, Ámbito |

## Contexto

El archivo es YAML y nombra cada contexto por algo que significa lo mismo en otro sitio: el nombre corto de un curso, el nombre de usuario de un usuario.

Cómo se hace: [Importar y exportar](page:guides/administrators/import-and-export).

## Precondiciones

- La persona tiene `local/extendednav:manage` o, en un contexto, puede ver su navegación.

## Postcondiciones

- Éxito: El navegador descarga el archivo.
- Fallo: No se crea ningún archivo y la página dice por qué.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre **Exportar** y elige esta navegación o todas. | Escribe los nodos, su orden y si cada navegación está activada, y envía el archivo. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona selecciona **Elegir qué exportar**. | Ofrece navegaciones, usuarios, cursos y categorías, de diez en diez, y exporta los elegidos. | Fin |
| A2 | 1 | No hay ningún nodo que escribir. | Lo dice y no envía ningún archivo. | Fin |
| A3 | 1 | La exportación empieza en la página de una categoría, un curso o una actividad. | Escribe solo los cambios de ese contexto. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-017 | Las excepciones de un curso viajan en la copia de seguridad del curso; un archivo contiene los nodos del sitio y las excepciones que se eligen. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Cursos | `Scope.contextid` |
| Categorías | `Scope.contextid` |
