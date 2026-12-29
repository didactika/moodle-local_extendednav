---
id: UC-013
name: openNodes
title: Ver los elementos de una navegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Ver los elementos de una navegación — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openNodes/README.md) | [Análisis](../../../analysis/use-cases/openNodes/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openNodes/README.md) | [Pruebas](../../../implementation/use-cases/openNodes/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openNodes/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `ManageNodes` | componente | `js/esm/src/ManageNodes.tsx:376` |
| `get_nodes::execute` | servicio web | `classes/external/get_nodes.php:72` |
| `listing\nodes::get` | método | `classes/local/listing/nodes.php:92` |
| `listing\kinds::get` | método | `classes/local/listing/kinds.php:53` |
| `sample_page::for_navigation` | método | `classes/local/navigation/sample_page.php:34` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_get_nodes` | `menu`, `contextid`, `search`, `parent` | `rows`, `counts`, `ownorder` | `invalidparameter`, `nopermissions` |
| `local_extendednav_get_kinds` | `opens`, `search`, `page` | `rows`, `total` | `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer |
