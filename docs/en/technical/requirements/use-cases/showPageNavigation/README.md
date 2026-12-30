---
id: UC-006
name: showPageNavigation
title: See the navigation of a page
actor: User
package: Display
status: draft
origin: code
sourceOfTruth: code
requirement: RF-007, RF-014
includes:
extends:
entryPoints:
interface: screens
---

# UC-006 See the navigation of a page

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/showPageNavigation/README.md) | [Design](../../../design/use-cases/showPageNavigation/README.md) | [Implementation](../../../implementation/use-cases/showPageNavigation/README.md) | [Tests](../../../implementation/use-cases/showPageNavigation/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Display |
| Goal | See the navigation of the course, the activity, the category, the site home or the administration as the site shapes it. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-007, RF-014 |
| Domain entities | Node, Navigation, Restriction, Scope, Folder |

## Context

The first time a page shows an item, the plugin records it, and from then on it can be changed.

How it is done: [Change the other navigations](page:guides/administrators/other-navigations).

## Preconditions

- The page has a secondary navigation, or is one of the site administration.

## Postconditions

- Success: The navigation has the names, the order and the items that apply to the page and to the person.
- Failure: Moodle draws its own navigation.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens a page with its own navigation. | Records the items it had not seen and gathers the changes of the site and of the contexts around the page. |
| 2 |  | Hides, renames, adds and orders the items for the person. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The navigation is off. | Leaves it as Moodle draws it. | End |
| A2 | 1 | The page is one of the site administration. | Changes the whole tree: tabs, categories and pages. | Step 2 |
| A3 | 2 | A tab or a category added by the site holds no page. | Does not show it. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-009 | A node of a secondary navigation is found when a page shows it, once, and from then on it has a row that can be changed. |
| RN-010 | In the site administration every category and page, at any depth, can be renamed, hidden and ordered; a link of the plugin goes in a category; its nodes are hidden from administrators too by default. |
| RN-012 | The nearest scope to a page wins for each node: the activity, then the course, then the categories around it, then the site. |
| RN-019 | Each kind of activity has its own navigation: a change made in it applies to every activity of that kind and to no other kind. |
| RN-021 | An item that Moodle numbers is known by the path of its address, so it has the same key on every page. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
