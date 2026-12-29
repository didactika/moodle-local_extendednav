---
id: UC-020
name: openExceptions
title: Ver todas las excepciones del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Ver todas las excepciones del sitio — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openExceptions/README.md) | [Análisis](../../../analysis/use-cases/openExceptions/README.md) | [Diseño](../../../design/use-cases/openExceptions/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openExceptions/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openExceptions/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `exceptions.php` | página | `exceptions.php:31` | sí |
| `get_exceptions::execute` | servicio web | `classes/external/get_exceptions.php:62` | sí |
| `listing\exceptions::get` | método | `classes/local/listing/exceptions.php:48` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| The overview lists the courses that change a navigation | flujo principal | `tests/behat/context_navigation.feature:44` | pasa |
| get_exceptions | flujo principal, A1 | `tests/external/node_services_test.php:167` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
