import type { ModalBottomSheetRef } from "@expo/ui/jetpack-compose";
import type { AndroidSymbol } from "expo-symbols";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { useHaptics } from "@/hooks/use-haptics";
import { useLocation } from "@/hooks/use-location";
import { useNetworkUpdates } from "@/hooks/use-network-updates";

import { LocationUtils } from "@/utils/location";

export type NetworkNameSheet = {
  icon: AndroidSymbol;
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

  /** The step still missing, or `null` when the network name can be read. */
  const step = useMemo<NetworkNameSheet | null>(() => {
    if (permission !== "granted") {
      if (canAskAgain) {
        return {
          icon: "network_manage",
          title: t("permission_request.title"),
          message: t("permission_request.message"),
          actionTitle: t("permission_request.action.title"),
          onAction: handleRequestPermission,
        };
      }

      return {
        icon: "wifi_lock",
        title: t("permission_blocked.title"),
        message: t("permission_blocked.message"),
        actionTitle: t("permission_blocked.action.title"),
        onAction: handleOpenAppSettings,
      };
    }

    if (precision !== "precise") {
      return {
        icon: "network_manage",
        title: t("precision_required.title"),
        message: t("precision_required.message"),
        actionTitle: t("precision_required.action.title"),
        onAction: handleOpenAppSettings,
      };
    }

    if (!locationServicesEnabled) {
      return {
        icon: "wifi_off",
        title: t("location_off.title"),
        message: t("location_off.message"),
        actionTitle: t("location_off.action.title"),
        onAction: handleOpenLocationSettings,
      };
    }

    return null;
  }, [
    permission,
    precision,
    canAskAgain,
    locationServicesEnabled,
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

  const request = useCallback(() => {
    performTapFeedback();

    if (step) {
      setIsOpen(true);
      return;
    }

    refresh();
  }, [step, performTapFeedback, refresh]);

  // Everything is granted now: close the sheet and read the network again.
  useEffect(() => {
    if (isOpen && !step) {
      close().then(refresh);
    }
  }, [isOpen, step, close, refresh]);

  return { sheet, sheetRef, request, close };
}
