---
id: CFG
status: draft
origin: code
sourceOfTruth: code
---

# Configuración del proyecto

| Elemento de configuración | Valor |
| --- | --- |
| Lenguaje | PHP 8.1 o posterior, JavaScript, CSS |
| Framework | Moodle 4.5 a 5.2 (`version.php:32`) |
| Persistencia | Base de datos de Moodle, tablas en `db/install.xml:7` |
| Pruebas | PHPUnit, Behat |
| Construcción | Grunt de Moodle, para los scripts AMD |
| Integración continua | `.github/workflows/ci.yml` |

## Ajustes del sitio

Están en `settings.php:33` y se describen en [Ajustes](page:reference/settings).

## Variables de entorno

Ninguna: el plugin solo lee la configuración de Moodle.
