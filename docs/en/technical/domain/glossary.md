---
id: GLO
status: draft
origin: code
sourceOfTruth: code
---

# Glossary

One term for each meaning, in the interface, in the model and in these pages.

| Term | Meaning | Avoid |
| --- | --- | --- |
| Node | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. | menu entry |
| Navigation | One of the navigations of Moodle: the primary one, the user menu, the Preferences page, those of the site home, of a course, of a category and of each kind of activity, and the site administration. | menu bar |
| Folder | A node with no URL that groups others: a submenu, a section of the preferences, a category or a tab of the site administration. | container |
| Restriction | Who sees a node: everyone, those with some roles, those who meet the conditions, or nobody; and whether the others may open its page. | audience |
| Condition | An access restriction of Moodle on a node: a date, a group, a grouping, a profile field or a condition of a plugin. | access rule |
| Scope | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. | area |
| Exception | A change of a node, or of the order, that applies to one scope only. | override |
| Landing page | The first page a person may open when the one they asked for is blocked. | escape page |
| Navigation file | A YAML file that carries navigations, with their nodes and their exceptions, between sites. | dump |
