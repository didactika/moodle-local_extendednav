---
id: LOG
status: draft
origin: code
sourceOfTruth: code
---

# Decisions and discarded ideas

## Decisions

| ID | Decision | Why | Code |
| --- | --- | --- | --- |
| DEC-001 | The navigations are changed on each page, through the hooks of Moodle. | A change shows at once, and turning a navigation off gives back the one of Moodle. | `classes/hooks.php:77` |
| DEC-002 | The menus and the guard of the pages read the same nodes and the same rules. | A page is blocked exactly for the people who do not see its node. | `classes/local/navigation/access_guard.php:94` |
| DEC-003 | An item of Moodle keeps its empty fields empty. | The values of Moodle keep changing with its language and its versions. | `classes/local/node/text.php:37` |
| DEC-004 | The items of a page are recorded when the page shows them, and a task looks for those of the activities. | No page has to build another one to list its items. | `classes/local/navigation/discovery.php:46` |
| DEC-005 | A row of a scope says what it inherits: the node, its place or nothing. | Changing the order of a course does not freeze the titles that the site sets. | `classes/local/node/inheritance.php:72` |
| DEC-006 | The activity log has a table of its own. | Its page does not depend on the size of the log of Moodle. | `classes/local/node/log.php:44` |
| DEC-007 | The conditions are those of Moodle, and none is written again. | The conditions of any plugin of the site work too. | `classes/local/node/availability.php:62` |
| DEC-008 | The screens are React components that call the web services. | Moodle 5.3 draws its own screens this way, and the other line keeps its scripts. | `classes/output/screen.php:33` |

## Discarded

| Idea | Why it was discarded |
| --- | --- |
| Writing the items in the menu settings of Moodle. | Those settings know neither roles, nor conditions, nor blocked pages. |
| One navigation for every activity. | Each kind has its own tabs, and a change for one reached the others. |
| Reading the activity log from the log of Moodle. | It has every action of the site and no index for this list. |
