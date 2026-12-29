import { describe, expect, test } from "bun:test";

import type { WifiStandard } from "@/libs/wifi-details";

import {
  getLinkSpeeds,
  getWifiBand,
  getWifiChannel,
  getWifiStandardLabel,
  type WifiBand,
} from "./format";

describe("getWifiBand", () => {
  test.each<[number, WifiBand | null]>([
    [2412, "2_4"],
    [2484, "2_4"],
    [5180, "5"],
    [5885, "5"],
    [5935, "6"],
    [5955, "6"],
    [7115, "6"],
    [2300, null],
    [3000, null],
    [7200, null],
  ])("%p MHz is %p", (frequency, band) => {
    expect(getWifiBand(frequency)).toBe(band);
  });
});

describe("getWifiChannel", () => {
  test.each<[number, number | null]>([
    [2412, 1],
    [2437, 6],
    [2462, 11],
    [2472, 13],
    [2484, 14],
    [5180, 36],
    [5240, 48],
    [5745, 149],
    [5825, 165],
    [5935, 2],
    [5955, 1],
    [6115, 33],
    [7115, 233],
    [3000, null],
  ])("%p MHz is channel %p", (frequency, channel) => {
    expect(getWifiChannel(frequency)).toBe(channel);
  });
});

describe("getLinkSpeeds", () => {
  test("uses each direction when Android reports it", () => {
    expect(
      getLinkSpeeds({ linkSpeed: 433, rxLinkSpeed: 866, txLinkSpeed: 390 }),
    ).toEqual({ download: 866, upload: 390 });
  });

  test("falls back to the overall link speed", () => {
    expect(
      getLinkSpeeds({ linkSpeed: 144, rxLinkSpeed: null, txLinkSpeed: null }),
    ).toEqual({ download: 144, upload: 144 });
  });

  test("is null when nothing is reported", () => {
    expect(
      getLinkSpeeds({ linkSpeed: null, rxLinkSpeed: null, txLinkSpeed: null }),
    ).toBeNull();
  });
});

describe("getWifiStandardLabel", () => {
  test.each<[WifiStandard, WifiBand | null, string]>([
    ["legacy", "5", "802.11a/b/g"],
    ["11n", "2_4", "Wi-Fi 4 (802.11n)"],
    ["11ac", "5", "Wi-Fi 5 (802.11ac)"],
    ["11ax", "5", "Wi-Fi 6 (802.11ax)"],
    ["11ax", null, "Wi-Fi 6 (802.11ax)"],
    ["11ax", "6", "Wi-Fi 6E (802.11ax)"],
    ["11ad", null, "WiGig (802.11ad)"],
    ["11be", "6", "Wi-Fi 7 (802.11be)"],
  ])("%p on %p is %p", (standard, band, label) => {
    expect(getWifiStandardLabel(standard, band)).toBe(label);
  });
});
