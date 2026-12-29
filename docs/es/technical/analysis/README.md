---
id: ANA
status: draft
origin: code
sourceOfTruth: code
---

# Análisis

## Clases de análisis

Cada caso de uso tiene una frontera. Cada concepto principal tiene un control, que es el único que lo cambia. Una frontera habla con controles, nunca con los conceptos.

![Clases de análisis](./class-diagram.svg)

### Navegación

![Clases de análisis de Navegación](./class-diagram-navigation.svg)

### Intercambio

![Clases de análisis de Intercambio](./class-diagram-exchange.svg)

### Presentación

![Clases de análisis de Presentación](./class-diagram-display.svg)

### Excepciones

![Clases de análisis de Excepciones](./class-diagram-exceptions.svg)

### Preferencias

![Clases de análisis de Preferencias](./class-diagram-preferences.svg)

### Registro

![Clases de análisis de Registro](./class-diagram-log.svg)

### Integración

![Clases de análisis de Integración](./class-diagram-integration.svg)

### Privacidad

![Clases de análisis de Privacidad](./class-diagram-privacy.svg)

## Realizaciones de casos de uso

| ID | Caso de uso | Colaboración |
| --- | --- | --- |
| UC-001 | [Añadir un elemento](./use-cases/createNode/README.md) | [colaboración](./use-cases/createNode/collaboration.svg) |
| UC-002 | [Ordenar los elementos](./use-cases/reorderNodes/README.md) | [colaboración](./use-cases/reorderNodes/collaboration.svg) |
| UC-003 | [Importar navegaciones de un archivo](./use-cases/importNodes/README.md) | [colaboración](./use-cases/importNodes/collaboration.svg) |
| UC-004 | [Ver los menús del sitio](./use-cases/showMenus/README.md) | [colaboración](./use-cases/showMenus/collaboration.svg) |
| UC-005 | [Abrir una página cuyo elemento está oculto](./use-cases/blockUrl/README.md) | [colaboración](./use-cases/blockUrl/collaboration.svg) |
| UC-006 | [Ver la navegación de una página](./use-cases/showPageNavigation/README.md) | [colaboración](./use-cases/showPageNavigation/collaboration.svg) |
| UC-007 | [Cambiar la navegación de una categoría, un curso o una actividad](./use-cases/setScopeException/README.md) | [colaboración](./use-cases/setScopeException/collaboration.svg) |
| UC-008 | [Buscar los elementos de un tipo de actividad](./use-cases/discoverActivityItems/README.md) | [colaboración](./use-cases/discoverActivityItems/collaboration.svg) |
| UC-009 | [Organizar mi página de preferencias](./use-cases/arrangePreferences/README.md) | [colaboración](./use-cases/arrangePreferences/collaboration.svg) |
| UC-010 | [Depurar el registro de actividad](./use-cases/cleanActivityLog/README.md) | [colaboración](./use-cases/cleanActivityLog/collaboration.svg) |
| UC-011 | [Copiar los cambios de un curso](./use-cases/backUpChanges/README.md) | [colaboración](./use-cases/backUpChanges/collaboration.svg) |
| UC-012 | [Cambiar las navegaciones desde otro sistema](./use-cases/changeNavigations/README.md) | [colaboración](./use-cases/changeNavigations/collaboration.svg) |
| UC-013 | [Ver los elementos de una navegación](./use-cases/openNodes/README.md) | [colaboración](./use-cases/openNodes/collaboration.svg) |
| UC-014 | [Cambiar un elemento](./use-cases/editNode/README.md) | [colaboración](./use-cases/editNode/collaboration.svg) |
| UC-015 | [Eliminar elementos](./use-cases/deleteNodes/README.md) | [colaboración](./use-cases/deleteNodes/collaboration.svg) |
| UC-016 | [Mostrar u ocultar elementos](./use-cases/changeVisibility/README.md) | [colaboración](./use-cases/changeVisibility/collaboration.svg) |
| UC-017 | [Exportar navegaciones a un archivo](./use-cases/exportNodes/README.md) | [colaboración](./use-cases/exportNodes/collaboration.svg) |
| UC-018 | [Activar o desactivar una navegación o el plugin](./use-cases/switchNavigation/README.md) | [colaboración](./use-cases/switchNavigation/collaboration.svg) |
| UC-019 | [Ver quién cambió una navegación](./use-cases/openActivityLog/README.md) | [colaboración](./use-cases/openActivityLog/collaboration.svg) |
| UC-020 | [Ver todas las excepciones del sitio](./use-cases/openExceptions/README.md) | [colaboración](./use-cases/openExceptions/collaboration.svg) |
| UC-021 | [Restaurar los cambios de un curso](./use-cases/restoreChanges/README.md) | [colaboración](./use-cases/restoreChanges/collaboration.svg) |
| UC-022 | [Devolver un elemento a lo que establece el sitio](./use-cases/resetException/README.md) | [colaboración](./use-cases/resetException/collaboration.svg) |
| UC-023 | [Exportar los datos de una persona](./use-cases/exportUserData/README.md) | [colaboración](./use-cases/exportUserData/collaboration.svg) |
| UC-024 | [Eliminar los datos de personas](./use-cases/deleteUserData/README.md) | [colaboración](./use-cases/deleteUserData/collaboration.svg) |
| UC-025 | [Seguir los ajustes de menú de Moodle](./use-cases/importMenuSettings/README.md) | [colaboración](./use-cases/importMenuSettings/collaboration.svg) |
| UC-026 | [Olvidar lo que ya no existe](./use-cases/deleteObsoleteChanges/README.md) | [colaboración](./use-cases/deleteObsoleteChanges/collaboration.svg) |
