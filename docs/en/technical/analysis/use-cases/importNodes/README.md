---
id: UC-003
name: importNodes
title: Import navigations from a file
status: draft
origin: code
sourceOfTruth: code
---

# UC-003 Import navigations from a file — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importNodes/README.md) | **Analysis** | [Design](../../../design/use-cases/importNodes/README.md) | [Implementation](../../../implementation/use-cases/importNodes/README.md) | [Tests](../../../implementation/use-cases/importNodes/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/importNodes/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| ImportNodesView | boundary | The page that the actor uses. |
| NavigationFileController | control | Writes a file with the navigations and reads one. |
| ScopeController | control | Decides what may be changed in a scope and what it inherits. |
| NodeController | control | Changes the nodes and keeps their order. |
| NavigationFile | entity | A YAML file that carries navigations, with their nodes and their exceptions, between sites. |
| Scope | entity | The place a change applies to: the whole site, a category, a course, an activity or a user. The nearest one to a page wins. |
| Node | entity | An item of a navigation, added by the plugin or an item of Moodle that the plugin changes. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `readFile` fails. |
| A2 | `checkNodes` returns the problems. |
| A3 | `findScope` returns nothing. |
| A4 | The view sends nothing. |

## Collaboration

![Collaboration](./collaboration.svg)
