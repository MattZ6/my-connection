import NetworkManageIcon from "@expo/material-symbols/network_manage.xml";
import WifiLockIcon from "@expo/material-symbols/wifi_lock.xml";
import WifiOffIcon from "@expo/material-symbols/wifi_off.xml";
import type { ModalBottomSheetRef } from "@expo/ui/jetpack-compose";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { ImageSourcePropType } from "react-native";
import type { LocationContextTypes } from "@/contexts/location/types";
import { useHaptics } from "@/hooks/use-haptics";
import { useLocation } from "@/hooks/use-location";
import { useNetworkUpdates } from "@/hooks/use-network-updates";

import { LocationUtils } from "@/utils/location";

export type NetworkNameSheet = {
  /** Material Symbol drawn by Compose inside the sheet. */
  icon: ImageSourcePropType;
  title: string;
  message: string;
  actionTitle: string;
  onAction: () => void;
};

/**
 * Handles the "Show network name" flow: Android only shares the SSID/BSSID
 * with apps that have precise location access and location services on.
 * The sheet explains the first missing step and moves on to the next one as
 * the user grants them; once everything is granted it closes by itself and the
 * network info is refreshed.
 */
export function useNetworkNameRequest() {
  const sheetRef = useRef<ModalBottomSheetRef>(null);
  const lastSheetRef = useRef<NetworkNameSheet | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const {
    permission,
    precision,
    canAskAgain,
    locationServicesEnabled,
    requestPermission,
    refreshStatus,
  } = useLocation();
  const { refresh } = useNetworkUpdates();
  const { performTapFeedback } = useHaptics();
  const { t } = useTranslation("translation", {
    keyPrefix: "home.network_name.handling",
  });

  const close = useCallback(async () => {
    await sheetRef.current?.hide();
    setIsOpen(false);
  }, []);

  const handleRequestPermission = useCallback(() => {
    performTapFeedback();
    requestPermission();
  }, [performTapFeedback, requestPermission]);

  const handleOpenAppSettings = useCallback(() => {
    performTapFeedback();
    LocationUtils.openAppSettings();
    close();
  }, [close, performTapFeedback]);

  const handleOpenLocationSettings = useCallback(() => {
    performTapFeedback();
    LocationUtils.openDeviceLocationSettings();
    close();
  }, [close, performTapFeedback]);

  const stepKey = getMissingStep({
    permission,
    precision,
    canAskAgain,
    locationServicesEnabled,
  });

  /** The step still missing, or `null` when the network name can be read. */
  const step = useMemo<NetworkNameSheet | null>(() => {
    switch (stepKey) {
      case "permission_request":
        return {
          icon: NetworkManageIcon,
          title: t("permission_request.title"),
          message: t("permission_request.message"),
          actionTitle: t("permission_request.action.title"),
          onAction: handleRequestPermission,
        };
      case "permission_blocked":
        return {
          icon: WifiLockIcon,
          title: t("permission_blocked.title"),
          message: t("permission_blocked.message"),
          actionTitle: t("permission_blocked.action.title"),
          onAction: handleOpenAppSettings,
        };
      case "precision_required":
        return {
          icon: NetworkManageIcon,
          title: t("precision_required.title"),
          message: t("precision_required.message"),
          actionTitle: t("precision_required.action.title"),
          onAction: handleOpenAppSettings,
        };
      case "location_off":
        return {
          icon: WifiOffIcon,
          title: t("location_off.title"),
          message: t("location_off.message"),
          actionTitle: t("location_off.action.title"),
          onAction: handleOpenLocationSettings,
        };
      default:
        return null;
    }
  }, [
    stepKey,
    handleRequestPermission,
    handleOpenAppSettings,
    handleOpenLocationSettings,
    t,
  ]);

  if (step) {
    lastSheetRef.current = step;
  }

  // The open sheet follows the location state: after the permission prompt it
  // moves on to the next missing step (precise location, location services).
  // While it hides after the last step, it keeps showing that step.
  const sheet = isOpen ? (step ?? lastSheetRef.current) : null;

  const request = useCallback(async () => {
    performTapFeedback();

    // The state may be stale: location can be turned on from the quick
    // settings without the app noticing, so read it again before choosing.
    const status = await refreshStatus();
    const missingStep = status ? getMissingStep(status) : stepKey;

    if (missingStep) {
      setIsOpen(true);
      return;
    }

    refresh();
  }, [stepKey, performTapFeedback, refresh, refreshStatus]);

  // Everything is granted now: close the sheet and read the network again.
  useEffect(() => {
    if (isOpen && !step) {
      close().then(refresh);
    }
  }, [isOpen, step, close, refresh]);

  return { sheet, sheetRef, request, close };
}

type MissingStep =
  | "permission_request"
  | "permission_blocked"
  | "precision_required"
  | "location_off";

/** The first step still missing before Android shares the network name. */
function getMissingStep(
  status: LocationContextTypes.Status,
): MissingStep | null {
  if (status.permission !== "granted") {
    return status.canAskAgain ? "permission_request" : "permission_blocked";
  }

  if (status.precision !== "precise") {
    return "precision_required";
  }

  if (!status.locationServicesEnabled) {
    return "location_off";
  }

  return null;
}
