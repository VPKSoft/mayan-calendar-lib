# mayan-calendar

Conversions between the Maya calendar (Long Count, Tzolk'in, Haab', Lords of the Night) and the proleptic Gregorian and
Julian calendars, written in TypeScript.

A TypeScript port of [VPKSoft/MayanCalendar](https://github.com/VPKSoft/MayanCalendar) (C#/.NET), used by the
[Mayan Calendar](https://vpksoft.github.io/mayan_calendar/) web app ([source](https://github.com/VPKSoft/mayan_calendar)).
For .NET, use the [VPKSoft.MayanCalendar](https://www.nuget.org/packages/VPKSoft.MayanCalendar) NuGet package: from
version 2.0.0 it has the same API as this package, with .NET naming.
The package ships CommonJS and ES module builds with type declarations and supports Node.js 22 or later and bundlers.
Its only dependency is [astronomia](https://github.com/commenthol/astronomia) (MIT) for the Julian Day Number
arithmetic.

## Install

```sh
npm install mayan-calendar
```

## Usage

```ts
import { MayanDate } from "mayan-calendar";

const date = MayanDate.fromLongCount("13.0.0.0.0");
date.gregorian; // { year: 2012, month: 12, day: 21 }
date.calendarRound; // "4 Ajaw 3 K'ank'in"
date.lordOfTheNight; // 9 (G9)
date.jdn; // 2456283

MayanDate.fromCalendarDate({ year: 2026, month: 12, day: 19 }).toString(); // "13.0.14.3.11"
MayanDate.today().addDays(1).julian; // tomorrow in the Julian calendar
```

Years are astronomical: year 0 is 1 BCE, year -1 is 2 BCE. Use `toEraYear` and `fromEraYear` to convert them to and
from CE/BCE years.

### `MayanDate`

An immutable Maya date: a day number (days since the creation date 0.0.0.0.0) and a correlation (the Julian Day Number
of 0.0.0.0.0, GMT 584283 by default).

- Create: `new MayanDate(dayNumber, correlation?)`, `MayanDate.fromLongCount(longCount | "9.12.11.5.18", correlation?)`,
  `MayanDate.fromJdn(jdn, correlation?)`, `MayanDate.fromCalendarDate(date, correlation?, calendar?)`,
  `MayanDate.fromDate(date, correlation?)`, `MayanDate.today(correlation?)`
- Read: `longCount`, `jdn`, `tzolkin`, `haab`, `calendarRound`, `lordOfTheNight`, `gregorian`, `julian`, `weekday`,
  `correlationName`
- Other: `addDays(days)`, `withCorrelation(correlation)`, `equals(other)`, `toString(long?)`

Invalid input throws a `MayanDateError`.

### Functions and data

- Long Count: `parseLongCount`, `formatLongCount`, `dayNumberToLongCount`, `longCountToDayNumber`, `isValidDayNumber`,
  `maxDayNumber`, `periodDays`, `periodSizes`, `shortPeriods`, `writtenPeriods`
- Calendar Round: `tzolkin`, `haab`, `lordOfTheNight`, `tzolkinPosition`, `findCalendarRound`
- Correlations: `correlations` (27 correlations), `findCorrelation`, `gmtCorrelation`
- Names: `tzolkinDayNames`, `haabMonthNames`, `longCountPeriods`, `longCountPeriodNames`, `tzolkinName`, `haabName`
- Western calendars: `gregorianToJdn`, `jdnToGregorian`, `julianToJdn`, `jdnToJulian`, `calendarDateToJdn`,
  `jdnToCalendarDate`, `jdnToWeekday`, `isLeapYear`, `daysInMonth`, `isValidCalendarDate`, `toEraYear`, `fromEraYear`

Fix compared with the .NET library 1.x: the Lord of the Night is counted from the day number (G9 on 0.0.0.0.0).
VPKSoft.MayanCalendar 2.0.0 has the same fix.

## Development

Created from [npm-ts-template](https://github.com/VPKSoftOrg/npm-ts-template): built with [tsdown](https://tsdown.dev),
tested with [Jest](https://jestjs.io) and linted and formatted with [Biome](https://biomejs.dev). Development uses the
Node.js version in `.nvmrc`.

```sh
npm install
npm run verify
```

- `npm run build`: build into `dist`
- `npm run typecheck`: type-check the code and the tests
- `npm test`: run the tests
- `npm run lint`: lint and check the formatting; `npm run lint-fix` to fix
- `npm run check-exports`: check the packed package with Are the types wrong? and publint
- `npm run verify`: all of the above, like the CI workflow

## Publish

`.github/workflows/npm-publish.yml` publishes the package to npm with
[trusted publishing](https://docs.npmjs.com/trusted-publishers) when a GitHub release is published:

1. Publish the first version manually (`npm login`, then `npm publish`) so the package exists on npm.
2. On npmjs.com, add a trusted publisher for GitHub Actions in the package's _Settings_: this repository, the
   `npm-publish.yml` workflow and the `npm` environment. Optionally add yourself as a required reviewer of the `npm`
   environment in the repository's _Settings_ > _Environments_.
3. For each release, update `version` in `package.json`, then publish a GitHub release tagged with the same version
   (`1.2.3` or `v1.2.3`).

## License

[MIT](LICENSE)
