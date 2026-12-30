---
id: UC-004
name: showMenus
title: Ver los menús del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 Ver los menús del sitio — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/showMenus/README.md) | [Análisis](../../../analysis/use-cases/showMenus/README.md) | [Diseño](../../../design/use-cases/showMenus/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/showMenus/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/showMenus/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `hooks::extend_primary_navigation` | método | `classes/hooks.php:77` | sí |
| `primary::inject_nodes` | método | `classes/menu/primary.php:288` | sí |
| `usermenu::build_config_value` | método | `classes/menu/usermenu.php:148` | sí |
| `access::is_shown` | método | `classes/local/node/access.php:237` | sí |
| `availability::allows` | método | `classes/local/node/availability.php:62` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Hidden and restricted items are only shown to the right users | flujo principal | `tests/behat/primary_navigation.feature:82` | pasa |
| Nothing changes while the primary navigation is turned off | A1 | `tests/behat/primary_navigation.feature:112` | pasa |
| an_administrator_sees_every_node | A2 | `tests/local/node/admin_access_test.php:43` | pasa |
| submenus | A3 | `tests/menu/primary_test.php:137` | pasa |
| dates_decide_who_sees_a_node | RN-016 | `tests/local/node/availability_test.php:60` | pasa |
