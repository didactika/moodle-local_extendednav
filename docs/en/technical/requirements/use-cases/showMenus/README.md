---
id: UC-004
name: showMenus
title: See the menus of the site
actor: User
package: Display
status: draft
origin: code
sourceOfTruth: code
requirement: RF-004, RF-009
includes:
extends:
entryPoints:
interface: screens
---

# UC-004 See the menus of the site

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/showMenus/README.md) | [Design](../../../design/use-cases/showMenus/README.md) | [Implementation](../../../implementation/use-cases/showMenus/README.md) | [Tests](../../../implementation/use-cases/showMenus/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Display |
| Goal | See, in the primary navigation and the user menu, the items meant for oneself. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-004, RF-009 |
| Domain entities | Node, Navigation, Restriction, Condition |

## Context

The menus are built on each page, so a change shows at once.

How it is done: [How an item is shown](page:concepts/how-an-item-is-shown).

## Preconditions

- The person is logged in and is not a guest.
- The theme is based on Boost.

## Postconditions

- Success: Both menus have the items the person may see, in the order of the site.
- Failure: Moodle draws its own menus.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Opens a page of the site. | Reads the nodes from the cache and keeps those that the visibility, the roles, the conditions and the language let the person see. |
| 2 |  | Draws them with their title, icon, link and submenu, and marks the one of the page. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The plugin or the navigation is off, or an upgrade is pending. | Leaves the menu as Moodle draws it. | End |
| A2 | 1 | The person is a site administrator and the node does not hide from administrators. | Shows the node whatever its rules say. | Step 2 |
| A3 | 1 | The parent of the node is hidden from the person. | Leaves out the parent and everything under it. | Step 2 |

## Business rules

| ID | Rule |
| --- | --- |
| RN-001 | A node is shown to a user when its visibility allows them and its languages include their current language; a hidden parent hides its submenu. |
| RN-008 | An item of Moodle with empty fields keeps the values of Moodle. |
| RN-011 | A site administrator sees every node, unless the node hides it from administrators too. |
| RN-015 | A node visible to everyone is shown to everyone. A restricted node needs roles, access restrictions (Moodle's Restrict access) or both, and is shown only when the ones it has all let the user see it; a node of a course is checked in that course. The roles and restrictions a node visible to everyone keeps from before are not used. |
| RN-016 | The dates of the restrictions make a node scheduled before its start and ended after its end; it appears and disappears on its own. |
| RN-041 | While Moodle's restricted access is turned off, the access restrictions of a node let everyone through, as those of an activity do: a node restricted only by them is shown to everyone and its URL is not blocked, and one with roles too is restricted by its roles alone. Saving a node meanwhile keeps its restrictions, which apply again when restricted access is turned on. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
