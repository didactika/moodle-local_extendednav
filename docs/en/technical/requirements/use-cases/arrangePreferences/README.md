---
id: UC-009
name: arrangePreferences
title: Arrange my Preferences page
actor: User
package: Preferences
status: draft
origin: code
sourceOfTruth: code
requirement: RF-015, RF-022
includes:
extends:
entryPoints:
interface: screens
---

# UC-009 Arrange my Preferences page

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | **Requirements** | [Analysis](../../../analysis/use-cases/arrangePreferences/README.md) | [Design](../../../design/use-cases/arrangePreferences/README.md) | [Implementation](../../../implementation/use-cases/arrangePreferences/README.md) | [Tests](../../../implementation/use-cases/arrangePreferences/README.md#tests) |

## Use-case information

| Field | Value |
| --- | --- |
| Actor | User |
| Package | Preferences |
| Goal | Have on the own Preferences page only the options one uses, in one's own order. |
| Type | Primary, essential |
| Level | User goal |
| Requirement | RF-015, RF-022 |
| Domain entities | Scope, Node, Navigation, Folder |

## Context

The page keeps following the site in everything the person does not change. An administrator arranges the page of another person from that person's preferences.

How it is done: [Arrange your Preferences page](page:guides/preferences).

## Preconditions

- The person holds `local/extendednav:personalise`, or manages the navigation of the site.

## Postconditions

- Success: The Preferences page of the person shows the change; nobody else sees it.
- Failure: The page stays as it was.

## Main flow

| Step | Actor | System |
| --- | --- | --- |
| 1 | Selects **Arrange my preferences** on the Preferences page. | Lists the sections and, inside each, its options. |
| 2 | Hides, renames, moves or orders an option. | Keeps the change for that person only. |

## Alternative flows

| ID | Starts at step | Condition | Behaviour | Ends |
| --- | --- | --- | --- | --- |
| A1 | 1 | The person may not arrange their page. | Does not offer the option. | End |
| A2 | 2 | The option is the way to arrange the page. | Leaves it visible. | Step 1 |
| A3 | 2 | The change is to the address of an option. | Does not offer it and refuses it. | Step 1 |
| A4 | 2 | The last option of a section is hidden. | Stops showing the section. | End |

## Business rules

| ID | Rule |
| --- | --- |
| RN-023 | What a user arranges on their page is kept as changes of their own context, applies only to them and is deleted with the user. |
| RN-024 | The way to arrange the page is never hidden. |
| RN-025 | A section with no option to show is not shown; the options outside every section are a section of their own, Miscellaneous, ordered like any other. |
| RN-026 | On their own page a user shows, hides, orders, renames and moves options; they never change where an option leads. |

## Specification

Behaviour source of truth: [specification.puml](./specification.puml)

![Specification](./specification.svg)

## Wireframes

![Wireframes](./wireframes.svg)
