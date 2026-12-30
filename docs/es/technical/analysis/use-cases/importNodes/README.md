---
id: UC-003
name: importNodes
title: Importar navegaciones de un archivo
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Importar navegaciones de un archivo — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/importNodes/README.md) | **Análisis** | [Diseño](../../../design/use-cases/importNodes/README.md) | [Implementación](../../../implementation/use-cases/importNodes/README.md) | [Pruebas](../../../implementation/use-cases/importNodes/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/importNodes/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ImportNodesView | frontera | La página que usa el actor. |
| NavigationFileController | control | Escribe un archivo con las navegaciones y lee uno. |
| ScopeController | control | Decide qué se puede cambiar en un ámbito y qué hereda. |
| NodeController | control | Cambia los nodos y mantiene su orden. |
| Archivo de navegación | entidad | Un archivo YAML que lleva navegaciones, con sus nodos y sus excepciones, entre sitios. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `readFile` falla. |
| A2 | `checkNodes` devuelve los problemas. |
| A3 | `findScope` no devuelve nada. |
| A4 | La vista no envía nada. |

## Colaboración

![Colaboración](./collaboration.svg)
