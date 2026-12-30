---
id: UC-014
name: editNode
title: Cambiar un elemento
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Cambiar un elemento — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editNode/README.md) | [Análisis](../../../analysis/use-cases/editNode/README.md) | [Diseño](../../../design/use-cases/editNode/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/editNode/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/editNode/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `edit.php` | página | `edit.php:128` | sí |
| `manager::prepare` | método | `classes/local/node/manager.php:54` | sí |
| `manager::update` | método | `classes/local/node/manager.php:285` | sí |
| `manager::place_after_parent_change` | método | `classes/local/node/manager.php:549` | sí |
| `changes::between` | método | `classes/local/node/changes.php:43` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Core nodes show their Moodle title and URL as placeholders | flujo principal, RN-008 | `tests/behat/node_form.feature:13` | pasa |
| create_and_update | flujo principal | `tests/local/node/manager_test.php:128` | pasa |
| A restricted node needs roles or access restrictions | A2 | `tests/behat/node_form.feature:52` | pasa |
| place_after_parent_change | A3 | `tests/local/node/manager_test.php:259` | pasa |
| check_fallbacks | A4 | `tests/local/navigation/access_guard_test.php:171` | pasa |
| Sin prueba automática | A1, A5 |  | sin ejecutar |
