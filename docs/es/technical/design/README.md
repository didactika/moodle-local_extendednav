---
id: DES
status: draft
origin: code
sourceOfTruth: code
---

# Diseño

## Arquitectura

Navegación ampliada es un plugin local de Moodle con tres capas:

- **Puntos de entrada**: diez páginas, diecinueve servicios web, los hooks y las funciones que llama Moodle, los observadores de eventos, dos tareas programadas y las clases de copia, restauración y privacidad.
- **Servicios**: `menu` tiene una clase por navegación, `local\node` cambia los nodos y conoce sus reglas, `local\navigation` da forma a las páginas y las controla, `local\listing` prepara las listas y `local\io` escribe y lee los archivos.
- **Persistencia**: dos tablas, los ajustes del plugin y dos cachés (`db/caches.php:28`).

Las pantallas son componentes de React en `js/esm/src`. `screen` les da sus textos y sus primeros datos (`classes/output/screen.php:33`), y para lo demás llaman a los servicios web.

## Cómo se elige un nodo para una página

1. Las filas del sitio se leen de la caché.
2. Cada ámbito que rodea la página, del más lejano al más cercano, las cambia: qué es el nodo, su puesto o ambos (`classes/local/node/repository.php:89`).
3. La navegación se ordena, y cada nodo se muestra o no a la persona (`classes/local/node/access.php:237`).

## Cómo se bloquea una página

1. Nada se bloquea a un administrador del sitio, ni en las páginas que nunca se bloquean (`classes/local/navigation/access_guard.php:199`).
2. La dirección se compara con las de los nodos que bloquean, en las navegaciones activadas.
3. Si un nodo la bloquea y la persona no ve ese nodo, va a la primera página de destino que puede abrir: Área personal, Página principal del sitio, Mis cursos o la página de inicio predeterminada.
4. Sin ninguna, ve una página que lo explica (`restricted.php:32`).

## Clases de diseño

![Paquetes](./class-diagram.svg)

### Nodos y ámbitos

![Nodos y ámbitos](./class-diagram-nodes.svg)

### Navegaciones y páginas

![Navegaciones y páginas](./class-diagram-display.svg)

### Archivos, listas y registro

![Archivos, listas y registro](./class-diagram-exchange.svg)

## Componentes

![Componentes](./components/components.svg)

## Modelo de datos

![Modelo de datos](./data-model/data-model.svg)

## Despliegue

![Despliegue](./deployment/deployment.svg)

## Configuración del proyecto

[Lenguajes, framework, pruebas y ajustes](./project-configuration.md)

## Realizaciones de casos de uso

| ID | Caso de uso | Secuencia |
| --- | --- | --- |
| UC-001 | [Añadir un elemento](./use-cases/createNode/README.md) | [secuencia](./use-cases/createNode/sequence.svg) |
| UC-002 | [Ordenar los elementos](./use-cases/reorderNodes/README.md) | [secuencia](./use-cases/reorderNodes/sequence.svg) |
| UC-003 | [Importar navegaciones de un archivo](./use-cases/importNodes/README.md) | [secuencia](./use-cases/importNodes/sequence.svg) |
| UC-004 | [Ver los menús del sitio](./use-cases/showMenus/README.md) | [secuencia](./use-cases/showMenus/sequence.svg) |
| UC-005 | [Abrir una página cuyo elemento está oculto](./use-cases/blockUrl/README.md) | [secuencia](./use-cases/blockUrl/sequence.svg) |
| UC-006 | [Ver la navegación de una página](./use-cases/showPageNavigation/README.md) | [secuencia](./use-cases/showPageNavigation/sequence.svg) |
| UC-007 | [Cambiar la navegación de una categoría, un curso o una actividad](./use-cases/setScopeException/README.md) | [secuencia](./use-cases/setScopeException/sequence.svg) |
| UC-008 | [Buscar los elementos de un tipo de actividad](./use-cases/discoverActivityItems/README.md) | [secuencia](./use-cases/discoverActivityItems/sequence.svg) |
| UC-009 | [Organizar mi página de preferencias](./use-cases/arrangePreferences/README.md) | [secuencia](./use-cases/arrangePreferences/sequence.svg) |
| UC-010 | [Depurar el registro de actividad](./use-cases/cleanActivityLog/README.md) | [secuencia](./use-cases/cleanActivityLog/sequence.svg) |
| UC-011 | [Copiar los cambios de un curso](./use-cases/backUpChanges/README.md) | [secuencia](./use-cases/backUpChanges/sequence.svg) |
| UC-012 | [Cambiar las navegaciones desde otro sistema](./use-cases/changeNavigations/README.md) | [secuencia](./use-cases/changeNavigations/sequence.svg) |
| UC-013 | [Ver los elementos de una navegación](./use-cases/openNodes/README.md) | [secuencia](./use-cases/openNodes/sequence.svg) |
| UC-014 | [Cambiar un elemento](./use-cases/editNode/README.md) | [secuencia](./use-cases/editNode/sequence.svg) |
| UC-015 | [Eliminar elementos](./use-cases/deleteNodes/README.md) | [secuencia](./use-cases/deleteNodes/sequence.svg) |
| UC-016 | [Mostrar u ocultar elementos](./use-cases/changeVisibility/README.md) | [secuencia](./use-cases/changeVisibility/sequence.svg) |
| UC-017 | [Exportar navegaciones a un archivo](./use-cases/exportNodes/README.md) | [secuencia](./use-cases/exportNodes/sequence.svg) |
| UC-018 | [Activar o desactivar una navegación o el plugin](./use-cases/switchNavigation/README.md) | [secuencia](./use-cases/switchNavigation/sequence.svg) |
| UC-019 | [Ver quién cambió una navegación](./use-cases/openActivityLog/README.md) | [secuencia](./use-cases/openActivityLog/sequence.svg) |
| UC-020 | [Ver todas las excepciones del sitio](./use-cases/openExceptions/README.md) | [secuencia](./use-cases/openExceptions/sequence.svg) |
| UC-021 | [Restaurar los cambios de un curso](./use-cases/restoreChanges/README.md) | [secuencia](./use-cases/restoreChanges/sequence.svg) |
| UC-022 | [Devolver un elemento a lo que establece el sitio](./use-cases/resetException/README.md) | [secuencia](./use-cases/resetException/sequence.svg) |
| UC-023 | [Exportar los datos de una persona](./use-cases/exportUserData/README.md) | [secuencia](./use-cases/exportUserData/sequence.svg) |
| UC-024 | [Eliminar los datos de personas](./use-cases/deleteUserData/README.md) | [secuencia](./use-cases/deleteUserData/sequence.svg) |
| UC-025 | [Seguir los ajustes de menú de Moodle](./use-cases/importMenuSettings/README.md) | [secuencia](./use-cases/importMenuSettings/sequence.svg) |
| UC-026 | [Olvidar lo que ya no existe](./use-cases/deleteObsoleteChanges/README.md) | [secuencia](./use-cases/deleteObsoleteChanges/sequence.svg) |
