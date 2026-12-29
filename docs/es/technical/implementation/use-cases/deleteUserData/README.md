---
id: UC-024
name: deleteUserData
title: Eliminar los datos de personas
status: draft
origin: code
sourceOfTruth: code
---

# UC-024 Eliminar los datos de personas — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteUserData/README.md) | [Análisis](../../../analysis/use-cases/deleteUserData/README.md) | [Diseño](../../../design/use-cases/deleteUserData/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/deleteUserData/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/deleteUserData/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `provider::delete_data_for_user` | método | `classes/privacy/provider.php:208` | sí |
| `provider::forget_in_log` | método | `classes/privacy/provider.php:175` | sí |
| `observer::user_deleted` | método | `classes/observer.php:89` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| a_user_is_taken_off_the_log | flujo principal, RN-038 | `tests/privacy/provider_test.php:79` | pasa |
| the_privacy_of_a_user | flujo principal | `tests/menu/preferences_test.php:283` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
