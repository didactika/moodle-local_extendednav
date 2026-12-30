---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actores

| Actor | Tipo | Objetivo | Casos de uso relacionados |
| --- | --- | --- | --- |
| Administrador | Primario | Quien da forma a las navegaciones de todo el sitio, con `local/extendednav:manage`. | [UC-001](./use-cases/createNode/README.md), [UC-002](./use-cases/reorderNodes/README.md), [UC-003](./use-cases/importNodes/README.md), [UC-008](./use-cases/discoverActivityItems/README.md), [UC-010](./use-cases/cleanActivityLog/README.md), [UC-013](./use-cases/openNodes/README.md), [UC-014](./use-cases/editNode/README.md), [UC-015](./use-cases/deleteNodes/README.md), [UC-016](./use-cases/changeVisibility/README.md), [UC-017](./use-cases/exportNodes/README.md), [UC-018](./use-cases/switchNavigation/README.md), [UC-019](./use-cases/openActivityLog/README.md), [UC-020](./use-cases/openExceptions/README.md) |
| Docente | Primario | Quien cambia la navegación de una categoría, un curso o una actividad, con `local/extendednav:managecontext` en ella. | [UC-001](./use-cases/createNode/README.md), [UC-002](./use-cases/reorderNodes/README.md), [UC-003](./use-cases/importNodes/README.md), [UC-007](./use-cases/setScopeException/README.md), [UC-013](./use-cases/openNodes/README.md), [UC-014](./use-cases/editNode/README.md), [UC-016](./use-cases/changeVisibility/README.md), [UC-017](./use-cases/exportNodes/README.md), [UC-022](./use-cases/resetException/README.md) |
| Usuario | Primario | Cualquiera que abre el sitio, también sin iniciar sesión; con una cuenta, organiza su propia página de preferencias. | [UC-004](./use-cases/showMenus/README.md), [UC-005](./use-cases/blockUrl/README.md), [UC-006](./use-cases/showPageNavigation/README.md), [UC-009](./use-cases/arrangePreferences/README.md), [UC-022](./use-cases/resetException/README.md) |
| Integración | Externo | Otro sistema que lee y cambia las navegaciones con el token de un usuario. | [UC-012](./use-cases/changeNavigations/README.md) |
| Sistema | Sistema | Moodle, que anuncia lo que ocurre en el sitio y pide las copias de seguridad y los datos de las personas. | [UC-011](./use-cases/backUpChanges/README.md), [UC-021](./use-cases/restoreChanges/README.md), [UC-023](./use-cases/exportUserData/README.md), [UC-024](./use-cases/deleteUserData/README.md), [UC-025](./use-cases/importMenuSettings/README.md), [UC-026](./use-cases/deleteObsoleteChanges/README.md) |
| Planificador | Sistema | El cron de Moodle, que inicia las tareas del plugin. | [UC-008](./use-cases/discoverActivityItems/README.md), [UC-010](./use-cases/cleanActivityLog/README.md) |
