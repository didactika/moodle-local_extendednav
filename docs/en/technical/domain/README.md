---
id: DOM
status: draft
origin: code
sourceOfTruth: code
---

# Domain model

## Purpose

The menus of Moodle are the same for everyone and only partly configurable. Extended navigation lets a site shape every navigation and decide, item by item, who sees it and who may open its page. This model names the concepts behind that. The words are in the [glossary](./glossary.md).

## Hierarchy of entities

The vertical position of an entity expresses its importance to the project objective. It is not UML inheritance or composition.

| Level | Meaning | Entities | Why they are here |
| --- | --- | --- | --- |
| 1 | Core: the project cannot exist without them | Node | The plugin exists to describe an item of a navigation and its rules. |
| 2 | Structural: depend directly on the core | Navigation, Restriction, Scope | A node belongs to a navigation, has a restriction and applies to a scope. |
| 3 | Detail: qualify or specialize level 2 | Folder, Condition | They say how nodes nest and when a restriction is met. |
| 4 | Support: catalogues, audit, configuration | ActivityRecord, NavigationFile | They record what changed and carry navigations between sites. |

## Diagrams

![Domain model](./domain-model.svg)

![Simplified domain model](./domain-model-simple.svg)

## Entity dictionary

| Entity | Level | Definition | Key attributes | Omitted attributes and why |
| --- | --- | --- | --- | --- |
| Node | 1 | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. | `nodekey`, `title`, `url`, `icon`, `sortorder` | The way it opens and the dates are in the [data model](../design/data-model/data-model.svg). |
| Navigation | 2 | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. | `primary`, `usermenu`, `preferences`, `frontpage`, `course`, `category`, `mod_<module>`, `admin` | It is a class of the plugin, not a table. |
| Restriction | 2 | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. | `visibility`, `roles`, `langs`, `blockaccess`, `hideadmins` | It is saved in the row of the node. |
| Scope | 2 | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. | `contextid`, `inherits` | It is the context of Moodle. |
| Folder | 3 | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. | `parentkey` of its children | It is a node, with no fields of its own. |
| Condition | 3 | An access restriction of Moodle on a node: a date, a group, a grouping, a profile field or a condition of a plugin. | `availability` | It is the availability tree of Moodle, saved as JSON in the node. |
| ActivityRecord | 4 | An entry of the activity log, written when a node is created, changed or deleted. | `menu`, `nodekey`, `action`, `userid`, `changes`, `timecreated` | The address is in the [data model](../design/data-model/data-model.svg). |
| NavigationFile | 4 | A YAML file that carries navigations, with their nodes and their exceptions, between sites. | `navigations`, `nodes`, `scope` | It is not stored. The [format of the file](page:reference/yaml-format) has every field. |

## Business rules

| ID | Rule | Entities | Source |
| --- | --- | --- | --- |
| RN-001 | A node is shown to a user when its visibility allows them and its languages include their current language; a hidden parent hides its submenu. | Node, Restriction | `classes/local/node/access.php:237` |
| RN-002 | A node key is unique within its menu, and only letters, numbers, underscores and hyphens are allowed. | Node | `classes/local/node/validator.php:47` |
| RN-003 | A change that would leave every user without a landing page is refused, and Site administration can never be hidden or nested. | Node | `classes/local/node/validator.php:47` |
| RN-004 | A blocked URL sends the user to the first fallback page they may open; when none is allowed, to an explanation page. A navigation that is off blocks nothing, and an exception blocks only the pages inside its context. | Node | `classes/local/navigation/access_guard.php:94` |
| RN-005 | Site administrators, external URLs, the pages of the administration, of the login and of this plugin, and the logs of an activity are never blocked. | Node | `classes/local/navigation/access_guard.php:199` |
| RN-006 | The whole of an import file is checked before anything is saved. | NavigationFile | `classes/local/io/importer.php:67` |
| RN-007 | Reordering keeps a parent with its submenu, and a submenu item moves only among its siblings. | Node, Folder | `classes/local/node/manager.php:415` |
| RN-008 | An item of Moodle with empty fields keeps the values of Moodle. | Node | `classes/local/node/text.php:37` |
| RN-009 | A node of a secondary navigation is found when a page shows it, once, and from then on it has a row that can be changed. | Node, Navigation | `classes/menu/secondary.php:183` |
| RN-010 | In the site administration every category and page, at any depth, can be renamed, hidden and ordered; a link of the plugin goes in a category; its nodes are hidden from administrators too by default. | Node, Navigation | `classes/menu/admintree.php:265` |
| RN-011 | A site administrator sees every node, unless the node hides it from administrators too. | Node, Restriction | `classes/local/node/access.php:128` |
| RN-012 | The nearest scope to a page wins for each node: the activity, then the course, then the categories around it, then the site. | Node, Scope | `classes/local/node/repository.php:89` |
| RN-013 | When a scope moves any node, it sets the order of its whole navigation and nothing else: the nodes it does not change keep following what is around it. | Node, Scope | `classes/local/node/inheritance.php:72`, `classes/local/node/manager.php:837` |
| RN-014 | Deleting a node of the site deletes its exceptions. | Node, Scope | `classes/local/node/manager.php:311` |
| RN-015 | A node visible to everyone is shown to everyone. A restricted node needs roles, access restrictions (Moodle's Restrict access) or both, and is shown only when the ones it has all let the user see it; a node of a course is checked in that course. The roles and restrictions a node visible to everyone keeps from before are not used. | Node, Restriction, Condition | `classes/local/node/access.php:169`, `classes/local/node/availability.php:62`, `classes/local/node/validator.php:47` |
| RN-016 | The dates of the restrictions make a node scheduled before its start and ended after its end; it appears and disappears on its own. | Node, Condition | `classes/local/node/availability.php:106` |
| RN-017 | The exceptions of a course travel in the backup of the course; a file holds the nodes of the site and the exceptions chosen for it. | Node, Scope | `backup/moodle2/backup_local_extendednav_plugin.class.php:48`, `classes/local/io/exporter.php:60` |
| RN-018 | A category, a course or an activity changes its navigations on its own page, by whoever manages the navigation of the site or holds local/extendednav:managecontext in that context; the site administration only lists them. | Node, Scope | `classes/local/navigation/context_scope.php:330`, `classes/external/node_service.php:56` |
| RN-019 | Each kind of activity has its own navigation: a change made in it applies to every activity of that kind and to no other kind. | Navigation, Node | `classes/menu/activity.php:56`, `classes/local/navigation/injector.php:82` |
| RN-020 | An item of the navigation of a kind of activity is listed as soon as one activity of that kind shows it, on a page or when the activities are looked through. | Navigation, Node | `classes/menu/secondary.php:183`, `classes/local/navigation/discovery.php:46` |
| RN-021 | An item that Moodle numbers is known by the path of its address, so it has the same key on every page. | Node | `classes/menu/secondary.php:66` |
| RN-022 | The changes of the single navigation of the activities of a version before 2.0 go to each kind that has the item; an item added goes to every kind; a change made for one activity goes to its kind only. | Navigation, Node | `classes/task/split_activity_navigation.php:44` |
| RN-023 | What a user arranges on their page is kept as changes of their own context, applies only to them and is deleted with the user. | Node, Scope | `classes/local/navigation/preferences_injector.php:114` |
| RN-024 | The way to arrange the page is never hidden. | Node | `classes/local/node/access.php:101` |
| RN-025 | A section with no option to show is not shown; the options outside every section are a section of their own, Miscellaneous, ordered like any other. | Node, Folder | `classes/local/navigation/preferences_injector.php:114` |
| RN-026 | On their own page a user shows, hides, orders, renames and moves options; they never change where an option leads. | Node, Scope | `classes/local/navigation/context_scope.php:48` |
| RN-027 | Only the entries of the activity log of the plugin older than the time kept are deleted, never an entry of the log of Moodle. | ActivityRecord | `classes/task/clean_activity_log.php:95` |
| RN-028 | The clean-up task is on only while the clean-up is on and has a time; saving either setting turns it on or off. | ActivityRecord | `classes/task/clean_activity_log.php:59` |
| RN-029 | The activity log is read from the table of the plugin, through its index on the navigation and the time, never from the log of Moodle. | ActivityRecord | `classes/local/listing/activity.php:54` |
| RN-030 | Whether the changes of a course go in a backup and come back with a restore is decided by two defaults of Moodle. | Node, Scope | `settings.php:37` |
| RN-031 | Restoring into an existing course keeps what the course already sets. | Node, Scope | `backup/moodle2/restore_local_extendednav_plugin.class.php:74` |
| RN-032 | A web service applies the same rules and the same capabilities as the page that does the same. | Node | `classes/external/node_service.php:56` |
| RN-033 | An import leaves out, with a warning, what names a category, a course, an activity or a user the site does not have. | NavigationFile, Scope | `classes/local/io/importer.php:67` |
| RN-034 | A node without a URL groups others: a submenu, a section, a category or a tab; only a group is offered as the parent of another node. | Node, Folder | `classes/local/node/validator.php:47`, `classes/form/node_form.php:48` |
| RN-035 | A search or a filter of the list looks in every level of the folders. | Node, Folder | `classes/local/listing/nodes.php:92` |
| RN-036 | In a category, a course or an activity each kind of change has its own capability; a user holds only the ones to arrange their own page. | Scope | `classes/local/navigation/context_scope.php:273` |
| RN-037 | The changes from before the plugin kept its own log are copied once from the log of Moodle, which is only read. | ActivityRecord | `classes/task/copy_activity_log.php:81` |
| RN-038 | Deleting the data of a user keeps their entries of the activity log, without the user and their address. | ActivityRecord | `classes/privacy/provider.php:208` |
| RN-039 | A node of a scope equal to the one it inherits is not an exception and keeps no row. | Node, Scope | `classes/local/node/inheritance.php:179`, `classes/local/node/inheritance.php:209` |
| RN-040 | Deleting a category, a course or an activity deletes its exceptions and the ones of everything inside it; resetting a course keeps them. | Node, Scope | `classes/observer.php:104`, `classes/local/node/manager.php:863` |
| RN-041 | While Moodle's restricted access is turned off, the access restrictions of a node let everyone through, as those of an activity do: a node restricted only by them is shown to everyone and its URL is not blocked, and one with roles too is restricted by its roles alone. Saving a node meanwhile keeps its restrictions, which apply again when restricted access is turned on. | Node, Condition | `classes/local/node/availability.php:62`, `classes/form/node_form.php:651` |
| RN-042 | Deleting a role takes it off every node restricted to it. | Node, Restriction | `classes/observer.php:61` |

## Life cycles

![Life cycle of a node](./entity-states/entity-states.svg)
