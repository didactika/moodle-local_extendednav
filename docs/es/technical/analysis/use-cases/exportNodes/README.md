---
id: UC-017
name: exportNodes
title: Exportar navegaciones a un archivo
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Exportar navegaciones a un archivo — realización del análisis

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportNodes/README.md) | **Análisis** | [Diseño](../../../design/use-cases/exportNodes/README.md) | [Implementación](../../../implementation/use-cases/exportNodes/README.md) | [Pruebas](../../../implementation/use-cases/exportNodes/README.md#pruebas) |

Requisitos: [README](../../../requirements/use-cases/exportNodes/README.md)

## Clases participantes

| Clase | Estereotipo | Responsabilidad |
| --- | --- | --- |
| ExportNodesView | frontera | La página que usa el actor. |
| NavigationFileController | control | Escribe un archivo con las navegaciones y lee uno. |
| NavigationController | control | Conoce las navegaciones, sus elementos de Moodle y si cada una está activada. |
| Navegación | entidad | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. |
| Ámbito | entidad | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. |
| Nodo | entidad | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. |
| Archivo de navegación | entidad | Un archivo YAML que lleva navegaciones, con sus nodos y sus excepciones, entre sitios. |

## Flujos alternativos

| ID | Clases y mensajes que lo atienden |
| --- | --- |
| A1 | `searchChoices` los encuentra. |
| A2 | `writeNodes` no devuelve nada. |
| A3 | `readChanges` se limita al contexto. |

## Colaboración

![Colaboración](./collaboration.svg)
