---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Project configuration

| Item | Value |
| --- | --- |
| Language | PHP 8.1 or later, JavaScript, CSS |
| Framework | Moodle 4.5 to 5.2 (`version.php:32`) |
| Persistence | Database of Moodle, tables in `db/install.xml:7` |
| Tests | PHPUnit, Behat |
| Build | Grunt of Moodle, for the AMD scripts |
| Continuous integration | `.github/workflows/ci.yml` |

## Site settings

They are in `settings.php:33` and described in [Settings](page:reference/settings).

## Environment variables

None: the plugin only reads the configuration of Moodle.
