---
id: UC-004
name: showMenus
title: Ver los menús del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ver los menús del sitio — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/showMenus/README.md) | [Análisis](../../../analysis/use-cases/showMenus/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/showMenus/README.md) | [Pruebas](../../../implementation/use-cases/showMenus/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/showMenus/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `hooks::extend_primary_navigation` | método | `classes/hooks.php:77` |
| `primary::inject_nodes` | método | `classes/menu/primary.php:288` |
| `usermenu::build_config_value` | método | `classes/menu/usermenu.php:148` |
| `access::is_shown` | método | `classes/local/node/access.php:237` |
| `availability::allows` | método | `classes/local/node/availability.php:62` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `primary_extend` | vista principal | nodos añadidos, renombrados o quitados | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer, mediante la caché `nodes` |
