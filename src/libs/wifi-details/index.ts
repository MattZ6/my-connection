import { requireOptionalNativeModule } from "expo";

/** Wi-Fi generation as Android reports it (`ScanResult.WIFI_STANDARD_*`). */
export type WifiStandard = "legacy" | "11n" | "11ac" | "11ax" | "11ad" | "11be";

/**
 * Security of the current connection (`WifiInfo.SECURITY_TYPE_*`). Android
 * reports WPA and WPA2 as the same type, so they stay together.
 */
export type WifiSecurity =
  | "open"
  | "owe"
  | "wep"
  | "wpa_wpa2"
  | "wpa3"
  | "wpa_wpa2_enterprise"
  | "wpa3_enterprise"
  | "passpoint"
  | "wapi"
  | "dpp"
  | "other";

/** The Wi-Fi details NetInfo does not share. Each one is null when unknown. */
export type WifiDetails = {
  /** Signal in dBm, such as -58. */
  rssi: number | null;
  /** Android 11+. */
  standard: WifiStandard | null;
  /** Android 12+. */
  security: WifiSecurity | null;
};

type WifiDetailsModule = {
  getDetailsAsync(): Promise<WifiDetails | null>;
};

// Optional so an older dev client without the module keeps working: the
// extra rows just don't show up.
const NativeModule =
  requireOptionalNativeModule<WifiDetailsModule>("WifiDetails");

/**
 * Reads the current Wi-Fi connection's signal in dBm, standard and security,
 * all on the device. Resolves to null when not available.
 */
export async function getWifiDetails(): Promise<WifiDetails | null> {
  if (!NativeModule) {
    return null;
  }

  return NativeModule.getDetailsAsync();
}

/**
 * The 0–100 strength Android reports for a dBm value
 * (`WifiManager.calculateSignalLevel(rssi, 100)`, which NetInfo uses): a
 * straight line from -100 dBm (0) to -55 dBm (99).
 */
export function strengthFromRssi(rssi: number) {
  if (rssi <= -100) {
    return 0;
  }

  if (rssi >= -55) {
    return 99;
  }

  return Math.trunc(((rssi + 100) * 99) / 45);
}
