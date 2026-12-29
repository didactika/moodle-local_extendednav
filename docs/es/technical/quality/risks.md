---
id: RSK
status: draft
origin: code
sourceOfTruth: code
---

# Riesgos

Exposición: alta, media o baja. Arquitectura: sí cuando el riesgo puede cambiar la estructura del plugin.

| ID | Riesgo | Exposición | Arquitectura | Mitigación | Casos de uso |
| --- | --- | --- | --- | --- | --- |
| R-001 | Un sitio queda con personas que no pueden llegar a ninguna página. | alta | sí | El cambio se rechaza cuando alcanza a todos, se avisa cuando alcanza a algunos, y hay una página que lo explica. | blockUrl, createNode, editNode |
| R-002 | Una versión de Moodle cambia cómo dibuja una navegación. | alta | sí | Una clase por navegación y pruebas automáticas en cada versión admitida. | showMenus, showPageNavigation |
| R-003 | El plugin ralentiza todas las páginas del sitio. | alta | sí | Los nodos se leen de la caché, y hay pruebas con miles de ellos. | showMenus, showPageNavigation, blockUrl |
| R-004 | Alguien toma una página oculta por una protegida. | media | no | Las guías dicen que bloquear no sustituye a las capacidades de Moodle. | blockUrl, changeVisibility |
| R-005 | Un archivo o una copia de otro sitio nombra lo que este no tiene. | media | no | Se omite con un aviso, y lo demás se guarda. | importNodes, restoreChanges |
| R-006 | Las dos líneas del plugin dejan de comportarse igual. | media | no | Las dos comparten los servicios y sus pruebas; solo cambian las pantallas. | openNodes, openActivityLog |
