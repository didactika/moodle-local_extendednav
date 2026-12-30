---
id: UC-005
name: blockUrl
title: Abrir una página cuyo elemento está oculto
actor: User
package: Display
status: draft
origin: code
sourceOfTruth: code
requirement: RF-005
includes:
extends:
entryPoints:
interface: screens
---

# UC-005 Abrir una página cuyo elemento está oculto

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/blockUrl/README.md) | [Diseño](../../../design/use-cases/blockUrl/README.md) | [Implementación](../../../implementation/use-cases/blockUrl/README.md) | [Pruebas](../../../implementation/use-cases/blockUrl/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Usuario |
| Paquete | Presentación |
| Objetivo | Llegar a una página que se puede abrir en lugar de a una bloqueada. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-005 |
| Entidades del dominio | Nodo, Navegación, Restricción, Ámbito |

## Contexto

Solo bloquean los elementos marcados con **Bloquear acceso a la URL**, y solo páginas que se abren en el navegador. Da forma a la navegación; no sustituye los permisos de Moodle.

Cómo se hace: [Cómo funciona el bloqueo](page:concepts/how-blocking-works).

## Precondiciones

- La persona ha iniciado sesión, no es un invitado ni administra el sitio.

## Postcondiciones

- Éxito: La persona está en una página que puede abrir.
- Fallo: La persona ve una página que explica que la página no está disponible.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Abre la dirección de un elemento oculto para ella. | Comprueba que el elemento bloquea la página y que ningún elemento que la persona ve la abre. |
| 2 |  | Lleva a la persona a la primera página de destino que puede abrir: Área personal, página principal, Mis cursos o la página de inicio predeterminada. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | La página no se bloquea nunca, o su navegación está desactivada. | Abre la página. | Fin |
| A2 | 1 | Otro elemento que la persona ve lleva a la misma página. | Abre la página. | Fin |
| A3 | 2 | Todas las páginas de destino están bloqueadas para la persona. | Muestra la página que lo explica. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-004 | Una URL bloqueada envía al usuario a la primera página de reserva que pueda abrir; si ninguna está permitida, a una página explicativa. Una navegación desactivada no bloquea nada, y una excepción solo bloquea las páginas de su contexto. |
| RN-005 | Los administradores del sitio, las URL externas, las páginas de la administración, del inicio de sesión y de este plugin, y los registros de una actividad nunca se bloquean. |
| RN-041 | Mientras la restricción de acceso de Moodle está desactivada, las restricciones de acceso de un nodo dejan pasar a todos, como las de una actividad: un nodo restringido solo por ellas se muestra a todos y su URL no se bloquea, y uno que también tiene roles queda restringido solo por sus roles. Guardar un nodo mientras tanto conserva sus restricciones, que vuelven a aplicarse al activar la restricción de acceso. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)

## Prototipos

![Prototipos](./wireframes.svg)
