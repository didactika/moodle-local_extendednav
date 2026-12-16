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
| LogSettings | boundary | The page of the settings of the activity log. |
| CleanTask | control | Turns itself on and off with the settings and deletes the old entries. |
| ActivityLog | entity | The log of the plugin, where the entries are. |

## Collaboration

![Collaboration](./collaboration.svg)

## Notes

The events that the log of Moodle keeps of the same changes follow the retention of that log.
