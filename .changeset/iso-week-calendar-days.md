---
'@anil-labs/snaptime': patch
---

Fix `isoWeek()` being one week too high during winter in southern-hemisphere time zones in some years, including 2027. Also fix ISO weeks for years 0–99, and yearly recurrence rules in a year where the time zone skipped a full day.
