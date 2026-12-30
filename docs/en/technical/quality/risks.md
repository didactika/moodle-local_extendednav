---
id: RSK
status: draft
origin: code
sourceOfTruth: code
---

# Risks

Exposure: high, medium or low. Architecture: yes when the risk can change the structure of the plugin.

| ID | Risk | Exposure | Architecture | Mitigation | Use cases |
| --- | --- | --- | --- | --- | --- |
| R-001 | A site is left with people who cannot reach any page. | high | yes | The change is refused when it reaches everyone, warned about when it reaches some, and there is an explanation page. | blockUrl, createNode, editNode |
| R-002 | A Moodle version changes how it draws a navigation. | high | yes | One class for each navigation and automatic tests on every supported version. | showMenus, showPageNavigation |
| R-003 | The plugin slows every page of the site down. | high | yes | The nodes are read from the cache, and tests measure thousands of them. | showMenus, showPageNavigation, blockUrl |
| R-004 | Someone takes a hidden page for a protected one. | medium | no | The guides say that blocking does not replace the capabilities of Moodle. | blockUrl, changeVisibility |
| R-005 | A file or a backup of another site names what this one does not have. | medium | no | It is left out with a warning, and the rest is saved. | importNodes, restoreChanges |
| R-006 | The two lines of the plugin stop behaving the same. | medium | no | Both share the services and their tests; only the screens differ. | openNodes, openActivityLog |
