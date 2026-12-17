---
id: UC-005
name: blockUrl
title: Bloquear las páginas de los elementos ocultos
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Bloquear las páginas de los elementos ocultos — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/blockUrl/README.md) | [Análisis](../../../analysis/use-cases/blockUrl/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/blockUrl/README.md) | [Pruebas](../../../implementation/use-cases/blockUrl/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/blockUrl/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `hooks::before_http_headers` | gancho | `classes/hooks.php` |
| `access_guard::check` | servicio | `classes/local/navigation/access_guard.php` |
| `access_guard::evaluate` | servicio | `classes/local/navigation/access_guard.php` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `access_guard::evaluate(current, userid, context, addresses)` | la ruta del sitio, el usuario, el contexto de la página, cuyas excepciones se aplican, y las direcciones que tienen en ella los nodos de Moodle | null si está permitida, la ruta a la que ir, o una cadena vacía | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | lectura |
