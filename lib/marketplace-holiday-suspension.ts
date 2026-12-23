/**
 * A time-derived switch rather than persisted vendor state.  It is therefore
 * safe across deploys/restarts and automatically returns control to each
 * vendor's normal availability rules when the window ends.
 */
export const MARKETPLACE_HOLIDAY_TIME_ZONE = "Africa/Lagos";
export const MARKETPLACE_HOLIDAY_START = "2026-12-22T23:00:00.000Z"; // Dec 23, 00:00 WAT
export const MARKETPLACE_HOLIDAY_END = "2027-01-10T23:00:00.000Z"; // Jan 11, 00:00 WAT

export const MARKETPLACE_HOLIDAY_NOTICE = "Christmas & New Year Holiday Break";
export const MARKETPLACE_HOLIDAY_ERROR = "Restaurant and marketplace ordering is temporarily unavailable for the Christmas & New Year holiday break. Orders resume Monday, January 11, 2027.";

export function isMarketplaceHolidaySuspended(now: Date = new Date()) {
  const time = now.getTime();
  return time >= Date.parse(MARKETPLACE_HOLIDAY_START) && time < Date.parse(MARKETPLACE_HOLIDAY_END);
}

export function marketplaceHolidayResponse() {
  return { error: MARKETPLACE_HOLIDAY_ERROR, code: "MARKETPLACE_HOLIDAY_SUSPENDED", resumesAt: MARKETPLACE_HOLIDAY_END };
}
