import { describe, expect, test } from "bun:test";

import { strengthFromRssi } from "@/libs/wifi-details";

import { getDetailInfo } from "./detail-info";
import {
  getSignalQuality,
  SIGNAL_RSSI_THRESHOLDS,
  SIGNAL_THRESHOLDS,
  type SignalQuality,
  type SignalQualityKey,
} from "./signal-quality";

describe("SIGNAL_THRESHOLDS", () => {
  test("match the dBm scale", () => {
    expect(SIGNAL_THRESHOLDS).toEqual({ weak: 55, fair: 72, good: 99 });
  });

  test("go up in order", () => {
    expect(SIGNAL_THRESHOLDS.weak).toBeLessThan(SIGNAL_THRESHOLDS.fair);
    expect(SIGNAL_THRESHOLDS.fair).toBeLessThan(SIGNAL_THRESHOLDS.good);
  });
});

function quality(
  key: SignalQuality["key"],
  level: SignalQuality["level"],
  tone: SignalQuality["tone"],
): SignalQuality {
  return { key, level, tone };
}

describe("getSignalQuality", () => {
  test("no strength is no signal", () => {
    expect(getSignalQuality(null)).toEqual({
      key: "no_signal",
      level: 0,
      tone: "neutral",
    });
  });

  test.each<[number, ...Parameters<typeof quality>]>([
    [0, "weak", 1, "danger"],
    [54, "weak", 1, "danger"],
    [55, "fair", 2, "caution"],
    [71, "fair", 2, "caution"],
    [72, "good", 3, "success"],
    [98, "good", 3, "success"],
    [99, "excellent", 4, "success"],
    [100, "excellent", 4, "success"],
  ])("%p%% is %p", (strength, key, level, tone) => {
    expect(getSignalQuality(strength)).toEqual(quality(key, level, tone));
  });

  // The Home label (strength %) and the dBm sheet must never disagree.
  test("agrees with the dBm sheet for every dBm value", () => {
    for (let rssi = -100; rssi <= -30; rssi++) {
      const quality = getSignalQuality(strengthFromRssi(rssi));
      const info = getDetailInfo({ kind: "rssi", rssi });
      const current = info.items.find((item) => item.isCurrent);

      expect(current?.key, `${rssi} dBm`).toBe(quality.key);
      expect(current?.tone, `${rssi} dBm`).toBe(quality.tone);
    }
  });

  test.each<[number, SignalQualityKey]>([
    [SIGNAL_RSSI_THRESHOLDS.excellent, "excellent"],
    [SIGNAL_RSSI_THRESHOLDS.excellent - 1, "good"],
    [SIGNAL_RSSI_THRESHOLDS.good, "good"],
    [SIGNAL_RSSI_THRESHOLDS.good - 1, "fair"],
    [SIGNAL_RSSI_THRESHOLDS.fair, "fair"],
    [SIGNAL_RSSI_THRESHOLDS.fair - 1, "weak"],
  ])("%p dBm is %p", (rssi, key) => {
    expect(getSignalQuality(strengthFromRssi(rssi)).key).toBe(key);
  });
});
