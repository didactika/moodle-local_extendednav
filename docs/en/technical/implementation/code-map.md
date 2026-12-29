---
id: MAP
status: draft
origin: code
sourceOfTruth: code
---

# Code map

| Model element | Kind | Code location | Verified |
| --- | --- | --- | --- |
| Node | entity | `classes/local/node/repository.php:29` | yes |
| Navigation | entity | `classes/menu/base.php:30` | yes |
| Restriction | entity | `classes/local/node/access.php:31` | yes |
| Scope | entity | `classes/local/navigation/context_scope.php:36` | yes |
| Folder | entity | `classes/local/node/manager.php:487` | yes |
| Condition | entity | `classes/local/node/availability.php:31` | yes |
| ActivityRecord | entity | `classes/local/node/log.php:32` | yes |
| NavigationFile | entity | `classes/yaml.php:31` | yes |
| NodeController | class | `classes/local/node/manager.php:37` | yes |
| NavigationController | class | `classes/menu_manager.php:35` | yes |
| RestrictionController | class | `classes/local/navigation/access_guard.php:40` | yes |
| ScopeController | class | `classes/local/node/inheritance.php:30` | yes |
| ActivityRecordController | class | `classes/local/listing/activity.php:31` | yes |
| NavigationFileController | class | `classes/local/io/importer.php:37` | yes |
| Rules of a node | class | `classes/local/node/validator.php:30` | yes |
| Exceptions of a page | method | `classes/local/node/repository.php:89` | yes |
| Navigation of a page | class | `classes/local/navigation/injector.php:39` | yes |
| Preferences page | class | `classes/local/navigation/preferences_injector.php:41` | yes |
| Hooks of Moodle | class | `classes/hooks.php:35` | yes |
| Events | declaration | `db/events.php:28` | yes |
| Capabilities | declaration | `db/access.php:28` | yes |
| Screens in React | class | `classes/output/screen.php:33` | yes |
