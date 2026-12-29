---
id: ITP
status: draft
origin: code
sourceOfTruth: code
---

# Iteration plan

The first release shaped the menus. The next ones reached every navigation of Moodle, and each scope inside the site.

| Iteration | Use cases | Risks | Done when |
| --- | --- | --- | --- |
| 1.0.0-m503 | createNode, editNode, deleteNodes, reorderNodes, importNodes, exportNodes, showMenus, blockUrl, importMenuSettings, openNodes | R-001, R-002, R-003, R-004 | Released on 2026-10-19, for Moodle 5.3. |
| 2.0.0-m503 | showPageNavigation, setScopeException, discoverActivityItems, openActivityLog, openExceptions, backUpChanges, restoreChanges, deleteObsoleteChanges, changeVisibility | R-002, R-003, R-005 | Released on 2026-11-25, with every navigation of Moodle. |
| 2.1.0-m503 | switchNavigation, arrangePreferences, changeNavigations, cleanActivityLog | R-004, R-006 | Released on 2026-11-26, with a page that turns the navigations on and off. |
| 2.2.0-m503 | resetException, exportUserData, deleteUserData, openActivityLog | R-003, R-006 | Released on 2026-12-21, with an activity log and an order of its own for each scope. |
