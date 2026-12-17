---
id: UC-010
name: cleanActivityLog
title: Depurar el registro de actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Depurar el registro de actividad — realización de diseño

| Vista general | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/cleanActivityLog/README.md) | [Análisis](../../../analysis/use-cases/cleanActivityLog/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/cleanActivityLog/README.md) | [Pruebas](../../../implementation/use-cases/cleanActivityLog/README.md#tests) |

## Clases

| Clase de análisis | Clase de diseño | Notas |
| --- | --- | --- |
| LogSettings | `settings.php` | Una casilla y una duración sin límite superior; ambas llaman a `clean_activity_log::sync` al guardarse. |
| CleanTask | `local_extendednav\task\clean_activity_log` | `sync()`, `clean()`, `is_wanted()`, `keeps_from()`; horario en `db/tasks.php`, desactivada hasta que el ajuste la activa. |
| ActivityLog | tabla `local_extendednav_log`, `local_extendednav\local\node\log` | La escribe el observador de los eventos de los nodos; se lee por `menu` y `timecreated`. |
| (actualización) | `local_extendednav\task\copy_activity_log` | Copia una sola vez las entradas de antes de que existiera la tabla. |

## Decisiones

- El registro de Moodle tiene todas las acciones del sitio y ningún índice por el componente ni por la navegación, así que leer de él el registro de actividad tardaba más a medida que el sitio crecía. El plugin guarda sus propias entradas, con un índice por la navegación y el tiempo. Los eventos siguen llegando al registro de Moodle.
- Una actualización solo crea la tabla. Las entradas anteriores las copia una tarea bajo demanda, de la más reciente a la más antigua, un día cada vez por el índice del registro de Moodle del curso y el tiempo (los eventos de los nodos no están en ningún curso). Las entradas de un día y hasta dónde llegó (`logcopy_before`) se guardan en una transacción, así que una ejecución interrumpida no pierde ni repite ninguna, y una que agota su tiempo pone en cola la siguiente.
- La copia solo lee el registro de Moodle, y deja fuera lo que la depuración eliminaría.
- La tarea está desactivada, no solo inactiva, mientras la depuración está desactivada, así que no aparece entre las tareas que se ejecutan.

## Secuencia

![Secuencia](./sequence.svg)
