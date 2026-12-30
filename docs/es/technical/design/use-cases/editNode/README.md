---
id: UC-014
name: editNode
title: Cambiar un elemento
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Cambiar un elemento — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/editNode/README.md) | [Análisis](../../../analysis/use-cases/editNode/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/editNode/README.md) | [Pruebas](../../../implementation/use-cases/editNode/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/editNode/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `edit.php` | página | `edit.php:128` |
| `manager::prepare` | método | `classes/local/node/manager.php:54` |
| `manager::update` | método | `classes/local/node/manager.php:285` |
| `manager::place_after_parent_change` | método | `classes/local/node/manager.php:549` |
| `changes::between` | método | `classes/local/node/changes.php:43` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `edit.php` | `id`, `menu`, `contextid`, `nodekey` | redirección a la lista | `err_text_html`, `err_url_forbidden`, `err_parent_thirdlevel`, `err_admin_child` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | actualizar |
| `local_extendednav_log` | crear |
