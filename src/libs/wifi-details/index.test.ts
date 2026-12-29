import { describe, expect, test } from "bun:test";

import { getWifiDetails, strengthFromRssi } from ".";

describe("strengthFromRssi", () => {
  test.each<[number, number]>([
    [-100, 0],
    [-120, 0],
    [-55, 99],
    [-30, 99],
    [-75, 55],
    [-67, 72],
    [-80, 44],
  ])("%p dBm is %p%%", (rssi, strength) => {
    expect(strengthFromRssi(rssi)).toBe(strength);
  });

  test("never goes down as the signal gets stronger", () => {
    for (let rssi = -110; rssi < -40; rssi++) {
      expect(strengthFromRssi(rssi + 1)).toBeGreaterThanOrEqual(
        strengthFromRssi(rssi),
      );
    }
  });
});

describe("getWifiDetails", () => {
  test("is null without the native module", async () => {
    expect(await getWifiDetails()).toBeNull();
  });
});
