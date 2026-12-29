---
id: UC-010
name: cleanActivityLog
title: Clean up the activity log
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Clean up the activity log — analysis realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/cleanActivityLog/README.md) | **Analysis** | [Design](../../../design/use-cases/cleanActivityLog/README.md) | [Implementation](../../../implementation/use-cases/cleanActivityLog/README.md) | [Tests](../../../implementation/use-cases/cleanActivityLog/README.md#tests) |

Requirements: [README](../../../requirements/use-cases/cleanActivityLog/README.md)

## Participating classes

| Class | Stereotype | Responsibility |
| --- | --- | --- |
| CleanActivityLogView | boundary | The page that the actor uses. |
| ActivityRecordController | control | Writes, reads and cleans the activity log. |
| ActivityRecord | entity | An entry of the activity log, written when a node is created, changed or deleted. |

## Alternative flows

| ID | Classes and messages that handle it |
| --- | --- |
| A1 | `isWanted` is false. |
| A2 | `countOlder` is zero. |

## Collaboration

![Collaboration](./collaboration.svg)
