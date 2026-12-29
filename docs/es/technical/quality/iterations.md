---
id: ITP
status: draft
origin: code
sourceOfTruth: code
---

# Plan de iteraciones

La primera versión dio forma a los menús. Las siguientes alcanzaron todas las navegaciones de Moodle y cada ámbito del sitio.

| Iteración | Casos de uso | Riesgos | Terminada cuando |
| --- | --- | --- | --- |
| 1.0.0-m503 | createNode, editNode, deleteNodes, reorderNodes, importNodes, exportNodes, showMenus, blockUrl, importMenuSettings, openNodes | R-001, R-002, R-003, R-004 | Publicada el 19-10-2026, para Moodle 5.3. |
| 2.0.0-m503 | showPageNavigation, setScopeException, discoverActivityItems, openActivityLog, openExceptions, backUpChanges, restoreChanges, deleteObsoleteChanges, changeVisibility | R-002, R-003, R-005 | Publicada el 25-11-2026, con todas las navegaciones de Moodle. |
| 2.1.0-m503 | switchNavigation, arrangePreferences, changeNavigations, cleanActivityLog | R-004, R-006 | Publicada el 26-11-2026, con una página que activa y desactiva las navegaciones. |
| 2.2.0-m503 | resetException, exportUserData, deleteUserData, openActivityLog | R-003, R-006 | Publicada el 21-12-2026, con un registro de actividad y un orden propios para cada ámbito. |
