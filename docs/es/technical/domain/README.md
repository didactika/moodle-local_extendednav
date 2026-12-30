---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Modelo de dominio

## Propósito

Los menús de Moodle son iguales para todos y solo se configuran en parte. Navegación ampliada permite a un sitio dar forma a cada navegación y decidir, elemento a elemento, quién lo ve y quién puede abrir su página. Este modelo nombra los conceptos que hay detrás. Las palabras están en el [glosario](./glossary.md).

## Jerarquía de entidades

La posición vertical de una entidad expresa su importancia para el objetivo del proyecto. No es herencia ni composición UML.

| Nivel | Significado | Entidades | Por qué están aquí |
| --- | --- | --- | --- |
| 1 | Núcleo: el proyecto no puede existir sin ellas | Nodo | El plugin existe para describir un elemento de una navegación y sus reglas. |
| 2 | Estructurales: dependen directamente del núcleo | Navegación, Restricción, Ámbito | Un nodo pertenece a una navegación, tiene una restricción y se aplica a un ámbito. |
| 3 | Detalle: cualifican o especializan el nivel 2 | Carpeta, Condición | Dicen cómo se anidan los nodos y cuándo se cumple una restricción. |
| 4 | Apoyo: catálogos, auditoría, configuración | Entrada del registro, Archivo de navegación | Registran lo que cambió y llevan navegaciones entre sitios. |

## Diagramas

![Modelo de dominio](./domain-model.svg)

![Modelo de dominio simplificado](./domain-model-simple.svg)

## Diccionario de entidades

| Entidad | Nivel | Definición | Atributos clave | Atributos omitidos y motivo |
| --- | --- | --- | --- | --- |
| Nodo | 1 | Un elemento de una navegación, añadido por el plugin o un elemento de Moodle que el plugin cambia. | `nodekey`, `title`, `url`, `icon`, `sortorder` | La forma de abrirse y las fechas están en el [modelo de datos](../design/data-model/data-model.svg). |
| Navegación | 2 | Una de las navegaciones de Moodle: la principal, el menú de usuario, la página de preferencias, las de la página principal del sitio, de un curso, de una categoría y de cada tipo de actividad, y la administración del sitio. | `primary`, `usermenu`, `preferences`, `frontpage`, `course`, `category`, `mod_<module>`, `admin` | Es una clase del plugin, no una tabla. |
| Restricción | 2 | Quién ve un nodo: todos, quienes tienen ciertos roles, quienes cumplen las condiciones, o nadie; y si los demás pueden abrir su página. | `visibility`, `roles`, `langs`, `blockaccess`, `hideadmins` | Se guarda en la fila del nodo. |
| Ámbito | 2 | El lugar donde se aplica un cambio: todo el sitio, una categoría, un curso, una actividad o un usuario. Gana el más cercano a la página. | `contextid`, `inherits` | Es el contexto de Moodle. |
| Carpeta | 3 | Un nodo sin URL que agrupa otros: un submenú, una sección de las preferencias, una categoría o una pestaña de la administración del sitio. | `parentkey` de los que contiene | Es un nodo, sin campos propios. |
| Condición | 3 | Una restricción de acceso de Moodle en un nodo: una fecha, un grupo, un agrupamiento, un campo del perfil o una condición de un plugin. | `availability` | Es el árbol de disponibilidad de Moodle, guardado como JSON en el nodo. |
| Entrada del registro | 4 | Una entrada del registro de actividad, escrita cuando un nodo se crea, se cambia o se elimina. | `menu`, `nodekey`, `action`, `userid`, `changes`, `timecreated` | La dirección está en el [modelo de datos](../design/data-model/data-model.svg). |
| Archivo de navegación | 4 | Un archivo YAML que lleva navegaciones, con sus nodos y sus excepciones, entre sitios. | `navigations`, `nodes`, `scope` | No se guarda. El [formato del archivo](page:reference/yaml-format) tiene todos los campos. |

## Reglas de negocio

| ID | Regla | Entidades | Fuente |
| --- | --- | --- | --- |
| RN-001 | Un nodo se muestra a un usuario cuando su visibilidad se lo permite y sus idiomas incluyen el idioma actual del usuario; un padre oculto oculta su submenú. | Nodo, Restricción | `classes/local/node/access.php:237` |
| RN-002 | Una clave de nodo es única dentro de su menú, y solo se permiten letras, números, guiones bajos y guiones. | Nodo | `classes/local/node/validator.php:47` |
| RN-003 | Se rechaza un cambio que dejaría a todos los usuarios sin una página de destino, y la Administración del sitio nunca puede ocultarse ni anidarse. | Nodo | `classes/local/node/validator.php:47` |
| RN-004 | Una URL bloqueada envía al usuario a la primera página de reserva que pueda abrir; si ninguna está permitida, a una página explicativa. Una navegación desactivada no bloquea nada, y una excepción solo bloquea las páginas de su contexto. | Nodo | `classes/local/navigation/access_guard.php:94` |
| RN-005 | Los administradores del sitio, las URL externas, las páginas de la administración, del inicio de sesión y de este plugin, y los registros de una actividad nunca se bloquean. | Nodo | `classes/local/navigation/access_guard.php:199` |
| RN-006 | Todo un archivo de importación se comprueba antes de guardar nada. | Archivo de navegación | `classes/local/io/importer.php:67` |
| RN-007 | Reordenar mantiene a un padre con su submenú, y un elemento de submenú solo se mueve entre sus hermanos. | Nodo, Carpeta | `classes/local/node/manager.php:415` |
| RN-008 | Un elemento de Moodle con campos vacíos conserva los valores de Moodle. | Nodo | `classes/local/node/text.php:37` |
| RN-009 | Un nodo de una navegación secundaria se encuentra cuando una página lo muestra, una sola vez, y desde entonces tiene una fila que se puede cambiar. | Nodo, Navegación | `classes/menu/secondary.php:183` |
| RN-010 | En la administración del sitio cada categoría y cada página, a cualquier profundidad, se puede renombrar, ocultar y ordenar; un enlace del plugin va en una categoría; sus nodos también se ocultan a los administradores de forma predeterminada. | Nodo, Navegación | `classes/menu/admintree.php:265` |
| RN-011 | Un administrador del sitio ve todos los nodos, salvo que el nodo se oculte también a los administradores. | Nodo, Restricción | `classes/local/node/access.php:128` |
| RN-012 | Para cada nodo gana el ámbito más cercano a la página: la actividad, luego el curso, luego las categorías que lo rodean y luego el sitio. | Nodo, Ámbito | `classes/local/node/repository.php:89` |
| RN-013 | Cuando un ámbito mueve un nodo, fija el orden de toda su navegación y nada más: los nodos que no cambia siguen lo que lo rodea. | Nodo, Ámbito | `classes/local/node/inheritance.php:72`, `classes/local/node/manager.php:837` |
| RN-014 | Eliminar un nodo del sitio elimina sus excepciones. | Nodo, Ámbito | `classes/local/node/manager.php:311` |
| RN-015 | Un nodo visible para todos se muestra a todos. Un nodo restringido necesita roles, restricciones de acceso (la restricción de acceso de Moodle) o ambos, y se muestra solo cuando los que tiene permiten verlo al usuario; un nodo de un curso se comprueba en ese curso. Los roles y las restricciones que un nodo visible para todos conserva de antes no se usan. | Nodo, Restricción, Condición | `classes/local/node/access.php:169`, `classes/local/node/availability.php:62`, `classes/local/node/validator.php:47` |
| RN-016 | Las fechas de las restricciones hacen que un nodo esté programado antes de su inicio y finalizado después de su fin; aparece y desaparece por sí solo. | Nodo, Condición | `classes/local/node/availability.php:106` |
| RN-017 | Las excepciones de un curso viajan en la copia de seguridad del curso; un archivo contiene los nodos del sitio y las excepciones que se eligen. | Nodo, Ámbito | `backup/moodle2/backup_local_extendednav_plugin.class.php:48`, `classes/local/io/exporter.php:60` |
| RN-018 | Una categoría, un curso o una actividad cambia sus navegaciones en su propia página, por quien gestiona la navegación del sitio o tiene local/extendednav:managecontext en ese contexto; la administración del sitio solo las enumera. | Nodo, Ámbito | `classes/local/navigation/context_scope.php:330`, `classes/external/node_service.php:56` |
| RN-019 | Cada tipo de actividad tiene su propia navegación: un cambio hecho en ella se aplica a todas las actividades de ese tipo y a ningún otro tipo. | Navegación, Nodo | `classes/menu/activity.php:56`, `classes/local/navigation/injector.php:82` |
| RN-020 | Un elemento de la navegación de un tipo de actividad se enumera en cuanto una actividad de ese tipo lo muestra, en una página o al revisar las actividades. | Navegación, Nodo | `classes/menu/secondary.php:183`, `classes/local/navigation/discovery.php:46` |
| RN-021 | Un elemento que Moodle numera se conoce por la ruta de su URL, de modo que tiene la misma clave en todas las páginas. | Nodo | `classes/menu/secondary.php:66` |
| RN-022 | Los cambios de la navegación única de las actividades de una versión anterior a la 2.0 van a cada tipo que tiene el elemento; un elemento añadido va a todos los tipos; un cambio hecho para una actividad va solo a su tipo. | Navegación, Nodo | `classes/task/split_activity_navigation.php:44` |
| RN-023 | Lo que un usuario organiza en su página se guarda como cambios de su propio contexto, se aplica solo a él y se elimina con el usuario. | Nodo, Ámbito | `classes/local/navigation/preferences_injector.php:114` |
| RN-024 | La opción para organizar la página nunca se oculta. | Nodo | `classes/local/node/access.php:101` |
| RN-025 | Una sección sin opciones que mostrar no se muestra; las opciones que no están en ninguna sección forman una sección propia, Miscelánea, que se ordena como cualquier otra. | Nodo, Carpeta | `classes/local/navigation/preferences_injector.php:114` |
| RN-026 | En su propia página un usuario muestra, oculta, ordena, renombra y mueve opciones; nunca cambia adónde lleva una opción. | Nodo, Ámbito | `classes/local/navigation/context_scope.php:48` |
| RN-027 | Solo se eliminan las entradas del registro de actividad del plugin más antiguas que el tiempo conservado, nunca una entrada del registro de Moodle. | Entrada del registro | `classes/task/clean_activity_log.php:95` |
| RN-028 | La tarea de depuración solo está activa mientras la depuración está activada y tiene un tiempo; guardar cualquiera de los dos ajustes la activa o la desactiva. | Entrada del registro | `classes/task/clean_activity_log.php:59` |
| RN-029 | El registro de actividad se lee de la tabla del plugin, por su índice de la navegación y el tiempo, nunca del registro de Moodle. | Entrada del registro | `classes/local/listing/activity.php:54` |
| RN-030 | Si los cambios de un curso van en una copia de seguridad y vuelven con una restauración lo deciden dos valores predeterminados de Moodle. | Nodo, Ámbito | `settings.php:37` |
| RN-031 | Restaurar en un curso existente conserva lo que el curso ya establece. | Nodo, Ámbito | `backup/moodle2/restore_local_extendednav_plugin.class.php:74` |
| RN-032 | Un servicio web aplica las mismas reglas y las mismas capacidades que la página que hace lo mismo. | Nodo | `classes/external/node_service.php:56` |
| RN-033 | Una importación omite, con un aviso, lo que nombra una categoría, un curso, una actividad o un usuario que el sitio no tiene. | Archivo de navegación, Ámbito | `classes/local/io/importer.php:67` |
| RN-034 | Un nodo sin URL agrupa otros: un submenú, una sección, una categoría o una pestaña; solo un grupo se ofrece como padre de otro nodo. | Nodo, Carpeta | `classes/local/node/validator.php:47`, `classes/form/node_form.php:48` |
| RN-035 | Una búsqueda o un filtro de la lista mira en todos los niveles de las carpetas. | Nodo, Carpeta | `classes/local/listing/nodes.php:92` |
| RN-036 | En una categoría, un curso o una actividad cada tipo de cambio tiene su propia capacidad; un usuario tiene solo las de organizar su propia página. | Ámbito | `classes/local/navigation/context_scope.php:273` |
| RN-037 | Los cambios de antes de que el plugin guardara su propio registro se copian una sola vez desde el registro de Moodle, que solo se lee. | Entrada del registro | `classes/task/copy_activity_log.php:81` |
| RN-038 | Eliminar los datos de un usuario conserva sus entradas del registro de actividad, sin el usuario ni su dirección. | Entrada del registro | `classes/privacy/provider.php:208` |
| RN-039 | Un nodo de un ámbito igual al que hereda no es una excepción y no conserva fila. | Nodo, Ámbito | `classes/local/node/inheritance.php:179`, `classes/local/node/inheritance.php:209` |
| RN-040 | Eliminar una categoría, un curso o una actividad elimina sus excepciones y las de todo lo que contiene; reiniciar un curso las conserva. | Nodo, Ámbito | `classes/observer.php:104`, `classes/local/node/manager.php:863` |
| RN-041 | Mientras la restricción de acceso de Moodle está desactivada, las restricciones de acceso de un nodo dejan pasar a todos, como las de una actividad: un nodo restringido solo por ellas se muestra a todos y su URL no se bloquea, y uno que también tiene roles queda restringido solo por sus roles. Guardar un nodo mientras tanto conserva sus restricciones, que vuelven a aplicarse al activar la restricción de acceso. | Nodo, Condición | `classes/local/node/availability.php:62`, `classes/form/node_form.php:651` |
| RN-042 | Eliminar un rol lo quita de todos los nodos restringidos a él. | Nodo, Restricción | `classes/observer.php:61` |

## Ciclos de vida

![Ciclo de vida de un nodo](./entity-states/entity-states.svg)
