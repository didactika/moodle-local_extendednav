---
id: ACT
status: draft
origin: code
sourceOfTruth: code
---

# Actors

| Actor | Type | Goal | Related use cases |
| --- | --- | --- | --- |
| Administrator | Primary | Who shapes the navigations of the whole site, with `local/extendednav:manage`. | [UC-001](./use-cases/createNode/README.md), [UC-002](./use-cases/reorderNodes/README.md), [UC-003](./use-cases/importNodes/README.md), [UC-008](./use-cases/discoverActivityItems/README.md), [UC-010](./use-cases/cleanActivityLog/README.md), [UC-013](./use-cases/openNodes/README.md), [UC-014](./use-cases/editNode/README.md), [UC-015](./use-cases/deleteNodes/README.md), [UC-016](./use-cases/changeVisibility/README.md), [UC-017](./use-cases/exportNodes/README.md), [UC-018](./use-cases/switchNavigation/README.md), [UC-019](./use-cases/openActivityLog/README.md), [UC-020](./use-cases/openExceptions/README.md) |
| Teacher | Primary | Who changes the navigation of a category, a course or an activity, with `local/extendednav:managecontext` there. | [UC-001](./use-cases/createNode/README.md), [UC-002](./use-cases/reorderNodes/README.md), [UC-003](./use-cases/importNodes/README.md), [UC-007](./use-cases/setScopeException/README.md), [UC-013](./use-cases/openNodes/README.md), [UC-014](./use-cases/editNode/README.md), [UC-016](./use-cases/changeVisibility/README.md), [UC-017](./use-cases/exportNodes/README.md), [UC-022](./use-cases/resetException/README.md) |
| User | Primary | Anyone who opens the site, also without logging in; with an account, arranges their own Preferences page. | [UC-004](./use-cases/showMenus/README.md), [UC-005](./use-cases/blockUrl/README.md), [UC-006](./use-cases/showPageNavigation/README.md), [UC-009](./use-cases/arrangePreferences/README.md), [UC-022](./use-cases/resetException/README.md) |
| Integration | External | Another system that reads and changes the navigations with the token of a user. | [UC-012](./use-cases/changeNavigations/README.md) |
| System | System | Moodle, which announces what happens on the site and asks for the backups and the data of people. | [UC-011](./use-cases/backUpChanges/README.md), [UC-021](./use-cases/restoreChanges/README.md), [UC-023](./use-cases/exportUserData/README.md), [UC-024](./use-cases/deleteUserData/README.md), [UC-025](./use-cases/importMenuSettings/README.md), [UC-026](./use-cases/deleteObsoleteChanges/README.md) |
| Scheduler | System | The cron of Moodle, which starts the tasks of the plugin. | [UC-008](./use-cases/discoverActivityItems/README.md), [UC-010](./use-cases/cleanActivityLog/README.md) |
