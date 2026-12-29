---
id: UC-001
name: createNode
title: Añadir un elemento
actor: Administrator, Teacher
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

# UC-001 Añadir un elemento

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/createNode/README.md) | [Diseño](../../../design/use-cases/createNode/README.md) | [Implementación](../../../implementation/use-cases/createNode/README.md) | [Pruebas](../../../implementation/use-cases/createNode/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Docente |
| Paquete | Navegación |
| Objetivo | Añadir un enlace o un grupo de enlaces a una navegación. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-001 |
| Entidades del dominio | Nodo, Navegación, Restricción, Carpeta, Entrada del registro |

## Contexto

El formulario se adapta a la navegación: un submenú en los menús, una sección en la página de preferencias, una pestaña o una categoría en la administración del sitio, y solo enlaces en la navegación de un curso, una actividad o una categoría.

Cómo se hace: [Añadir o cambiar elementos](page:guides/administrators/add-or-change-items).

## Precondiciones

- La persona tiene `local/extendednav:manage`, es administradora del sitio o, en una categoría, un curso o una actividad, tiene `local/extendednav:managecontext` y `local/extendednav:addnodes`.

## Postcondiciones

- Éxito: El elemento está al final de su navegación y su creación consta en el registro de actividad.
- Fallo: No se guarda nada y el formulario dice qué corregir.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona **Añadir nodo** en una navegación. | Muestra el formulario con los tipos de elemento que tiene la navegación. |
| 2 | Elige el tipo, escribe la clave, el título y la URL, decide quién lo ve y guarda. | Comprueba el elemento, lo guarda, registra el cambio y vuelve a la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona no puede añadir elementos en ese contexto. | Muestra un error de permisos. | Fin |
| A2 | 2 | Un campo no es válido: una clave repetida, un enlace sin URL, un elemento restringido sin roles ni condiciones. | Muestra cada error bajo su campo. | Paso 2 |
| A3 | 2 | El elemento dejaría a todos sin página de destino. | Lo rechaza. | Paso 2 |
| A4 | 2 | La persona cancela. | Vuelve a la lista. | Fin |
| A5 | 2 | El elemento es una pestaña o una categoría de la administración del sitio, aún vacía. | Abre la lista en su interior, para añadir sus páginas. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | Una clave de nodo es única dentro de su menú, y solo se permiten letras, números, guiones bajos y guiones. |
| RN-003 | Se rechaza un cambio que dejaría a todos los usuarios sin una página de destino, y la Administración del sitio nunca puede ocultarse ni anidarse. |
| RN-015 | Un nodo visible para todos se muestra a todos. Un nodo restringido necesita roles, restricciones de acceso (la restricción de acceso de Moodle) o ambos, y se muestra solo cuando los que tiene permiten verlo al usuario; un nodo de un curso se comprueba en ese curso. Los roles y las restricciones que un nodo visible para todos conserva de antes no se usan. |
| RN-034 | Un nodo sin URL agrupa otros: un submenú, una sección, una categoría o una pestaña; solo un grupo se ofrece como padre de otro nodo. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Clave | `Node.nodekey` |
| Título | `Node.title` |
