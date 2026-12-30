---
id: VIS
status: draft
origin: code
sourceOfTruth: code
---

# Vision

## Problem

Moodle shows the same menus to everyone. A site can add a few links and hide others, but it cannot say who sees each one, change the tabs of a course or an activity, or keep a person from opening the page of a link that they do not see.

## Users

- Administrators, who shape the navigations of the site.
- Teachers and managers, who change the navigation of a category, a course or an activity.
- Everyone who uses the site, who finds only what is meant for them and arranges their own Preferences page.
- Other systems, which change the navigations with web services.

## Goals

- Every navigation of Moodle is changed in one place, without code and without changing the theme.
- Each item is shown to whom it is for: by role, by language and by the access restrictions of Moodle.
- A hidden item can also block its page, and nobody is left without a page to go to.
- A category, a course or an activity can differ from the site and go back to it.
- The changes can be undone, are recorded, and travel to another site in one file.

## Out of scope

- Giving or taking permissions: the plugin hides and blocks pages, and the capabilities of Moodle keep deciding what each person can do.
- The look of the theme.
- The blocks and the content of a course.
