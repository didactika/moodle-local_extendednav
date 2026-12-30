---
id: UC-023
name: exportUserData
title: Exportar los datos de una persona
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Exportar los datos de una persona — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportUserData/README.md) | [Análisis](../../../analysis/use-cases/exportUserData/README.md) | [Diseño](../../../design/use-cases/exportUserData/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/exportUserData/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/exportUserData/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `provider::get_contexts_for_userid` | método | `classes/privacy/provider.php:87` | sí |
| `provider::export_user_data` | método | `classes/privacy/provider.php:125` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| the_changes_of_a_user_are_exported | flujo principal | `tests/privacy/provider_test.php:56` | pasa |
| the_privacy_of_a_user | flujo principal | `tests/menu/preferences_test.php:283` | pasa |
| Sin prueba automática | A1 |  | sin ejecutar |
