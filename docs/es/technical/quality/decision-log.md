---
id: LOG
status: draft
origin: code
sourceOfTruth: code
---

# Decisiones e ideas descartadas

## Decisiones

| ID | Decisión | Motivo | Código |
| --- | --- | --- | --- |
| DEC-001 | Las navegaciones se cambian en cada página, con los hooks de Moodle. | Un cambio se ve al momento, y al desactivar una navegación vuelve la de Moodle. | `classes/hooks.php:77` |
| DEC-002 | Los menús y el control de las páginas leen los mismos nodos y las mismas reglas. | Una página se bloquea justo a las personas que no ven su nodo. | `classes/local/navigation/access_guard.php:94` |
| DEC-003 | Un elemento de Moodle conserva vacíos sus campos vacíos. | Los valores de Moodle siguen cambiando con el idioma y las versiones. | `classes/local/node/text.php:37` |
| DEC-004 | Los elementos de una página se registran cuando la página los muestra, y una tarea busca los de las actividades. | Ninguna página tiene que construir otra para enumerar sus elementos. | `classes/local/navigation/discovery.php:46` |
| DEC-005 | La fila de un ámbito dice qué hereda: el nodo, su puesto o nada. | Cambiar el orden de un curso no congela los títulos que establece el sitio. | `classes/local/node/inheritance.php:72` |
| DEC-006 | El registro de actividad tiene una tabla propia. | Su página no depende del tamaño del registro de Moodle. | `classes/local/node/log.php:44` |
| DEC-007 | Las condiciones son las de Moodle, y ninguna se escribe de nuevo. | Las condiciones de cualquier plugin del sitio también funcionan. | `classes/local/node/availability.php:62` |
| DEC-008 | Las pantallas son componentes de React que llaman a los servicios web. | Moodle 5.3 dibuja así sus propias pantallas, y la otra línea conserva sus scripts. | `classes/output/screen.php:33` |

## Descartadas

| Idea | Por qué se descartó |
| --- | --- |
| Escribir los elementos en los ajustes de menú de Moodle. | Esos ajustes no conocen ni roles, ni condiciones, ni páginas bloqueadas. |
| Una sola navegación para todas las actividades. | Cada tipo tiene sus pestañas, y un cambio para uno llegaba a los demás. |
| Leer el registro de actividad del registro de Moodle. | Tiene todas las acciones del sitio y ningún índice para esta lista. |
