<div align="center">

<img src="pix/icon.svg" width="96" alt="Extended navigation icon">

# Extended navigation for Moodle

*Shape every navigation of Moodle, from the primary navigation to the site administration, and keep users on the pages meant for them*

[![Release](https://img.shields.io/github/v/release/didactika/moodle-local_extendednav?filter=v*-m405&style=flat-square)](https://github.com/didactika/moodle-local_extendednav/releases)
[![Moodle](https://img.shields.io/badge/Moodle-4.5_to_5.2-f98012?style=flat-square&logo=moodle&logoColor=white)](https://moodle.org)
[![PHP](https://img.shields.io/badge/PHP-8.1+-777bb4?style=flat-square&logo=php&logoColor=white)](https://www.php.net)
[![License](https://img.shields.io/badge/License-GPL_v3-blue?style=flat-square)](LICENSE)

[Documentation](https://docs.didactika.org/en/plugins/local-extendednav/) • [Overview](#overview) • [Installation](#installation) • [Usage](#usage) • [Configuration](#configuration) • [Capabilities](#capabilities) • [Development](#development) • [Troubleshooting](#troubleshooting)

</div>

Extended navigation (`local_extendednav`) lets administrators manage the navigations every user sees: the primary navigation, the user menu, the navigation of the site home, of the courses, of each kind of activity and of the categories, the site administration and the page Preferences. Add items, rename, re-link, reorder or hide the items of Moodle, show them only to some people, and stop users from opening the pages of the items they cannot see.

![The page Manage navigation, with the navigations to the left and the items of the primary navigation in a list](https://raw.githubusercontent.com/didactika/moodle-local_extendednav/MOODLE_405_STABLE/docs/_assets/manage-primary.webp)

The full documentation, in English and Spanish, with screenshots of every page, is at **[docs.didactika.org](https://docs.didactika.org/en/plugins/local-extendednav/)**.

> [!IMPORTANT]
> **The site needs a theme based on Boost.** The plugin changes the navigations that Boost and its child themes display. Themes that do not use them, such as Classic, show no changes.

> [!NOTE]
> The items of Moodle stay translated. Leave the title and the URL of an item of Moodle empty and the plugin keeps using the values of Moodle.

## Overview

- **Every navigation in one page**: the items of Moodle and of its plugins are listed next to the ones you add, as folders where the navigation has levels. Each kind of activity has a navigation of its own, so a change made for the forums does not touch the assignments.
- **Who sees each item**: visible to everyone; restricted by roles, by the access restrictions of Moodle (dates, for example) or by both; or not visible. An item can also be limited to some languages.
- **Blocking**: a hidden or restricted item can block its URL too. Whoever opens it is sent to the Dashboard, the site home or My courses, whichever they may open first.
- **Options of each item**: title, tooltip, URL, an icon of Moodle or FontAwesome, and whether it opens in the current window, in a new one or in a pop-up.
- **Exceptions**: a category, a course or one activity can have its own order, names and items, while the rest of the site keeps the ones of the site. The exceptions of courses and activities travel in their backups.
- **Preferences of each person**: users can arrange and hide the options of their own Preferences page.
- **Import and export**: one navigation, all of them or a choice go to a YAML file. The whole file is checked before anything is saved.
- **Activity log**: who created, changed or deleted each item, when, and what changed, field by field.
- **Safety**: administrators see every item unless an item says otherwise, the form refuses changes that would leave every user without a page to land on, and **Site administration** can never be hidden.

## Installation

**Requirements:** Moodle 4.5 to 5.2, with the PHP version your Moodle release requires, and a theme based on Boost. Moodle 5.3 has a line of its own, `main`, with the same features.

The changes apply to the website; the Moodle app keeps its own menus.

**From a release:** download the release ZIP of your line, open **Site administration > Plugins > Install plugins**, upload the file and follow the prompts.

**From Git:**

```bash
cd /path/to/moodle
# Moodle 4.5 and 5.0
git clone -b MOODLE_405_STABLE https://github.com/didactika/moodle-local_extendednav.git local/extendednav
# Moodle 5.1 and 5.2
git clone -b MOODLE_405_STABLE https://github.com/didactika/moodle-local_extendednav.git public/local/extendednav
php admin/cli/upgrade.php
```

| Branch | Moodle | Interface | Release |
|---|---|---|---|
| `main` | 5.3 | React and TypeScript | `X.Y.Z-m503` |
| `MOODLE_405_STABLE` | 4.5 to 5.2 | AMD modules and Mustache templates | `X.Y.Z-m405` |

The installation lists the items of Moodle and imports the ones already defined in **Custom menu items** and **User menu items**, which are kept in sync from then on.

## Usage

1. Go to **Site administration > Appearance > Extended navigation > Manage navigation** and choose a navigation in the column to the left.
2. Select **Add node**, or the edit button of an item, and fill in its title, its URL and who sees it. For an item of Moodle, change only what you need.
3. Drag the items by their handle to order them. The eye button of each row hides or shows an item, and selecting several does it for all of them at once.
4. To change only one category, course or activity, open **Navigation** in its own menu. **Extended navigation > Exceptions** lists every one that differs from the site.
5. To copy the navigation to another site, use **Export** and, there, **Import**.

The [guides](https://docs.didactika.org/en/plugins/local-extendednav/guides/add-or-change-items/) explain each task step by step.

## Configuration

| Where | What it does |
|---|---|
| **Appearance > Extended navigation > Navigation status** | Turns each navigation, or the whole plugin, on or off. Everything is on by default. While a navigation is off, Moodle draws it as it does without the plugin, and its changes are kept |
| **Reports > Extended navigation > Activity log settings** | **Clean up the activity log** (off by default) deletes the entries older than **Keep the entries for** (52 weeks by default) |
| **Courses > Backups > General backup defaults** and **General restore defaults** | Whether the changes of a course go in its backup and come back with it (both on by default) |

All of them are under **Site administration**.

> [!NOTE]
> Turning off a single navigation does not stop its blocking. To open every URL the items block, turn off the switch of the whole plugin in **Navigation status**.

## Capabilities

| Capability | Default roles | Allows the user to |
|---|---|---|
| `local/extendednav:manage` | None | Manage every navigation of the site, import, export and see the activity log |
| `local/extendednav:viewcontext` | Editing teacher, manager | Open the page **Navigation** of a category, a course or an activity |
| `local/extendednav:managecontext` | Editing teacher, manager | Change that navigation, with the capability of each kind of change |
| `local/extendednav:personalise` | Authenticated user | Arrange one's own Preferences page |

Eight more capabilities decide what each person may do in a category, a course or an activity: show and hide, order, rename, change icons, change URLs, restrict, add and delete. Editing teachers and managers hold them by default; see the [whole list](https://docs.didactika.org/en/plugins/local-extendednav/reference/settings-and-capabilities/).

> [!WARNING]
> Whoever holds `local/extendednav:manage` decides the navigation of every user and which pages are blocked. Give it only to people you would trust with the navigation of the site.

### Web services

The external service **Extended navigation** does from outside Moodle what the pages do: list, change and order items, turn navigations on or off, import and export. Each function checks the same capabilities. See [Manage the navigations from outside Moodle](https://docs.didactika.org/en/plugins/local-extendednav/guides/web-services/).

### Privacy

The plugin stores how each user arranged their own Preferences page and, in the activity log, who made each change and from which IP address. The Privacy API exports both. When the data of a user is deleted, their arrangement goes with it, and the entries of the log stay without the user or their address.

## Development

- The screens are AMD modules in `amd/src`, with one folder for each page and the shared code in `amd/src/local`, and Mustache templates in `templates/`. The files built in `amd/build` are committed.
- The styles are SCSS in `scss/`, compiled to `styles.css` with `node tools/build-styles.mjs <path to Moodle>`; `--check` fails when `styles.css` is out of date. The colours come from the theme.
- The documentation in `docs/` is the base for both lines; `main` keeps only what differs for Moodle 5.3. It is published on [docs.didactika.org](https://docs.didactika.org/en/plugins/local-extendednav/) and left out of the release ZIP.
- Tests: `vendor/bin/phpunit --testsuite local_extendednav_testsuite` and `vendor/bin/behat --tags=@local_extendednav`.

## Troubleshooting

| Problem | Possible cause |
|---|---|
| The navigations are unchanged | The plugin or that navigation is off in **Navigation status**, or the theme is not based on Boost |
| An item does not appear | Its visibility, roles, access restrictions or languages exclude the user, or its submenu is hidden |
| A submenu does not appear | It needs at least one link that the user can see |
| A page is not blocked | **Block URL access** is not set, the user is a site administrator, the URL is external, or another item the user can see leads to the same URL |
| A user is sent to the Dashboard | An item they cannot see blocks the page they opened: look for the badge **URL blocked** |
| An import is refused | The page lists each item that is not valid and why. Nothing is saved until the whole file is valid |

More in the [troubleshooting guide](https://docs.didactika.org/en/plugins/local-extendednav/guides/troubleshooting/).

## Getting help

To report a bug or request a feature, open an [issue](https://github.com/didactika/moodle-local_extendednav/issues). Include your Moodle and PHP versions, the theme and the items involved (an export helps). Do not include passwords, tokens or personal data.

Report security problems privately through the [security advisory form](https://github.com/didactika/moodle-local_extendednav/security/advisories/new).
