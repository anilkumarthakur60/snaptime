# @anil-labs/snaptime

## 0.2.2

### Patch Changes

- 0273d79: Fix `isoWeek()` being one week too high during winter in southern-hemisphere time zones in some years, including 2027. Also fix ISO weeks for years 0–99, and yearly recurrence rules in a year where the time zone skipped a full day.

## 0.2.1

### Patch Changes

- 03e0dbe: Fix `dayOfYear()` for years 0–99 and for local dates after a time zone skips a full day.

## 0.2.0

### Minor Changes

- 02b02c9: Add a named `snaptime` export that is the same factory as the default export, so both `import snaptime from '@anil-labs/snaptime'` and `import { snaptime } from '@anil-labs/snaptime'` work. The README and documentation now use `snaptime` as the import name instead of `d8`, and stale `@anilkumarthakur/d8` package references have been replaced with `@anil-labs/snaptime`.

### Patch Changes

- 72302ce: Replace the old D8 logo with the new snaptime logo in the package README.

## 0.1.0

### Minor Changes

- c8f5d1e: First release from the monorepo, carrying a full audit-fix pass with regression coverage per area:

  - **Core**: quarter boundaries from month-end dates, calendar-aware `round`/`roundTo`, consistent `calendar()` day comparison, early-year ISO parsing, DST-immune `dayOfYear`. Macros are now generic over their real parameter/return types, and the unit input types (`BoundaryUnit`, `RoundToUnit`, `SettableUnit`, `Weekday`, `DateTimeLike`, …) are exported.
  - **Format**: RFC 2822 / RFC 3339 / SQL serializers emit spec-shaped output; relative/calendar labels behave around clock boundaries; strict parsing rejects malformed input; locale registry resolution hardened.
  - **RRule/Cron**: `BYDAY`/`BYMONTHDAY` limit (not expand) DAILY frequencies, `BYHOUR` limits HOURLY without duplicates, MONTHLY day-31/30 anchors skip short months instead of clamping, YEARLY expands the whole year.
  - **Calendars/astronomy/ecosystem**: Bikram Sambat conversion edges and round-trips, equinox/solstice and sunrise/sunset tolerances, moon-phase dates, consistent Timezone/BusinessDay/NaturalLanguage behavior.
  - **Packaging**: `typesVersions` mirrors the subpath exports so type resolution works under classic node module resolution too.
