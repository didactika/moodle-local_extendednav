---
id: VIS
status: draft
origin: code
sourceOfTruth: code
---

# Visión

## Problema

Moodle enseña los mismos menús a todos. Un sitio puede añadir algunos enlaces y ocultar otros, pero no puede decir quién ve cada uno, cambiar las pestañas de un curso o una actividad, ni impedir que una persona abra la página de un enlace que no ve.

## Usuarios

- Administradores, que dan forma a las navegaciones del sitio.
- Docentes y gestores, que cambian la navegación de una categoría, un curso o una actividad.
- Todas las personas que usan el sitio, que encuentran solo lo que es para ellas y organizan su propia página de preferencias.
- Otros sistemas, que cambian las navegaciones con servicios web.

## Objetivos

- Todas las navegaciones de Moodle se cambian en un solo lugar, sin código y sin tocar el tema.
- Cada elemento se enseña a quien le corresponde: por rol, por idioma y por las restricciones de acceso de Moodle.
- Un elemento oculto también puede bloquear su página, y nadie se queda sin una página adonde ir.
- Una categoría, un curso o una actividad pueden diferir del sitio y volver a él.
- Los cambios se pueden deshacer, quedan registrados y viajan a otro sitio en un solo archivo.

## Fuera del alcance

- Dar o quitar permisos: el plugin oculta y bloquea páginas, y las capacidades de Moodle siguen decidiendo qué puede hacer cada persona.
- El aspecto del tema.
- Los bloques y el contenido de un curso.
