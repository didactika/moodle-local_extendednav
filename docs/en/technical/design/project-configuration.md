---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Project configuration

| Item | Value |
| --- | --- |
| Language | PHP 8.3 or later, TypeScript, CSS |
| Framework | Moodle 5.3 (`version.php:32`) |
| Persistence | Database of Moodle, tables in `db/install.xml:7` |
| Tests | PHPUnit, Behat |
| Build | The React build of Moodle, and its Grunt for the AMD scripts |
| Continuous integration | `.github/workflows/ci.yml` |

## Site settings

They are in `settings.php:33` and described in [Settings](page:reference/settings).

## Environment variables

None: the plugin only reads the configuration of Moodle.
