---
id: REQ
status: draft
origin: code
sourceOfTruth: code
---

# Requisitos

## Índice

- [Visión](./vision.md)
- [Actores](./actors.md)
- [Catálogo de requisitos](./requirements.md)

## Casos de uso

<!-- use-cases:start -->

26 casos de uso, 6 actores.

| ID | Caso de uso | Actor | Paquete | Requisito | Análisis | Diseño | Implementación | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | [Añadir un elemento](./use-cases/createNode/README.md) | [Administrador](./context-administrator.svg), [Docente](./context-teacher.svg) | Navegación | RF-001 | [ficha](../analysis/use-cases/createNode/README.md) | [ficha](../design/use-cases/createNode/README.md) | [ficha](../implementation/use-cases/createNode/README.md) | borrador |
| UC-002 | [Ordenar los elementos](./use-cases/reorderNodes/README.md) | [Administrador](./context-administrator.svg), [Docente](./context-teacher.svg) | Navegación | RF-002 | [ficha](../analysis/use-cases/reorderNodes/README.md) | [ficha](../design/use-cases/reorderNodes/README.md) | [ficha](../implementation/use-cases/reorderNodes/README.md) | borrador |
| UC-003 | [Importar navegaciones de un archivo](./use-cases/importNodes/README.md) | [Administrador](./context-administrator.svg), [Docente](./context-teacher.svg) | Intercambio | RF-003, RF-010 | [ficha](../analysis/use-cases/importNodes/README.md) | [ficha](../design/use-cases/importNodes/README.md) | [ficha](../implementation/use-cases/importNodes/README.md) | borrador |
| UC-004 | [Ver los menús del sitio](./use-cases/showMenus/README.md) | [Usuario](./context-user.svg) | Presentación | RF-004, RF-009 | [ficha](../analysis/use-cases/showMenus/README.md) | [ficha](../design/use-cases/showMenus/README.md) | [ficha](../implementation/use-cases/showMenus/README.md) | borrador |
| UC-005 | [Abrir una página cuyo elemento está oculto](./use-cases/blockUrl/README.md) | [Usuario](./context-user.svg) | Presentación | RF-005 | [ficha](../analysis/use-cases/blockUrl/README.md) | [ficha](../design/use-cases/blockUrl/README.md) | [ficha](../implementation/use-cases/blockUrl/README.md) | borrador |
| UC-006 | [Ver la navegación de una página](./use-cases/showPageNavigation/README.md) | [Usuario](./context-user.svg) | Presentación | RF-007, RF-014 | [ficha](../analysis/use-cases/showPageNavigation/README.md) | [ficha](../design/use-cases/showPageNavigation/README.md) | [ficha](../implementation/use-cases/showPageNavigation/README.md) | borrador |
| UC-007 | [Cambiar la navegación de una categoría, un curso o una actividad](./use-cases/setScopeException/README.md) | [Docente](./context-teacher.svg) | Excepciones | RF-008, RF-013, RF-019 | [ficha](../analysis/use-cases/setScopeException/README.md) | [ficha](../design/use-cases/setScopeException/README.md) | [ficha](../implementation/use-cases/setScopeException/README.md) | borrador |
| UC-008 | [Buscar los elementos de un tipo de actividad](./use-cases/discoverActivityItems/README.md) | [Administrador](./context-administrator.svg), [Planificador](./context-scheduler.svg) | Navegación | RF-012 | [ficha](../analysis/use-cases/discoverActivityItems/README.md) | [ficha](../design/use-cases/discoverActivityItems/README.md) | [ficha](../implementation/use-cases/discoverActivityItems/README.md) | borrador |
| UC-009 | [Organizar mi página de preferencias](./use-cases/arrangePreferences/README.md) | [Usuario](./context-user.svg) | Preferencias | RF-015, RF-022 | [ficha](../analysis/use-cases/arrangePreferences/README.md) | [ficha](../design/use-cases/arrangePreferences/README.md) | [ficha](../implementation/use-cases/arrangePreferences/README.md) | borrador |
| UC-010 | [Depurar el registro de actividad](./use-cases/cleanActivityLog/README.md) | [Administrador](./context-administrator.svg), [Planificador](./context-scheduler.svg) | Registro | RF-016 | [ficha](../analysis/use-cases/cleanActivityLog/README.md) | [ficha](../design/use-cases/cleanActivityLog/README.md) | [ficha](../implementation/use-cases/cleanActivityLog/README.md) | borrador |
| UC-011 | [Copiar los cambios de un curso](./use-cases/backUpChanges/README.md) | [Sistema](./context-system.svg) | Excepciones | RF-017 | [ficha](../analysis/use-cases/backUpChanges/README.md) | [ficha](../design/use-cases/backUpChanges/README.md) | [ficha](../implementation/use-cases/backUpChanges/README.md) | borrador |
| UC-012 | [Cambiar las navegaciones desde otro sistema](./use-cases/changeNavigations/README.md) | [Integración](./context-integration.svg) | Integración | RF-018 | [ficha](../analysis/use-cases/changeNavigations/README.md) | [ficha](../design/use-cases/changeNavigations/README.md) | [ficha](../implementation/use-cases/changeNavigations/README.md) | borrador |
| UC-013 | [Ver los elementos de una navegación](./use-cases/openNodes/README.md) | [Administrador](./context-administrator.svg), [Docente](./context-teacher.svg) | Navegación | RF-011, RF-021 | [ficha](../analysis/use-cases/openNodes/README.md) | [ficha](../design/use-cases/openNodes/README.md) | [ficha](../implementation/use-cases/openNodes/README.md) | borrador |
| UC-014 | [Cambiar un elemento](./use-cases/editNode/README.md) | [Administrador](./context-administrator.svg), [Docente](./context-teacher.svg) | Navegación | RF-001, RF-021 | [ficha](../analysis/use-cases/editNode/README.md) | [ficha](../design/use-cases/editNode/README.md) | [ficha](../implementation/use-cases/editNode/README.md) | borrador |
| UC-015 | [Eliminar elementos](./use-cases/deleteNodes/README.md) | [Administrador](./context-administrator.svg) | Navegación | RF-001 | [ficha](../analysis/use-cases/deleteNodes/README.md) | [ficha](../design/use-cases/deleteNodes/README.md) | [ficha](../implementation/use-cases/deleteNodes/README.md) | borrador |
| UC-016 | [Mostrar u ocultar elementos](./use-cases/changeVisibility/README.md) | [Administrador](./context-administrator.svg), [Docente](./context-teacher.svg) | Navegación | RF-023 | [ficha](../analysis/use-cases/changeVisibility/README.md) | [ficha](../design/use-cases/changeVisibility/README.md) | [ficha](../implementation/use-cases/changeVisibility/README.md) | borrador |
| UC-017 | [Exportar navegaciones a un archivo](./use-cases/exportNodes/README.md) | [Administrador](./context-administrator.svg), [Docente](./context-teacher.svg) | Intercambio | RF-003, RF-020 | [ficha](../analysis/use-cases/exportNodes/README.md) | [ficha](../design/use-cases/exportNodes/README.md) | [ficha](../implementation/use-cases/exportNodes/README.md) | borrador |
| UC-018 | [Activar o desactivar una navegación o el plugin](./use-cases/switchNavigation/README.md) | [Administrador](./context-administrator.svg) | Navegación | RF-024 | [ficha](../analysis/use-cases/switchNavigation/README.md) | [ficha](../design/use-cases/switchNavigation/README.md) | [ficha](../implementation/use-cases/switchNavigation/README.md) | borrador |
| UC-019 | [Ver quién cambió una navegación](./use-cases/openActivityLog/README.md) | [Administrador](./context-administrator.svg) | Registro | RF-006 | [ficha](../analysis/use-cases/openActivityLog/README.md) | [ficha](../design/use-cases/openActivityLog/README.md) | [ficha](../implementation/use-cases/openActivityLog/README.md) | borrador |
| UC-020 | [Ver todas las excepciones del sitio](./use-cases/openExceptions/README.md) | [Administrador](./context-administrator.svg) | Excepciones | RF-025 | [ficha](../analysis/use-cases/openExceptions/README.md) | [ficha](../design/use-cases/openExceptions/README.md) | [ficha](../implementation/use-cases/openExceptions/README.md) | borrador |
| UC-021 | [Restaurar los cambios de un curso](./use-cases/restoreChanges/README.md) | [Sistema](./context-system.svg) | Excepciones | RF-017 | [ficha](../analysis/use-cases/restoreChanges/README.md) | [ficha](../design/use-cases/restoreChanges/README.md) | [ficha](../implementation/use-cases/restoreChanges/README.md) | borrador |
| UC-022 | [Devolver un elemento a lo que establece el sitio](./use-cases/resetException/README.md) | [Docente](./context-teacher.svg), [Usuario](./context-user.svg) | Excepciones | RF-008 | [ficha](../analysis/use-cases/resetException/README.md) | [ficha](../design/use-cases/resetException/README.md) | [ficha](../implementation/use-cases/resetException/README.md) | borrador |
| UC-023 | [Exportar los datos de una persona](./use-cases/exportUserData/README.md) | [Sistema](./context-system.svg) | Privacidad | RF-026 | [ficha](../analysis/use-cases/exportUserData/README.md) | [ficha](../design/use-cases/exportUserData/README.md) | [ficha](../implementation/use-cases/exportUserData/README.md) | borrador |
| UC-024 | [Eliminar los datos de personas](./use-cases/deleteUserData/README.md) | [Sistema](./context-system.svg) | Privacidad | RF-026 | [ficha](../analysis/use-cases/deleteUserData/README.md) | [ficha](../design/use-cases/deleteUserData/README.md) | [ficha](../implementation/use-cases/deleteUserData/README.md) | borrador |
| UC-025 | [Seguir los ajustes de menú de Moodle](./use-cases/importMenuSettings/README.md) | [Sistema](./context-system.svg) | Intercambio | RF-027 | [ficha](../analysis/use-cases/importMenuSettings/README.md) | [ficha](../design/use-cases/importMenuSettings/README.md) | [ficha](../implementation/use-cases/importMenuSettings/README.md) | borrador |
| UC-026 | [Olvidar lo que ya no existe](./use-cases/deleteObsoleteChanges/README.md) | [Sistema](./context-system.svg) | Excepciones | RF-028 | [ficha](../analysis/use-cases/deleteObsoleteChanges/README.md) | [ficha](../design/use-cases/deleteObsoleteChanges/README.md) | [ficha](../implementation/use-cases/deleteObsoleteChanges/README.md) | borrador |

### Diagrama de casos de uso

![Casos de uso](./use-case-overview.svg)

### Por actor

#### Administrador

![Administrador](./use-cases-administrator.svg)

#### Integración

![Integración](./use-cases-integration.svg)

#### Planificador

![Planificador](./use-cases-scheduler.svg)

#### Sistema

![Sistema](./use-cases-system.svg)

#### Docente

![Docente](./use-cases-teacher.svg)

#### Usuario

![Usuario](./use-cases-user.svg)

### Por paquete

#### Navegación

![Navegación](./use-cases-package_navigation.svg)

#### Intercambio

![Intercambio](./use-cases-package_exchange.svg)

#### Presentación

![Presentación](./use-cases-package_display.svg)

#### Excepciones

![Excepciones](./use-cases-package_exceptions.svg)

#### Preferencias

![Preferencias](./use-cases-package_preferences.svg)

#### Registro

![Registro](./use-cases-package_log.svg)

#### Integración

![Integración](./use-cases-package_integration.svg)

#### Privacidad

![Privacidad](./use-cases-package_privacy.svg)

<!-- use-cases:end -->

## Convenciones

- El diagrama de contexto de un actor muestra las situaciones en que puede estar; cada flecha es un caso de uso.
- La especificación de un caso de uso es una conversación entre el actor y el sistema: la línea gruesa es el flujo principal, la discontinua una alternativa y la punteada el abandono. Los códigos `A1`, `A2`... son los de sus flujos alternativos.
