---
id: UC-007
name: setScopeException
title: Cambiar una navegación para una categoría, un curso o una actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Cambiar una navegación para una categoría, un curso o una actividad — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/setScopeException/README.md) | [Análisis](../../../analysis/use-cases/setScopeException/README.md) | [Diseño](../../../design/use-cases/setScopeException/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/setScopeException/README.md#tests) |

Diseño: [README](../../../design/use-cases/setScopeException/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `get_scopes` | servicio web | `classes/external/get_scopes.php` | sí |
| `repository` | clase | `classes/local/node/repository.php` | sí |
| `manager` | clase | `classes/local/node/manager.php` | sí |
| `inheritance` | clase | `classes/local/node/inheritance.php` | sí |
| `settle_exceptions` | tarea | `classes/task/settle_exceptions.php` | sí |
| Menú del ámbito | React | `js/esm/src/ManageNodes.tsx` | sí |

## Pruebas

| Prueba | Cubre | Ubicación |
| --- | --- | --- |
| Gana el ámbito más cercano | RN-012 | `tests/local/node/scope_test.php` |
| Una excepción deja el sitio como está | flujo principal | `tests/local/node/scope_test.php` |
| Mover en un ámbito | RN-013 | `tests/local/node/scope_test.php` |
| Eliminar un nodo | RN-014 | `tests/local/node/scope_test.php` |
| Lo que no cambia nada no es una excepción | RN-013, RN-039 | `tests/local/node/inheritance_test.php` |
| Las copias de versiones anteriores | RN-039 | `tests/local/node/inheritance_test.php` |
| Los contextos eliminados | RN-040 | `tests/observer_test.php` |
| El orden en una copia de seguridad | RN-017 | `tests/backup_test.php` |
| Los ámbitos de una navegación | flujo principal | `tests/external/node_services_test.php` |
| Exportar e importar una excepción | flujo principal | `tests/local/io/importer_scope_test.php` |
