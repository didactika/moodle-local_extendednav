---
id: UC-003
name: importNodes
title: Importar navegaciones de un archivo
actor: Administrator, Teacher
package: Exchange
status: draft
origin: code
sourceOfTruth: code
requirement: RF-003, RF-010
includes:
extends:
entryPoints:
interface: screens
---

# UC-003 Importar navegaciones de un archivo

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/importNodes/README.md) | [Diseño](../../../design/use-cases/importNodes/README.md) | [Implementación](../../../implementation/use-cases/importNodes/README.md) | [Pruebas](../../../implementation/use-cases/importNodes/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Docente |
| Paquete | Intercambio |
| Objetivo | Traer las navegaciones de otro sitio, o dar un archivo a algunas categorías y cursos. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-003, RF-010 |
| Entidades del dominio | Archivo de navegación, Nodo, Navegación, Ámbito |

## Contexto

Todo el archivo se comprueba antes de guardar nada. Desde la página de una categoría, un curso o una actividad, el archivo cambia solo ese contexto.

Cómo se hace: [Importar y exportar](page:guides/administrators/import-and-export).

## Precondiciones

- La persona tiene `local/extendednav:manage` o, en un contexto, todas las capacidades para cambiar su navegación.
- El archivo es YAML y tiene la lista `nodes`.

## Postcondiciones

- Éxito: Los nodos del archivo quedan creados o reemplazados, en el orden del archivo.
- Fallo: No cambia nada en el sitio.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Importar**. | Muestra el campo del archivo, qué hacer con los nodos que ya existen y, para todo el sitio, las categorías y los cursos que pueden recibirlo. |
| 2 | Sube el archivo, elige si conservar o reemplazar lo que existe, e importa. | Comprueba todos los nodos, los guarda juntos y dice cuántos se han creado, reemplazado y omitido. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 2 | El archivo no es YAML o no tiene la lista de nodos. | Muestra un error. | Paso 1 |
| A2 | 2 | Un nodo no es válido. | Enumera todos los problemas con su motivo y no importa nada. | Paso 1 |
| A3 | 2 | Un nodo nombra algo que el sitio no tiene. | Lo omite con un aviso e importa el resto. | Fin |
| A4 | 2 | La persona cancela. | Vuelve a la lista. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-006 | Todo un archivo de importación se comprueba antes de guardar nada. |
| RN-022 | Los cambios de la navegación única de las actividades de una versión anterior a la 2.0 van a cada tipo que tiene el elemento; un elemento añadido va a todos los tipos; un cambio hecho para una actividad va solo a su tipo. |
| RN-033 | Una importación omite, con un aviso, lo que nombra una categoría, un curso, una actividad o un usuario que el sitio no tiene. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
