---
id: UC-012
name: changeNavigations
title: Cambiar las navegaciones desde otro sistema
actor: Integration
package: Integration
status: draft
origin: code
sourceOfTruth: code
requirement: RF-018
includes:
extends:
entryPoints:
interface: api
---

# UC-012 Cambiar las navegaciones desde otro sistema

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | **Requisitos** | [Análisis](../../../analysis/use-cases/changeNavigations/README.md) | [Diseño](../../../design/use-cases/changeNavigations/README.md) | [Implementación](../../../implementation/use-cases/changeNavigations/README.md) | [Pruebas](../../../implementation/use-cases/changeNavigations/README.md#pruebas) |

## Información del caso de uso

| Campo | Valor |
| --- | --- |
| Actor | Integración |
| Paquete | Integración |
| Objetivo | Leer y cambiar las navegaciones sin abrir Moodle. |
| Tipo | Primario, esencial |
| Nivel | Objetivo de usuario |
| Requisito | RF-018 |
| Entidades del dominio | Nodo, Navegación, Ámbito, Restricción |

## Contexto

Las funciones están reunidas en el servicio externo **Navegación ampliada**, que está desactivado hasta que un administrador lo activa y autoriza a cada usuario.

Cómo se hace: [Cambiar las navegaciones desde otro sistema](page:guides/developers/web-services).

## Precondiciones

- El servicio está activado y el usuario del token está autorizado en él.
- El usuario tiene las mismas capacidades que en la página que hace lo mismo.

## Postcondiciones

- Éxito: La navegación cambia como si se hubiera hecho en su página.
- Fallo: No cambia nada y la respuesta dice por qué.

## Flujo principal

| Paso | Actor | Sistema |
| --- | --- | --- |
| 1 | Pide las navegaciones o los nodos de una. | Los devuelve, con el estado de cada uno. |
| 2 | Envía un nodo con los campos que fijar. | Conserva los campos no enviados, comprueba el nodo como el formulario, lo guarda y devuelve su identificador y los avisos. |

## Flujos alternativos

| ID | Empieza en el paso | Condición | Comportamiento | Termina |
| --- | --- | --- | --- | --- |
| A1 | 1 | El usuario no tiene la capacidad. | Devuelve un error de permisos. | Fin |
| A2 | 2 | El nodo no es válido, o nombra una navegación desconocida. | Devuelve todos los problemas y no guarda nada. | Fin |
| A3 | 2 | Un campo no se puede cambiar en ese contexto. | Nombra los campos y no guarda nada. | Fin |

## Reglas de negocio

| ID | Regla |
| --- | --- |
| RN-002 | Una clave de nodo es única dentro de su menú, y solo se permiten letras, números, guiones bajos y guiones. |
| RN-032 | Un servicio web aplica las mismas reglas y las mismas capacidades que la página que hace lo mismo. |
| RN-036 | En una categoría, un curso o una actividad cada tipo de cambio tiene su propia capacidad; un usuario tiene solo las de organizar su propia página. |

## Especificación

Fuente de verdad del comportamiento: [specification.puml](./specification.puml)

![Especificación](./specification.svg)
