---
id: UC-006
name: showPageNavigation
title: Ver la navegación de una página
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Ver la navegación de una página — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/showPageNavigation/README.md) | [Análisis](../../../analysis/use-cases/showPageNavigation/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/showPageNavigation/README.md) | [Pruebas](../../../implementation/use-cases/showPageNavigation/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/showPageNavigation/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `injector::apply` | método | `classes/local/navigation/injector.php:43` |
| `secondary::record_seen` | método | `classes/menu/secondary.php:183` |
| `repository::get_scoped_nodes` | método | `classes/local/node/repository.php:89` |
| `admintree::apply` | método | `classes/menu/admintree.php:265` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `injector::apply` | página | navegación cambiada | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer; crear una fila por cada elemento nuevo |
| `config_plugins` | elementos encontrados de cada navegación |
