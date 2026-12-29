---
id: UC-006
name: showPageNavigation
title: Ver la navegación de una página
actor: User
package: Display
status: draft
origin: code
sourceOfTruth: code
requirement: RF-007, RF-014
includes:
extends:
entryPoints:
interface: screens
---

# UC-006 Ver la navegación de una página

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/showPageNavigation/README.md) | [Diseño](../../../design/use-cases/showPageNavigation/README.md) | [Implementación](../../../implementation/use-cases/showPageNavigation/README.md) | [Pruebas](../../../implementation/use-cases/showPageNavigation/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Presentación |
| Objetivo | Ver la navegación del curso, la actividad, la categoría, la página principal o la administración como el sitio la define. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-007, RF-014 |
| Entidades del dominio | Nodo, Navegación, Restricción, Ámbito, Carpeta |

## Contexto

La primera vez que una página muestra un elemento, el plugin lo registra, y desde entonces se puede cambiar.

Cómo se hace: [Cambiar las demás navegaciones](page:guides/administrators/other-navigations).

## Precondiciones

- La página tiene navegación secundaria, o es de la administración del sitio.

## Postcondiciones

- Éxito: La navegación tiene los nombres, el orden y los elementos que corresponden a la página y a la persona.
- Fallo: Moodle dibuja su propia navegación.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre una página con navegación propia. | Registra los elementos que no había visto y reúne los cambios del sitio y de los contextos que rodean la página. |
| 2 |  | Oculta, renombra, añade y ordena los elementos para la persona. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La navegación está desactivada. | La deja como la dibuja Moodle. | Fin |
| A2 | 1 | La página es de la administración del sitio. | Cambia todo el árbol: pestañas, categorías y páginas. | Paso 2 |
| A3 | 2 | Una pestaña o una categoría añadida por el sitio no contiene ninguna página. | No la muestra. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-009 | Un nodo de una navegación secundaria se encuentra cuando una página lo muestra, una sola vez, y desde entonces tiene una fila que se puede cambiar. |
| RN-010 | En la administración del sitio cada categoría y cada página, a cualquier profundidad, se puede renombrar, ocultar y ordenar; un enlace del plugin va en una categoría; sus nodos también se ocultan a los administradores de forma predeterminada. |
| RN-012 | Para cada nodo gana el ámbito más cercano a la página: la actividad, luego el curso, luego las categorías que lo rodean y luego el sitio. |
| RN-019 | Cada tipo de actividad tiene su propia navegación: un cambio hecho en ella se aplica a todas las actividades de ese tipo y a ningún otro tipo. |
| RN-021 | Un elemento que Moodle numera se conoce por la ruta de su URL, de modo que tiene la misma clave en todas las páginas. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
