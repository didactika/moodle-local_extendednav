---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Catálogo de requisitos

## Funcionales

| ID | Requisito | Prioridad | Origen | Confirmado por | Casos de uso |
| --- | --- | --- | --- | --- | --- |
| RF-001 | Un administrador puede añadir, cambiar y eliminar elementos de la navegación principal y del menú de usuario, incluidos los elementos de Moodle. | Debe | `classes/local/node/manager.php:122` | Responsable del producto | UC-001, UC-014, UC-015 |
| RF-002 | Un administrador puede reordenar los elementos, manteniendo juntos los submenús. | Debería | `classes/external/reorder_nodes.php:58` | Responsable del producto | UC-002 |
| RF-003 | Un administrador puede exportar elementos a un archivo YAML e importarlos desde uno, comprobando antes todo el archivo. | Debería | `classes/local/io/importer.php:67` | Responsable del producto | UC-003, UC-017 |
| RF-004 | Cada usuario ve los elementos que sus roles e idioma permiten, en ambos menús. | Debe | `classes/hooks.php:77` | Responsable del producto | UC-004 |
| RF-005 | Una página puede bloquearse para los usuarios que no pueden ver su elemento. | Debe | `classes/local/navigation/access_guard.php:94` | Responsable del producto | UC-005 |
| RF-006 | Los cambios de los elementos quedan registrados en el registro de actividad, cada uno con los campos que tocó y sus valores antes y después. | Podría | `classes/local/node/log.php:44` | Responsable del producto | UC-019 |
| RF-007 | Un administrador puede ordenar, renombrar, ocultar y ampliar la navegación de un curso, de la página principal del sitio, de cada tipo de actividad, de una categoría y de la administración del sitio. | Debe | `classes/local/navigation/injector.php:43` | Responsable del producto | UC-006 |
| RF-008 | Una categoría, un curso o una actividad pueden cambiar una navegación para sí mismos, y todo lo que contienen los sigue. | Debería | `classes/local/node/repository.php:89` | Responsable del producto | UC-007, UC-022 |
| RF-009 | Un administrador del sitio ve todos los nodos, salvo que el nodo se oculte también a los administradores. | Debe | `classes/local/node/access.php:142` | Responsable del producto | UC-004 |
| RF-010 | La exportación y la importación de nodos incluyen las excepciones de categorías y cursos. | Debería | `classes/local/io/scope.php:115` | Responsable del producto | UC-003 |
| RF-011 | La página de gestión lista, filtra (por visibilidad, origen y tipo de restricción), ordena y cambia nodos sin recargar la página. | Debe | `amd/src/manage/index.js:83` | Responsable del producto | UC-013 |
| RF-012 | Cada tipo de actividad tiene su propia navegación, cuyos elementos se encuentran en las actividades del sitio, también los que un plugin añade solo a algunas actividades. | Debe | `classes/menu/activity.php:80`, `classes/local/navigation/discovery.php:46` | Responsable del producto | UC-008 |
| RF-013 | Una actividad cambia su propia navegación desde su página, y los cambios de un curso y de sus actividades viajan en sus copias de seguridad. | Debería | `classes/local/navigation/context_scope.php:198`, `backup/moodle2/backup_local_extendednav_plugin.class.php:48` | Responsable del producto | UC-007 |
| RF-014 | Un nodo de la administración del sitio sin enlace es una categoría del plugin, que contiene enlaces y otras categorías; en el nivel superior es una pestaña cuando contiene una categoría. | Debería | `classes/menu/admintree.php:333` | Responsable del producto | UC-006 |
| RF-015 | Un usuario organiza su propia página de preferencias, y el sitio la organiza para todos, como carpetas de secciones y opciones. | Debería | `classes/local/navigation/preferences_injector.php:114` | Responsable del producto | UC-009 |
| RF-016 | Las entradas del registro de actividad se pueden conservar durante un tiempo que el sitio establece, y una tarea que sigue ese ajuste elimina las más antiguas. | Podría | `classes/task/clean_activity_log.php:83` | Responsable del producto | UC-010 |
| RF-017 | Los valores predeterminados de las copias de seguridad y de las restauraciones deciden si se incluyen los cambios de un curso y de sus actividades. | Debería | `backup/moodle2/backup_local_extendednav_plugin.class.php:48` | Responsable del producto | UC-011, UC-021 |
| RF-018 | Todo lo que hace la página de gestión se puede hacer mediante servicios web, reunidos en un solo servicio. | Debería | `db/services.php:182` | Responsable del producto | UC-012 |
| RF-019 | En una categoría, un curso o una actividad, ver la navegación y cada tipo de cambio tienen su propia capacidad. | Debería | `db/access.php:46`, `classes/local/navigation/context_scope.php:273` | Responsable del producto | UC-007 |
| RF-020 | Lo que contiene un archivo se elige entre navegaciones, tipos de actividad, usuarios, cursos y categorías, que se buscan de diez en diez; una importación omite, con un aviso, lo que el sitio no tiene. | Debería | `classes/form/export_form.php:35`, `classes/external/search_export.php:61` | Responsable del producto | UC-017 |
| RF-021 | Un nodo sin URL agrupa otros, como un submenú, una sección, una categoría o una pestaña, y las listas lo muestran como una carpeta. | Debería | `classes/local/listing/nodes.php:92` | Responsable del producto | UC-013, UC-014 |
| RF-022 | Recorridos guiados explican la página Navegación de un curso o una actividad, la página donde un usuario organiza sus preferencias y el formulario de un nodo; se importan al instalar o actualizar el plugin y se gestionan en la página de recorridos de Moodle. | Podría | `classes/task/import_tours.php:30` | Responsable del producto | UC-009 |
| RF-023 | Ocultar elementos puede bloquear también sus URL, para quien pueda restringirlos. | Debería | `classes/local/node/manager.php:649` | Responsable del producto | UC-016 |
| RF-024 | Un administrador puede desactivar una navegación, o todo el plugin, y activarlos de nuevo sin perder ningún cambio. | Debe | `classes/external/change_nodes.php:324` | Responsable del producto | UC-018 |
| RF-025 | Un administrador puede ver qué categorías, cursos y actividades cambian una navegación. | Debería | `classes/local/listing/exceptions.php:48` | Responsable del producto | UC-020 |
| RF-026 | Los datos de una persona se exportan y se eliminan con las solicitudes de privacidad de Moodle. | Debe | `classes/privacy/provider.php:125` | Responsable del producto | UC-023, UC-024 |
| RF-027 | Los ajustes de menú de Moodle se leen al instalar el plugin y cada vez que cambian. | Debería | `classes/observer.php:39` | Responsable del producto | UC-025 |
| RF-028 | Lo que nombra un rol, una categoría, un curso, una actividad o un usuario eliminados se elimina con ellos. | Debe | `classes/observer.php:104` | Responsable del producto | UC-026 |

## No funcionales

| ID | Atributo de calidad | Requisito | Medida | Prioridad |
| --- | --- | --- | --- | --- |
| RNF-001 | Seguridad | Gestionar la navegación del sitio necesita su propia capacidad, que ningún rol tiene de forma predeterminada; en una categoría, un curso o una actividad cada tipo de cambio tiene la suya. | 12 capacidades en `db/access.php:31`; `local/extendednav:manage` con 0 roles. | Debe |
| RNF-002 | Disponibilidad | El plugin nunca deja a todos los usuarios sin una página de destino. | 0 cambios guardados que bloqueen las 4 páginas de destino a todos (`tests/local/node/validator_test.php:19`). | Debe |
| RNF-003 | Privacidad | El plugin declara, exporta y elimina cómo organizó una persona su página de preferencias y quién hizo cada cambio del registro. | 2 tablas declaradas en `classes/privacy/provider.php:59`. | Debe |
| RNF-004 | Integridad | Una importación no cambia nada si algún elemento no es válido. | 0 nodos guardados de un archivo con 1 error (`classes/local/io/importer.php:67`). | Debe |
| RNF-005 | Rendimiento | Una página cuya navegación no está personalizada solo lee la caché del plugin. Ninguna página de un usuario construye otra página. | 0 consultas del plugin con la caché llena (`classes/local/navigation/injector.php:43`). | Debe |
| RNF-006 | Rendimiento | Ninguna consulta se ejecuta dentro de un bucle en un camino que crece con los datos, y las listas llegan por páginas, salvo la de los nodos, que se ordena entera. | Pruebas automáticas con 1000 nodos o más (`tests/performance_test.php:35`). | Debe |
| RNF-007 | Seguridad | La página para un usuario sin ninguna página adonde ir es de ese usuario y no necesita capacidad; un invitado va al inicio de sesión. | 1 página, comprobada en `tests/behat/block_access.feature:2`. | Debería |
| RNF-008 | Compatibilidad | El plugin funciona en Moodle 4.5 a 5.2. | 4 versiones de Moodle en `version.php:32`, probadas por `.github/workflows/ci.yml`. | Debe |
| RNF-009 | Localización | Todos los textos de la interfaz están en inglés, español, francés, italiano y portugués. | 5 idiomas con 540 textos cada uno. | Debería |

## Reglas de negocio

Las reglas están en el [modelo de dominio](../domain/README.md); cada caso de uso repite las que aplica.
