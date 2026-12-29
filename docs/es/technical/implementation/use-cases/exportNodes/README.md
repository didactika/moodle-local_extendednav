---
id: UC-017
name: exportNodes
title: Exportar navegaciones a un archivo
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Exportar navegaciones a un archivo — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/exportNodes/README.md) | [Análisis](../../../analysis/use-cases/exportNodes/README.md) | [Diseño](../../../design/use-cases/exportNodes/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/exportNodes/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/exportNodes/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `export.php` | página | `export.php:37` | sí |
| `exporter::export_file` | método | `classes/local/io/exporter.php:60` | sí |
| `search_export::execute` | servicio web | `classes/external/search_export.php:61` | sí |
| `manage_navigation::export_navigations` | servicio web | `classes/external/manage_navigation.php:244` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| export_import_round_trip | flujo principal | `tests/local/io/importer_test.php:48` | pasa |
| the_export_finds_ten_at_a_time | A1 | `tests/external/manage_navigation_test.php:149` | pasa |
| an_exception_goes_out_and_comes_back | A3, RN-017 | `tests/local/io/importer_scope_test.php:47` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
