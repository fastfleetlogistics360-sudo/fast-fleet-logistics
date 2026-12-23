import assert from "node:assert/strict";
import test from "node:test";
import { isMarketplaceHolidaySuspended, MARKETPLACE_HOLIDAY_END, MARKETPLACE_HOLIDAY_START } from "../lib/marketplace-holiday-suspension.ts";

test("suspends restaurant and marketplace ordering from the start of December 23 in Lagos", () => {
  assert.equal(isMarketplaceHolidaySuspended(new Date("2026-12-22T22:59:59.999Z")), false);
  assert.equal(isMarketplaceHolidaySuspended(new Date(MARKETPLACE_HOLIDAY_START)), true);
  assert.equal(isMarketplaceHolidaySuspended(new Date("2026-12-31T12:00:00.000Z")), true);
});

test("automatically reopens at exactly midnight January 11 in Lagos", () => {
  assert.equal(isMarketplaceHolidaySuspended(new Date("2027-01-10T22:59:59.999Z")), true);
  assert.equal(isMarketplaceHolidaySuspended(new Date(MARKETPLACE_HOLIDAY_END)), false);
  assert.equal(isMarketplaceHolidaySuspended(new Date("2027-01-11T00:00:00.000Z")), false);
});
