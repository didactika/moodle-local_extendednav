---
id: RQ
status: draft
origin: code
sourceOfTruth: code
---

# Requirements catalogue

## Functional

| ID | Requirement | Priority | Origin | Confirmed by | Use cases |
| --- | --- | --- | --- | --- | --- |
| RF-001 | An administrator can add, change and delete items of the primary navigation and of the user menu, including the items of Moodle. | Must | `classes/local/node/manager.php:122` | Product owner | UC-001, UC-014, UC-015 |
| RF-002 | An administrator can reorder the items, keeping submenus together. | Should | `classes/external/reorder_nodes.php:58` | Product owner | UC-002 |
| RF-003 | An administrator can export items to a YAML file and import them from one, checking the whole file first. | Should | `classes/local/io/importer.php:67` | Product owner | UC-003, UC-017 |
| RF-004 | Each user sees the items that their roles and language allow, in both menus. | Must | `classes/hooks.php:77` | Product owner | UC-004 |
| RF-005 | A page can be blocked for the users who cannot see its item. | Must | `classes/local/navigation/access_guard.php:94` | Product owner | UC-005 |
| RF-006 | The changes to the items are recorded in the activity log, each with the fields it touched and their values before and after. | Could | `classes/local/node/log.php:44` | Product owner | UC-019 |
| RF-007 | An administrator can order, rename, hide and extend the navigation of a course, of the site home, of each kind of activity, of a category and of the site administration. | Must | `classes/local/navigation/injector.php:43` | Product owner | UC-006 |
| RF-008 | A category, a course or an activity can change a navigation for itself, and everything inside it follows. | Should | `classes/local/node/repository.php:89` | Product owner | UC-007, UC-022 |
| RF-009 | A site administrator sees every node unless the node hides it from administrators too. | Must | `classes/local/node/access.php:142` | Product owner | UC-004 |
| RF-010 | The export and the import of nodes include the exceptions of categories and courses. | Should | `classes/local/io/scope.php:115` | Product owner | UC-003 |
| RF-011 | The management page lists, filters (by visibility, origin and kind of restriction), orders and changes nodes without reloading the page. | Must | `amd/src/manage/index.js:83` | Product owner | UC-013 |
| RF-012 | Each kind of activity has a navigation of its own, whose items are found in the activities of the site, also the ones a plugin adds to some activities only. | Must | `classes/menu/activity.php:80`, `classes/local/navigation/discovery.php:46` | Product owner | UC-008 |
| RF-013 | An activity changes its own navigation from its page, and the changes of a course and of its activities travel in their backups. | Should | `classes/local/navigation/context_scope.php:198`, `backup/moodle2/backup_local_extendednav_plugin.class.php:48` | Product owner | UC-007 |
| RF-014 | A node of the site administration without a link is a category of the plugin, which holds links and other categories; at the top it is a tab when it holds a category. | Should | `classes/menu/admintree.php:333` | Product owner | UC-006 |
| RF-015 | A user arranges their own Preferences page, and the site arranges it for everyone, as folders of sections and options. | Should | `classes/local/navigation/preferences_injector.php:114` | Product owner | UC-009 |
| RF-016 | The entries of the activity log can be kept for a time the site sets, and a task that follows that setting deletes the older ones. | Could | `classes/task/clean_activity_log.php:83` | Product owner | UC-010 |
| RF-017 | The defaults of the backups and of the restores decide whether the changes of a course and its activities are included. | Should | `backup/moodle2/backup_local_extendednav_plugin.class.php:48` | Product owner | UC-011, UC-021 |
| RF-018 | Everything the management page does can be done through web services, gathered in one service. | Should | `db/services.php:182` | Product owner | UC-012 |
| RF-019 | In a category, a course or an activity, seeing the navigation and each kind of change have their own capability. | Should | `db/access.php:46`, `classes/local/navigation/context_scope.php:273` | Product owner | UC-007 |
| RF-020 | What a file holds is chosen among navigations, kinds of activity, users, courses and categories, found ten at a time; an import leaves out, with a warning, what the site does not have. | Should | `classes/form/export_form.php:35`, `classes/external/search_export.php:61` | Product owner | UC-017 |
| RF-021 | A node without a URL groups others, as a submenu, a section, a category or a tab, and the lists show it as a folder. | Should | `classes/local/listing/nodes.php:92` | Product owner | UC-013, UC-014 |
| RF-022 | Guided tours explain the Navigation page of a course or an activity, the page where a user arranges their preferences and the form of a node; they are imported when the plugin is installed or upgraded and managed on the tours page of Moodle. | Could | `classes/task/import_tours.php:30` | Product owner | UC-009 |
| RF-023 | Hiding items can also block their URLs, for whoever may restrict them. | Should | `classes/local/node/manager.php:649` | Product owner | UC-016 |
| RF-024 | An administrator can turn a navigation, or the whole plugin, off and on again without losing any change. | Must | `classes/external/change_nodes.php:324` | Product owner | UC-018 |
| RF-025 | An administrator can see which categories, courses and activities change a navigation. | Should | `classes/local/listing/exceptions.php:48` | Product owner | UC-020 |
| RF-026 | The data of a person is exported and deleted with the privacy requests of Moodle. | Must | `classes/privacy/provider.php:125` | Product owner | UC-023, UC-024 |
| RF-027 | The menu settings of Moodle are read when the plugin is installed and each time they change. | Should | `classes/observer.php:39` | Product owner | UC-025 |
| RF-028 | What names a deleted role, category, course, activity or user is deleted with it. | Must | `classes/observer.php:104` | Product owner | UC-026 |

## Non-functional

| ID | Quality attribute | Requirement | Measure | Priority |
| --- | --- | --- | --- | --- |
| RNF-001 | Security | Managing the navigation of the site needs its own capability, which no role has by default; in a category, a course or an activity each kind of change has its own. | 12 capabilities in `db/access.php:31`; `local/extendednav:manage` with 0 roles. | Must |
| RNF-002 | Availability | The plugin never leaves every user without a landing page. | 0 changes saved that block the 4 landing pages for everyone (`tests/local/node/validator_test.php:19`). | Must |
| RNF-003 | Privacy | The plugin declares, exports and deletes how a person arranged their Preferences page and who made each change of the log. | 2 tables declared in `classes/privacy/provider.php:59`. | Must |
| RNF-004 | Integrity | An import changes nothing if any item is not valid. | 0 nodes saved from a file with 1 error (`classes/local/io/importer.php:67`). | Must |
| RNF-005 | Performance | A page whose navigation is not customised reads only the cache of the plugin. No page of a user builds another page. | 0 queries of the plugin with the cache filled (`classes/local/navigation/injector.php:43`). | Must |
| RNF-006 | Performance | No query runs inside a loop on a path that grows with the data, and the lists come in pages, except the one of the nodes, which is ordered whole. | Automatic tests with 1000 nodes or more (`tests/performance_test.php:35`). | Must |
| RNF-007 | Security | The page for a user with no page to go to belongs to that user and needs no capability; a guest is sent to log in. | 1 page, checked in `tests/behat/block_access.feature:2`. | Should |
| RNF-008 | Compatibility | The plugin works on Moodle 4.5 to 5.2. | 4 versions of Moodle in `version.php:32`, tested by `.github/workflows/ci.yml`. | Must |
| RNF-009 | Localization | Every text of the interface is in English, Spanish, French, Italian and Portuguese. | 5 languages with 540 texts each. | Should |

## Business rules

The rules are in the [domain model](../domain/README.md); each use case repeats those it applies.
