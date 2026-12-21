---
id: UC-010
name: cleanActivityLog
title: Depurar el registro de actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Depurar el registro de actividad — implementación

| Vista general | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/cleanActivityLog/README.md) | [Análisis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Diseño](../../../design/use-cases/cleanActivityLog/README.md) | **Implementación** | **Pruebas** |

## Código

| Archivo | Papel |
| --- | --- |
| `classes/task/clean_activity_log.php` | La tarea y su sincronización con los ajustes. |
| `classes/local/node/log.php` | La tabla del registro y la entrada de un evento. |
| `classes/observer.php` | Escribe la entrada de cada evento de un nodo. |
| `classes/task/copy_activity_log.php` | Copia las entradas de antes de que existiera la tabla. |
| `db/tasks.php` | El horario, desactivada de forma predeterminada. |
| `settings.php` | Los ajustes de la depuración. |
| `db/upgrade.php` | Desactiva la tarea en los sitios que ya tenían el plugin, crea la tabla y pide la copia. |

## Pruebas

| Prueba | Qué comprueba |
| --- | --- |
| `tests/task/clean_activity_log_test.php::test_old_entries_are_deleted` | Solo se van las entradas más antiguas que el tiempo conservado, y solo mientras la depuración está activada. |
| `tests/task/clean_activity_log_test.php::test_the_task_follows_the_settings` | La tarea empieza desactivada, se activa con los ajustes y se desactiva con ellos. |
| `tests/task/copy_activity_log_test.php` | Las entradas del registro de Moodle se copian una sola vez, una ejecución continúa la anterior, la tarea termina por sí sola y se deja fuera lo que la depuración eliminaría. |
