import type { WifiStandard } from "@/libs/wifi-details";

export type WifiBand = "2_4" | "5" | "6";

/** The Wi-Fi band of a frequency in MHz, or null outside the known bands. */
export function getWifiBand(frequencyInMHz: number): WifiBand | null {
  if (frequencyInMHz >= 2400 && frequencyInMHz < 2500) {
    return "2_4";
  }

  if (frequencyInMHz >= 4900 && frequencyInMHz < 5925) {
    return "5";
  }

  if (frequencyInMHz >= 5925 && frequencyInMHz <= 7125) {
    return "6";
  }

  return null;
}

/**
 * The Wi-Fi channel of a frequency in MHz (e.g. 5180 is channel 36), using
 * the IEEE 802.11 channel numbering of each band.
 */
export function getWifiChannel(frequencyInMHz: number): number | null {
  switch (getWifiBand(frequencyInMHz)) {
    case "2_4":
      // Channel 14 (Japan only) is off the 5 MHz grid.
      return frequencyInMHz === 2484 ? 14 : (frequencyInMHz - 2407) / 5;
    case "5":
      return (frequencyInMHz - 5000) / 5;
    case "6":
      // Channel 2 is the only one off the 6 GHz grid.
      return frequencyInMHz === 5935 ? 2 : (frequencyInMHz - 5950) / 5;
    default:
      return null;
  }
}

/**
 * Returns the download/upload link speeds, falling back to the overall link
 * speed when Android does not report each direction.
 */
export function getLinkSpeeds(details: {
  linkSpeed: number | null;
  rxLinkSpeed: number | null;
  txLinkSpeed: number | null;
}) {
  const download = details.rxLinkSpeed ?? details.linkSpeed;
  const upload = details.txLinkSpeed ?? details.linkSpeed;

  if (download === null && upload === null) {
    return null;
  }

  return { download, upload };
}

/**
 * The Wi-Fi Alliance name of a standard with its IEEE name, such as
 * "Wi-Fi 6 (802.11ax)". Wi-Fi 6 on the 6 GHz band is Wi-Fi 6E.
 */
export function getWifiStandardLabel(
  standard: WifiStandard,
  band: WifiBand | null,
) {
  switch (standard) {
    case "legacy":
      return "802.11a/b/g";
    case "11n":
      return "Wi-Fi 4 (802.11n)";
    case "11ac":
      return "Wi-Fi 5 (802.11ac)";
    case "11ax":
      return band === "6" ? "Wi-Fi 6E (802.11ax)" : "Wi-Fi 6 (802.11ax)";
    case "11ad":
      return "WiGig (802.11ad)";
    case "11be":
      return "Wi-Fi 7 (802.11be)";
  }
}
