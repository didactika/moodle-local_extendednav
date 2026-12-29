---
id: UC-005
name: blockUrl
title: Abrir una página cuyo elemento está oculto
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Abrir una página cuyo elemento está oculto — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/blockUrl/README.md) | [Análisis](../../../analysis/use-cases/blockUrl/README.md) | [Diseño](../../../design/use-cases/blockUrl/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/blockUrl/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/blockUrl/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `hooks::before_http_headers` | método | `classes/hooks.php:62` | sí |
| `access_guard::check` | método | `classes/local/navigation/access_guard.php:61` | sí |
| `access_guard::evaluate` | método | `classes/local/navigation/access_guard.php:94` | sí |
| `restricted.php` | página | `restricted.php:32` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Users who cannot see a blocking item are sent to the Dashboard | flujo principal | `tests/behat/block_access.feature:20` | pasa |
| immune_pages | A1, RN-005 | `tests/local/navigation/access_guard_test.php:159` | pasa |
| allowed_node_opens_blocked_url | A2 | `tests/local/navigation/access_guard_test.php:94` | pasa |
| Users see an error when every fallback page is blocked for them | A3 | `tests/behat/block_access.feature:49` | pasa |
| exception_blocks_inside_its_context | RN-004 | `tests/local/navigation/access_guard_test.php:201` | pasa |
