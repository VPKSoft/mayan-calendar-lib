/**
 * Conversions between the Maya calendar (Long Count, Tzolk'in, Haab', Lords of the Night) and the proleptic
 * Gregorian and Julian calendars.
 *
 * A TypeScript port of the VPKSoft.MayanCalendar .NET library. The Julian Day Number arithmetic comes from
 * `astronomia`.
 */
export type { HaabDate, TzolkinDate } from "./CalendarRound";
export { findCalendarRound, haab, lordOfTheNight, tzolkin, tzolkinPosition } from "./CalendarRound";
export type { Correlation } from "./Correlations";
export { correlations, findCorrelation, gmtCorrelation } from "./Correlations";
export type { LongCount } from "./LongCount";
export {
    dayNumberToLongCount,
    formatLongCount,
    isValidDayNumber,
    longCountToDayNumber,
    maxDayNumber,
    parseLongCount,
    periodDays,
    periodSizes,
    shortPeriods,
    writtenPeriods,
} from "./LongCount";
export { MayanDate } from "./MayanDate";
export { MayanDateError } from "./MayanDateError";
export type { LongCountPeriod } from "./Names";
export {
    haabMonthNames,
    haabName,
    longCountPeriodNames,
    longCountPeriods,
    tzolkinDayNames,
    tzolkinName,
} from "./Names";
export type { CalendarDate, EraYear, WesternCalendar } from "./WesternCalendars";
export {
    calendarDateToJdn,
    daysInMonth,
    fromEraYear,
    gregorianToJdn,
    isLeapYear,
    isValidCalendarDate,
    jdnToCalendarDate,
    jdnToGregorian,
    jdnToJulian,
    jdnToWeekday,
    julianToJdn,
    toEraYear,
} from "./WesternCalendars";
