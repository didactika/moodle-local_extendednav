---
title: Solución de problemas
summary: Qué comprobar cuando algo no funciona como se espera.
order: 70
---

| Problema | Causa posible |
|---|---|
| Los menús no cambian | El plugin está desactivado, o el tema no está basado en Boost |
| Un elemento no aparece | Su visibilidad, roles o idiomas excluyen al usuario, o su padre está oculto. Un elemento nuevo necesita además un título y una URL |
| Una página no se bloquea | **Bloquear el acceso a la URL** no está activado, el usuario es administrador del sitio, la URL es externa, u otro elemento que el usuario puede ver usa la misma URL |
| Un usuario es enviado al Área personal | Un elemento que no puede ver bloquea la página que abrió. Busque los elementos con la insignia **URL bloqueada** |
| Un usuario ve «Página no disponible» | Todas las páginas de destino (Área personal, página principal del sitio, Mis cursos y la página de inicio predeterminada) están bloqueadas para él |
| Faltan los iconos del menú de usuario | El menú de usuario solo muestra iconos FontAwesome; un icono de Moodle sin icono FontAwesome, como una imagen, no se muestra |
| Las pestañas de FontAwesome del selector de iconos están vacías | El plugin lee la lista de FontAwesome donde la guarda esta línea de Moodle; escriba la clase en el campo |
| Se rechaza una importación | La página lista cada elemento no válido y el motivo. No se guarda nada hasta que todo el archivo es válido |
| Una pestaña de la administración del sitio no se muestra | Moodle muestra una pestaña solo cuando contiene una página. Ábrala en la lista y añada sus páginas; una pestaña que solo contiene páginas las muestra en una sección propia. Arrastre la pestaña hacia arriba si está en **Más** |
| Un submenú no aparece en la navegación principal | Necesita al menos un enlace visible para el usuario en su interior |
| Un usuario no encuentra **Organizar mis preferencias** | Al usuario le falta `local/extendednav:personalise`, o la navegación Preferencias está desactivada |
| El registro de actividad no se depura | La depuración está desactivada o no tiene un tiempo de conservación; la tarea se ejecuta una vez al día |
| El registro de actividad avisa de que aún se están copiando cambios anteriores | Una tarea los copia tras una actualización, una parte en cada ejecución del cron; si no termina, compruebe que el cron se ejecuta |
