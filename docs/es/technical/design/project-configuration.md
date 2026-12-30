---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Configuración del proyecto

| Elemento de configuración | Valor |
| --- | --- |
| Lenguaje | PHP 8.3 o posterior, TypeScript, CSS |
| Framework | Moodle 5.3 (`version.php:32`) |
| Persistencia | Base de datos de Moodle, tablas en `db/install.xml:7` |
| Pruebas | PHPUnit, Behat |
| Construcción | La construcción de React de Moodle, y su Grunt para los scripts AMD |
| Integración continua | `.github/workflows/ci.yml` |

## Ajustes del sitio

Están en `settings.php:33` y se describen en [Ajustes](page:reference/settings).

## Variables de entorno

Ninguna: el plugin solo lee la configuración de Moodle.
