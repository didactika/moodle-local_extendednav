---
id: UC-014
name: editNode
title: Cambiar un elemento
actor: Administrator, Teacher
package: Navigation
status: draft
origin: code
sourceOfTruth: code
requirement: RF-001, RF-021
includes:
extends:
entryPoints:
interface: screens
---

# UC-014 Cambiar un elemento

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/editNode/README.md) | [Diseño](../../../design/use-cases/editNode/README.md) | [Implementación](../../../implementation/use-cases/editNode/README.md) | [Pruebas](../../../implementation/use-cases/editNode/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Administrador, Docente |
| Paquete | Navegación |
| Objetivo | Renombrar, volver a enlazar, restringir o mover un elemento, también uno de Moodle. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-001, RF-021 |
| Entidades del dominio | Nodo, Navegación, Restricción, Condición, Carpeta, Entrada del registro |

## Contexto

Un campo vacío de un elemento de Moodle conserva lo que da Moodle, traducido al idioma de cada persona.

Cómo se hace: [Añadir o cambiar elementos](page:guides/administrators/add-or-change-items).

## Precondiciones

- La persona puede hacer al menos un tipo de cambio en la navegación.

## Postcondiciones

- Éxito: La navegación muestra el elemento cambiado y el registro conserva cada campo antes y después.
- Fallo: El elemento queda como estaba.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Selecciona el lápiz de un elemento. | Muestra su formulario, con los valores de Moodle como texto de ejemplo en uno de Moodle. |
| 2 | Cambia los campos y guarda. | Comprueba el elemento, lo guarda, registra lo que cambió y vuelve a la lista. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La persona puede cambiar solo algunos campos. | Deja los demás fuera del formulario. | Paso 2 |
| A2 | 2 | El cambio no es válido. | Muestra cada error bajo su campo. | Paso 2 |
| A3 | 2 | El elemento pasa a otra carpeta. | Lo sitúa tras el último elemento de esa carpeta. | Fin |
| A4 | 2 | Alguna página de destino queda bloqueada para parte de las personas. | Guarda y avisa. | Fin |
| A5 | 2 | La persona cancela. | Vuelve a la lista. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-003 | Se rechaza un cambio que dejaría a todos los usuarios sin una página de destino, y la Administración del sitio nunca puede ocultarse ni anidarse. |
| RN-008 | Un elemento de Moodle con campos vacíos conserva los valores de Moodle. |
| RN-015 | Un nodo visible para todos se muestra a todos. Un nodo restringido necesita roles, restricciones de acceso (la restricción de acceso de Moodle) o ambos, y se muestra solo cuando los que tiene permiten verlo al usuario; un nodo de un curso se comprueba en ese curso. Los roles y las restricciones que un nodo visible para todos conserva de antes no se usan. |
| RN-034 | Un nodo sin URL agrupa otros: un submenú, una sección, una categoría o una pestaña; solo un grupo se ofrece como padre de otro nodo. |
| RN-041 | Mientras la restricción de acceso de Moodle está desactivada, las restricciones de acceso de un nodo dejan pasar a todos, como las de una actividad: un nodo restringido solo por ellas se muestra a todos y su URL no se bloquea, y uno que también tiene roles queda restringido solo por sus roles. Guardar un nodo mientras tanto conserva sus restricciones, que vuelven a aplicarse al activar la restricción de acceso. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)

| Campo | Va a |
| --- | --- |
| Visibilidad | `Restriction.visibility` |
| Roles | `Restriction.roles` |
| Idiomas | `Restriction.langs` |
