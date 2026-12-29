---
id: UC-001
name: createNode
title: Añadir un elemento
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Añadir un elemento — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createNode/README.md) | [Análisis](../../../analysis/use-cases/createNode/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/createNode/README.md) | [Pruebas](../../../implementation/use-cases/createNode/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/createNode/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `edit.php` | página | `edit.php:39` |
| `node_form::validation` | método | `classes/form/node_form.php:448` |
| `validator::validate` | método | `classes/local/node/validator.php:47` |
| `manager::create` | método | `classes/local/node/manager.php:122` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `edit.php` | `menu`, `contextid`, `parent` | redirección a la lista | `err_duplicate_key`, `err_url_invalid`, `err_restricted_empty`, `err_admin_hide` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | crear |
| `local_extendednav_log` | crear |
