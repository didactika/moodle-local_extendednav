---
id: UC-026
name: deleteObsoleteChanges
title: Olvidar lo que ya no existe
status: draft
origin: code
sourceOfTruth: code
---

# UC-026 Olvidar lo que ya no existe — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteObsoleteChanges/README.md) | [Análisis](../../../analysis/use-cases/deleteObsoleteChanges/README.md) | [Diseño](../../../design/use-cases/deleteObsoleteChanges/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/deleteObsoleteChanges/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/deleteObsoleteChanges/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `observer::context_deleted` | método | `classes/observer.php:104` | sí |
| `manager::delete_orphans` | método | `classes/local/node/manager.php:863` | sí |
| `observer::role_deleted` | método | `classes/observer.php:61` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| deleted_contexts | flujo principal, RN-040 | `tests/observer_test.php:157` | pasa |
| role_deleted | A1 | `tests/observer_test.php:137` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
